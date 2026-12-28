import {
  Color,
  DirectionalLight,
  HemisphereLight,
  OrthographicCamera,
  Scene,
  SRGBColorSpace,
  WebGLRenderTarget,
} from 'three'
import type { Postcard } from '../core/postcard'
import type { Wonderland } from '../core/experience'
import { catalog, type Kind } from '../tree'

/** A separate studio renders every entry of the catalogue from the actual scene meshes.
 * A single small render target and one readback are shared by all 17 ornaments. */
export function thumbnails(world: Wonderland) {
  const renderer = world.optics.renderer,
    scene = new Scene()
  const columns = 5,
    rows = Math.ceil(catalog.length / columns),
    size = 146
  const w = columns * size,
    h = rows * size
  const camera = new OrthographicCamera(0, columns * 2.46, rows * 2.46, 0, 0.01, 46)
  camera.position.z = 14
  scene.environment = world.scene.environment
  scene.environmentIntensity = 0.93
  const front = new DirectionalLight(0xffebd0, 2.16)
  front.position.set(-3, 6, 5)
  const back = new DirectionalLight(0xbad8ff, 1.6)
  back.position.set(4, 3, -2)
  scene.add(front, back, new HemisphereLight(0xffecd3, 0xacbadc, 1.18))
  catalog.forEach(({ kind }, i) => {
    const item = world.tree.thumbnail(kind)
    item.position.set(((i % columns) + 0.5) * 2.46, (rows - Math.floor(i / columns) - 0.5) * 2.46, 0)
    if (kind !== 'lights' && kind !== 'ribbon') item.rotation.set(0.16, -0.28, -0.07)
    scene.add(item)
  })
  const rt = new WebGLRenderTarget(w, h, { colorSpace: SRGBColorSpace, samples: 4 })
  const prior = renderer.getRenderTarget(),
    col = renderer.getClearColor(new Color()),
    alpha = renderer.getClearAlpha()
  const rgba = new Uint8Array(w * h * 4)
  try {
    renderer.setRenderTarget(rt)
    renderer.setClearColor(0, 0)
    renderer.render(scene, camera)
    renderer.readRenderTargetPixels(rt, 0, 0, w, h, rgba)
  } finally {
    renderer.setRenderTarget(prior)
    renderer.setClearColor(col, alpha)
    rt.dispose()
  }
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')!
  const tile = ctx.createImageData(size, size)
  const images = {} as Record<Kind, string>
  catalog.forEach(({ kind }, i) => {
    for (let j = 0; j < size; j++) {
      const start = ((h - 1 - size * Math.floor(i / columns) - j) * w + size * (i % columns)) * 4
      tile.data.set(rgba.subarray(start, start + size * 4), j * size * 4)
    }
    ctx.putImageData(tile, 0, 0)
    images[kind] = c.toDataURL('image/webp', 0.95)
  })
  scene.clear()
  return images
}

export const defaultWish = '愿这个冬夜，所有的灯火都为你亮起。'

function fit(ctx: CanvasRenderingContext2D, txt: string, max: number, size: number, family: string, weight = 400) {
  ctx.font = weight + ' ' + size + 'px ' + family
  const w = ctx.measureText(txt).width
  const result = size * Math.min(1, max / Math.max(0.1, w))
  ctx.font = weight + ' ' + result + 'px ' + family
  return result
}
/** Break at a word boundary for Latin scripts and between full characters in CJK.
 * Explicit newlines are honoured whenever the available space permits. */
