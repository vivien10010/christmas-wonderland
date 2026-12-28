import type { Wonderland } from '../core/experience'
import { type Preset, type Ride } from '../core/director'
import { duration } from '../core/score'
import { smooth } from '../core/math'
import type { Quality } from '../core/scene'
import { type Kind, type LightColor, type LightMode } from '../tree'
import type { WheelMode } from '../rides'
import { icon } from './icons'
import { panelMarkup, shell, type Panel, units } from './panels'
import { gift } from '../core/postcard'
import { thumbnails, exportStill, defaultWish, saveInteractiveCard } from './keepsake'
import { bindGestures } from './gestures'
import './style.css'

export class Controls {
  readonly host = document.querySelector<HTMLElement>('#hud')!
  private sheet: HTMLElement
  private ride: HTMLElement
  private bar: HTMLElement
  private toast: HTMLElement
  private note: HTMLElement
  private timer = 0
  private busy = false
  private finish = false
  private previouslyHome = true
  private abort = new AbortController()
  private returning = false
  images = {} as Record<Kind, string>
  panel: Panel | null = null
  kit: Kind | null = null
  hidden = false
  private el<T extends HTMLElement = HTMLElement>(q: string) {
    return this.host.querySelector<T>(q)!
  }
  private button(id: string) {
    return this.el<HTMLButtonElement>('[data-act="' + id + '"]')
  }
  constructor(private w: Wonderland) {
    const { host } = this
    host.dataset.panel = ''
    host.innerHTML = shell()
    if (gift && w.prefs.name.trim()) {
      const recipient = w.prefs.name.trim()
      const display = Array.from(recipient)
      this.el('.light-up small').textContent =
        '为 ' + display.slice(0, 9).join('') + (display.length > 9 ? '…' : '') + ' 点亮'
    }
    this.sheet = this.el('#sheet')
    this.ride = this.el('.ride-bar')
    this.bar = this.el('.progress div')
    this.toast = this.el('.status')
    this.note = this.el('.dedication')
    const signal = this.abort.signal
    bindGestures(w, this, signal)
    host.addEventListener(
      'click',
      (e) => {
        const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-act]')
        if (btn && !btn.disabled) this.action(btn.dataset.act!)
      },
      { signal },
    )
    host.addEventListener('input', (e) => this.input(e, false), { signal })
    host.addEventListener('change', (e) => this.input(e, true), { signal })
    window.addEventListener('keydown', this.press, { signal })
    window.addEventListener(
      'resize',
      () => {
        w.resize()
        this.inset()
        if (w.showing) this.fitMessage()
      },
      { signal },
    )
    document.addEventListener('visibilitychange', () => w.visibility(document.hidden), { signal })
    document.addEventListener('fullscreenchange', () => this.fullscreenIcon(), { signal })
    this.fullscreenIcon()
    w.onFrame = this.frame
  }
  private fullscreenIcon() {
    const btn = this.button('fullscreen')
    const active = !!document.fullscreenElement
    btn.hidden = !document.fullscreenEnabled
    const txt = active ? '退出全屏' : '全屏'
    btn.dataset.tip = txt
    btn.setAttribute('aria-label', txt)
    btn.innerHTML = icon(active ? 'shrink' : 'expand')
  }
  private fullscreen() {
    const op = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
    op.catch(() => this.notify('请用浏览器的全屏选项'))
  }
  notify(text: string) {
    window.clearTimeout(this.timer)
    this.toast.textContent = text
    this.toast.classList.add('visible')
    this.timer = window.setTimeout(() => this.toast.classList.remove('visible'), 2200)
  }
  hide(flag = true) {
    this.hidden = flag
    this.host.classList.toggle('hidden', flag)
    this.host.inert = flag
    if (flag) {
      this.open(null)
      this.w.canvas.focus({ preventScroll: true })
    }
  }
  open(next: Panel | null) {
    const { tree, director } = this.w
    const old = this.panel
    if (next === old && next !== null) return
    tree.cancelPreview()
    tree.select(null)
    this.kit = null
    this.panel = next
    this.host.dataset.panel = next || ''
    if (old === 'decorate' && this.returning && director.mode === 'tree') {
      if (!this.w.showing && !director.riding && !this.hidden) director.preset('home')
    }
    if (next === 'decorate') {
      if (!this.images.red) this.images = thumbnails(this.w)
      this.returning = director.mode !== 'tree'
      if (this.returning) director.preset('tree')
    }
    for (const b of this.host.querySelectorAll<HTMLButtonElement>('button[data-act^="panel:"]')) {
      const state = b.dataset.act === 'panel:' + next
      b.classList.toggle('chosen', state)
      b.setAttribute('aria-expanded', String(state))
    }
    this.refresh()
    this.inset()
  }
  private inset() {
    const editing = this.panel === 'decorate'
    const sidebar = innerWidth >= 790 || innerWidth > innerHeight
    const width =
      editing && sidebar ? this.sheet.getBoundingClientRect().width + Math.min(34, innerWidth * 0.035) : 0
    const bottom = editing
      ? sidebar
        ? innerHeight <= 540
          ? Math.min(47, innerHeight * 0.115)
          : 0
        : Math.min(innerHeight * 0.3, 240)
      : 0
    this.w.director.setPanel(width, bottom)
  }
  refresh(preserveScroll = false) {
    const { panel, w, sheet } = this
    if (!panel) {
      sheet.hidden = true
      sheet.replaceChildren()
      return
    }
    const left = preserveScroll ? sheet.querySelector('.palette')?.scrollLeft : 0
    const pos = preserveScroll ? sheet.scrollTop : 0
    const focus = (document.activeElement as HTMLElement)?.dataset.act
    sheet.hidden = false
    sheet.dataset.name = panel
    sheet.innerHTML = panelMarkup(panel, w, this.kit, this.images)
    const title = sheet.querySelector('h2')!.textContent
    sheet.setAttribute('aria-label', title ?? panel)
    if (panel === 'card') {
      this.el<HTMLInputElement>('#sender').value = w.prefs.name
      this.el<HTMLTextAreaElement>('#wish').value = w.prefs.wish
    }
    sheet.scrollTop = pos
    if (left) this.el('.palette').scrollLeft = left
    if (focus && preserveScroll) {
      const btn = sheet.querySelector<HTMLButtonElement>('[data-act="' + focus + '"]')
      btn?.focus({ preventScroll: true })
    }
  }
  private updateRide() {
    const { director, rides } = this.w
    this.host.classList.toggle('aboard', director.riding)
    this.ride.hidden = !director.riding
    if (!director.riding) return
    const train = director.mode !== 'wheel'
    const run = train ? rides.trainRunning : rides.wheelRunning
    this.el('.ride-bar > span').textContent =
      director.mode === 'train' ? '车头视角' : train ? '火车跟拍' : '摩天轮观景'
    const btn = this.button('ride-toggle')
    btn.innerHTML = icon(run ? 'pause' : 'play')
    btn.dataset.tip = run ? '暂停' : '启动'
    btn.setAttribute('aria-label', btn.dataset.tip)
    this.ride.querySelector<HTMLButtonElement>('[data-act="horn"]')!.hidden = !train
  }
  private input(e: Event, commit: boolean) {
    const input = e.target as HTMLInputElement
    const { prefs: s, tree: t, rides: r } = this.w
    if (input.id === 'sender' || input.id === 'wish') {
      if (input.id === 'sender') s.name = input.value
      else s.wish = input.value
      this.w.sync()
      return
    }
    const k = input.dataset.range
    if (!k) return
    const n = Number(input.value)
    input.style.setProperty(
      '--range',
      ((n - Number(input.min)) / (Number(input.max) - Number(input.min))) * 100 + '%',
    )
    input.closest('label')!.querySelector('output')!.textContent = units(k, n)
    if (k === 'speed') {
      if (this.panel === 'train') r.trainSpeed = n
      else r.wheelSpeed = n
    } else if ((k === 'size' || k === 'angle') && t.selected) {
      t.transform(k === 'size' ? n : t.selected.scale, k === 'angle' ? n : t.selected.angle, commit)
      if (commit) {
        const b = this.button('undo')
        if (b) b.disabled = !t.canUndo
        const f = this.button('redo')
        if (f) f.disabled = !t.canRedo
      }
    } else if (k === 'wind' || k === 'brightness' || k === 'bloom' || k === 'musicVolume' || k === 'soundVolume') {
      s[k] = n
      this.w.sync(commit)
    }
  }
  private history(op: 'undo' | 'redo' | 'shuffle' | 'remove' | 'clear') {
    const { tree } = this.w
    tree.cancelPreview()
    this.kit = null
    if (op === 'shuffle') {
      tree.randomize()
      this.notify('已换上新装扮')
    } else {
      tree[op]()
      if (op === 'clear') this.notify('已清空装饰，可撤销恢复')
    }
    this.refresh(true)
  }
  private action(act: string) {
    const [op, key] = act.split(':')
    const w = this.w,
      { prefs: s, tree: t, rides: r, director: d } = w
    switch (op) {
      case 'panel':
        this.open(this.panel === key ? null : (key as Panel))
        return
      case 'close':
        this.open(null)
        return
      case 'hide':
        this.hide()
        return
      case 'fullscreen':
        this.fullscreen()
        return
      case 'undo':
      case 'redo':
      case 'shuffle':
      case 'clear':
      case 'remove':
        this.history(op)
        return
      case 'item':
        t.cancelPreview()
        this.kit = this.kit === key ? null : (key as Kind)
        t.select(null)
        break
      case 'deselect':
        t.select(null)
        break
      case 'save':
        this.notify(t.save() ? '装扮已保存在此浏览器' : '浏览器未允许本地存储')
        return
      case 'toggle':
      case 'ride-toggle':
        if (this.panel === 'wheel' || d.mode === 'wheel') r.wheelRunning = !r.wheelRunning
        else r.trainRunning = !r.trainRunning
        this.updateRide()
        break
      case 'horn':
        w.whistle()
        this.notify('汽笛响起')
        return
      case 'enter':
        this.open(null)
        w.enter(key as Ride)
        this.updateRide()
        return
      case 'leave':
        w.exit()
        this.updateRide()
        return
      case 'wheel-mode':
        r.wheelMode = key as WheelMode
        break
      case 'snow':
        s.snowfall = Number(key) as Quality
        break
      case 'quality':
        w.setQuality(Number(key) as Quality)
        break
      case 'color':
        t.setLights(key as LightColor, t.mode === 'off' ? 'twinkle' : t.mode)
        break
      case 'light-mode':
        t.setLights(t.color, key as LightMode)
        break
      case 'switch':
        if (key === 'aurora' || key === 'music' || key === 'sounds') s[key] = !s[key]
        w.sound.unlock()
        break
      case 'preset':
        this.open(null)
        w.preset(key as Preset)
        return
      case 'centre':
        d.preset('tree')
        return
      case 'home':
        this.open(null)
        d.preset('home')
        return
      case 'light':
      case 'replay':
        this.show()
        return
      case 'show-exit':
        this.stop()
        return
      case 'postcard':
        void this.wrap()
        return
      case 'save-card':
      case 'save-photo':
        void this.download(op === 'save-card')
        return
    }
    w.sync()
    this.refresh(true)
  }
  private async wrap() {
    if (this.busy) return
    this.busy = true
    try {
      await saveInteractiveCard(this.w)
      this.notify('互动贺卡已生成，可离线打开')
    } catch {
      this.notify('请用完整版打开后再保存互动贺卡')
    } finally {
      this.busy = false
    }
  }
  private async download(greeting: boolean) {
    if (this.busy) return
    this.busy = true
    this.notify('正在冲印高清照片…')
    try {
      const size = await exportStill(this.w, greeting)
      this.notify('已生成 ' + size + ' 纪念图')
    } catch {
      this.notify('照片未能导出，请降低画质后重试')
    } finally {
      this.busy = false
    }
  }
  show() {
    this.open(null)
    this.w.lightUp()
    this.finish = false
    this.host.classList.remove('finished', 'aboard')
    this.host.classList.add('performing')
    this.toast.classList.remove('visible')
    const { name, wish } = this.w.prefs
    this.el('.recipient').textContent = name.trim() ? 'To  ' + name.trim() : ''
    this.el('.dedication p').textContent =
      wish
        .trim()
        .split(/\n+/)
        .map((v) => v.trim())
        .join(wish.split(/\n+/).length > 3 ? ' ' : '\n') || defaultWish
    this.note.style.opacity = '0'
    this.fitMessage()
    this.updateRide()
  }
  private fitMessage() {
    const wide = innerWidth / innerHeight > 1
    const note = this.note
    // Prefer reflow to shrinking the whole inscription, particularly on
    // landscape phones. Measure from scratch after an orientation change.
    note.classList.remove('extended', 'flow')
    let limit = innerHeight * (wide ? 0.253 : 0.246)
    if (note.offsetHeight > limit || (!wide && note.offsetHeight > innerHeight * 0.176)) {
      note.classList.add('extended')
      limit = innerHeight * (wide ? 0.273 : 0.272)
      if (note.offsetHeight > limit) note.classList.add('flow')
    }
    const ratio = Math.min(1, limit / Math.max(1, note.offsetHeight))
    this.note.style.scale = String(ratio)
  }
  private stop() {
    this.host.classList.remove('performing', 'finished')
    this.w.exit()
    this.finish = false
    this.note.style.opacity = '0'
    this.bar.style.transform = 'scaleX(0)'
  }
  private frame = () => {
    const { w } = this
    const normal = w.director.mode === 'home' || w.director.mode === 'aerial' || w.director.mode === 'orbit'
    if (normal !== this.previouslyHome) {
      this.host.classList.toggle('closeup', !normal)
      this.previouslyHome = normal
    }
    if (!w.showing || this.finish) return
    const t = w.frame.showTime
    const u = smooth(21.95, 24.76, t)
    this.bar.style.transform = 'scaleX(' + Math.min(1, t / duration) + ')'
    this.note.style.opacity = String(u)
    this.note.style.transform = 'translateY(' + (1 - u) * 24 + 'px)'
    if (t >= duration) {
      this.finish = true
      this.host.classList.add('finished')
    }
  }
  private press = (e: KeyboardEvent) => {
    const { w } = this,
      { director: d } = w
    const key = e.key.toLowerCase()
    if (key === 'escape') {
      if (this.hidden) this.hide(false)
      else if (w.showing) this.stop()
      else if (d.riding) {
        w.exit()
        this.updateRide()
      } else if (this.kit || w.tree.selected) {
        w.tree.cancelPreview()
        this.kit = null
        w.tree.select(null)
        this.refresh()
      } else if (this.panel) this.open(null)
      return
    }
    if ((e.target as HTMLElement)?.matches('input,textarea,[contenteditable=true]')) return
    if (e.metaKey || e.ctrlKey) {
      if (w.showing || d.riding || this.hidden || (this.panel !== 'decorate' && this.panel !== 'lights')) return
      if (key === 'z' || key === 'y') {
        e.preventDefault()
        this.history(e.shiftKey || key === 'y' ? 'redo' : 'undo')
      } else if (key === 's' && this.panel === 'decorate') {
        e.preventDefault()
        this.action('save')
      }
      return
    }
    if (key === 'h') {
      this.hide(!this.hidden)
      return
    }
    if (w.showing || this.hidden) return
    if (key === 'f' && document.fullscreenEnabled) this.fullscreen()
    else if (key === '0') {
      if (d.riding) this.action('leave')
      this.action('home')
    } else if (key === 'delete' || key === 'backspace') {
      if (this.panel === 'decorate' && w.tree.selected) {
        e.preventDefault()
        this.history('remove')
      }
    } else if (
      key === ' ' &&
      !(e.target as HTMLElement)?.matches('button') &&
      (d.riding || this.panel === 'wheel' || this.panel === 'train')
    ) {
      e.preventDefault()
      this.action('toggle')
    } else if (key === '+' || key === '=') d.zoom(0.89)
    else if (key === '-') d.zoom(1.12)
    else if (key.startsWith('arrow')) {
      e.preventDefault()
      d.drag(
        key === 'arrowleft' ? 32 : key === 'arrowright' ? -32 : 0,
        key === 'arrowup' ? 24 : key === 'arrowdown' ? -24 : 0,
        e.shiftKey,
      )
    }
  }
  dispose() {
    this.abort.abort()
    clearTimeout(this.timer)
    this.w.onFrame = undefined
  }
}