function wrap(ctx: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = []
  for (const raw of text.split(/\r?\n/)) {
    const words = raw.trim().match(/[a-z\d][a-z\d'’-]*|[^\s]|\s+/giu) ?? []
    const tokens = words.flatMap((t) => (ctx.measureText(t).width > width ? Array.from(t) : [t]))
    let line = ''
    for (const token of tokens) {
      const tight = /^[，。！？、：）》’”.,!?]$/u.test(token)
      if (line && ctx.measureText(line + token).width > width && !tight) {
        lines.push(line.trim())
        line = ''
      }
      if (line || token.trim()) line += token
    }
    if (line.trim()) lines.push(line.trim())
  }
  return lines
}

function flourish(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.fillStyle = '#ffe2a5'
  ctx.beginPath()
  for (let i = 0; i < 8; i++) {
    const d = r * (i % 2 ? 0.24 : 1)
    ctx.lineTo(d * Math.cos((Math.PI * i) / 4), d * Math.sin((Math.PI * i) / 4))
  }
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

/** Lay out the actual fonts before rendering the card. On narrower frames
 * the fireworks spread underneath the copy, so reserve a band of clear sky. */
function layoutGreeting(w: number, h: number, name: string, wish: string, finale: boolean) {
  const pen = document.createElement('canvas').getContext('2d')!
  const s = Math.min(w, h),
    aspect = w / h,
    compact = aspect < 1,
    x = w * 0.5
  const title = 'Merry Christmas',
    script = '"Great Vibes",cursive'
  const family = 'Georgia,"Songti SC","STSong","Noto Serif CJK SC",serif'
  const separate = compact || finale
  const recipient = name && separate ? 'To  ' + name : ''
  const message = !separate && name ? 'To  ' + name + '   ·   ' + wish : wish
  const span = compact ? w * 0.876 : finale ? h * 0.483 : w * 0.68
  const rows = compact ? 4 : finale ? 3 : 2
  let size = s * (compact ? Math.min(0.037, 0.025 / aspect) : finale ? 0.0205 : 0.019)
  let lines: string[] = []
  for (let pass = 0; pass < 14; pass++) {
    pen.font = '400 ' + size + 'px ' + family
    lines = wrap(pen, pass >= 3 ? message.replace(/\s+/g, ' ') : message, span)
    if (lines.length <= rows && lines.every((t) => pen.measureText(t).width <= span * 1.03)) break
    size *= 0.966
  }
  const long = lines.length >= 3
  const display = fit(
    pen,
    title,
    w * 0.76,
    s * (compact ? Math.min(long ? 0.106 : 0.122, 0.081 / aspect) : finale ? 0.088 : 0.078),
    script,
  )
  const margin = pen.measureText(title).width * 0.5 + display * 0.37
  const nameSize = recipient
    ? fit(pen, recipient, span, s * (compact ? Math.min(0.044, 0.029 / aspect) : 0.024), family)
    : 0
  const leading = size * (compact ? 1.34 : 1.43)
  const byline = display * (separate ? 0.816 : 0.74)
  const textTop = byline + (recipient ? (nameSize + size) * 0.727 : 0)
  const foot = textTop + Math.max(0, lines.length - 1) * leading + size * 0.6
  const sky = h * (compact ? (finale ? 0.183 : 0.203) : finale ? 0.261 : 0.144)
  const desired = h * (compact ? 0.128 : finale ? 0.093 : 0.071)
  const base = Math.max((compact ? 0.041 : 0.019) * h + display * 0.59, Math.min(desired, sky - foot))
  const headroom = Math.min(0.163, Math.max(0, (base + foot - sky) / h))
  return {
    headroom,
    draw(ctx: CanvasRenderingContext2D) {
      ctx.save()
      const shadeH = base + foot + s * 0.085
      const shade = ctx.createLinearGradient(0, 0, 0, shadeH)
      shade.addColorStop(0, 'rgba(2,10,25,.49)')
      shade.addColorStop(1, 'rgba(6,17,36,0)')
      ctx.fillStyle = shade
      ctx.fillRect(0, 0, w, shadeH)
      ctx.shadowColor = 'rgba(3,9,26,.96)'
      ctx.shadowBlur = s * 0.012
      ctx.fillStyle = '#fff0c9'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = '400 ' + display + 'px ' + script
      ctx.fillText(title, x, base)
      for (const i of [-1, 1]) {
        flourish(ctx, x + margin * i, base - 0.03 * display, 0.094 * display)
        flourish(ctx, x + (margin + 0.19 * display) * i, base - 0.13 * display, 0.035 * display)
      }
      if (recipient) {
        ctx.fillStyle = '#ffdb97'
        ctx.font = '400 ' + nameSize + 'px ' + family
        ctx.fillText(recipient, x, base + byline, span)
      }
      ctx.fillStyle = '#fff5dd'
      ctx.font = '400 ' + size + 'px ' + family
      for (const [i, line] of lines.entries()) ctx.fillText(line, x, base + textTop + i * leading, span)
      ctx.restore()
    },
  }
}

export async function exportStill(world: Wonderland, card: boolean) {
  await document.fonts.ready
  await document.fonts.load('48px "Great Vibes"')
  const a = world.camera.aspect
  const small = matchMedia('(pointer: coarse)').matches
  const side = small ? 2560 : 3840
  const width = Math.round(Math.min(side, side * a)),
    height = Math.round(width / a)
  let c: HTMLCanvasElement
  const finale = card && world.finale
  const expose = (w: number, h: number) => {
    const note = card
      ? layoutGreeting(w, h, world.prefs.name.trim(), world.prefs.wish.trim() || defaultWish, finale)
      : undefined
    const print = world.still(w, h, finale, note?.headroom || 0)
    note?.draw(print.getContext('2d')!)
    return print
  }
  try {
    c = expose(width, height)
  } catch {
    c = expose(Math.floor(width * 0.67), Math.floor(height * 0.67))
  }
  const file = await new Promise<Blob | null>((resolve) => c.toBlob(resolve, 'image/png'))
  if (!file) throw Error('导出失败')
  download(file, 'Christmas-Wonderland-' + (card ? 'Card-' : '') + c.width + 'x' + c.height + '.png')
  return c.width + ' × ' + c.height
}

function download(file: Blob, filename: string) {
  const url = URL.createObjectURL(file)
  const aTag = document.createElement('a')
  aTag.download = filename
  aTag.href = url
  document.body.append(aTag)
  aTag.click()
  aTag.remove()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
}

/** Reuse only the packaged runtime and its original template. User text, browser extensions
 * and transient UI elements are never copied out of the live DOM into the program. */
export async function saveInteractiveCard(world: Wonderland) {
  const { name, wish, snowfall, wind, brightness, aurora, bloom } = world.prefs
  const data: Postcard = {
    id: Date.now().toString(36),
    tree: world.tree.snapshot(),
    wishes: { name: name.trim(), wish: wish.trim(), snowfall, wind, brightness, aurora, bloom },
  }
  const content = encodeURIComponent(JSON.stringify(data))
  let html: string
  const module = document.getElementById('winter-code')
  const frame = module?.dataset.template
  if (module && frame) {
    const css = document.getElementById('winter-css')?.textContent
    if (!css || !module.textContent) throw Error('Missing runtime')
    html = decodeURIComponent(frame)
      .replace('{FRAME}', () => frame)
      .replace('{SCENE}', () => content)
      .replace('{STYLE}', () => css)
      .replace('{SCRIPT}', () => module.textContent!)
  } else {
    const source = await fetch(import.meta.env.DEV ? './dist/postcard.cw' : './postcard.cw')
    if (!source.ok) throw Error('Missing postcard template')
    const template = await source.text()
    const field = '<meta id="winter-gift" content="">'
    if (!template.includes(field) || !template.includes('id="winter-code"'))
      throw Error('Unexpected postcard template')
    html = template.replace(field, () => '<meta id="winter-gift" content="' + content + '">')
  }
  download(new Blob([html], { type: 'text/html;charset=UTF-8' }), 'Christmas-Wonderland-Gift.html')
}
