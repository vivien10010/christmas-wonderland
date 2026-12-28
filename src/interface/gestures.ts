import { Raycaster, Vector2 } from 'three'
import type { Wonderland } from '../core/experience'
import type { Kind, Ornament } from '../tree'
import { pickNeighbour, greet } from './neighbours'
import type { Controls } from './controls'

type Finger = {
  x: number
  y: number
  sx: number
  sy: number
  touch: boolean
  pan: boolean
  dragged: boolean
  item: Ornament | null
}
type Pack = { x: number; y: number; kind: Kind; id: number; moved: boolean }

export function bindGestures(w: Wonderland, ui: Controls, signal: AbortSignal) {
  const { canvas, tree, director } = w
  const contacts = new Map<number, Finger>()
  const ray = new Raycaster(),
    uv = new Vector2()
  let transfer: Pack | null = null
  let suspended = false
  let suppressed = 0
  const chip = ui.host.querySelector<HTMLImageElement>('.drag-chip')!
  function pointer(x: number, y: number) {
    const bounds = canvas.getBoundingClientRect()
    uv.set(((x - bounds.left) / bounds.width) * 2 - 1, 1 - ((y - bounds.top) / bounds.height) * 2)
    ray.setFromCamera(uv, director.camera)
    return ray
  }
  function fly(x: number, y: number, kind: Kind, here: boolean, old?: number) {
    const valid = here && tree.preview(pointer(x, y), kind, old) !== null
    if (!here) tree.cancelPreview()
    canvas.style.cursor = valid ? 'copy' : old ? 'grabbing' : 'crosshair'
    chip.hidden = valid || old !== undefined
    if (!chip.hidden) {
      chip.src = ui.images[kind]
      chip.style.transform = `translate(${x - 31}px,${y - 31}px)`
    }
  }
  function hang(x: number, y: number, kind: Kind, old?: number) {
    const position = tree.place(pointer(x, y), kind, old)
    chip.hidden = true
    if (!position) {
      ui.notify('请把饰品放在松枝上')
      return
    }
    w.sparkle(position)
    ui.kit = null
    ui.refresh(true)
  }
  function cancel() {
    ui.host.classList.remove('dragging')
    tree.cancelPreview()
    contacts.clear()
    transfer = null
    chip.hidden = true
    suspended = false
    canvas.style.cursor = ''
  }
  const unlock = () => w.sound.unlock()
  window.addEventListener('pointerdown', unlock, { capture: true, signal })
  // Touch devices may only grant audio activation on pointer release.
  window.addEventListener('pointerup', unlock, { capture: true, signal })
  window.addEventListener('keydown', unlock, { capture: true, signal })
  window.addEventListener('blur', cancel, { signal })
  canvas.addEventListener('contextmenu', (e) => e.preventDefault(), { signal })
  canvas.addEventListener('dblclick', (e) => e.preventDefault(), { signal })
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      if (!w.showing) {
        const gain = e.deltaMode === 1 ? 0.031 : 0.00118
        director.zoom(Math.exp(Math.max(-0.45, Math.min(0.45, e.deltaY * gain))))
        if (ui.kit) tree.cancelPreview()
      }
    },
    { passive: false, signal },
  )
  // The pointer stays captured even after leaving the thumbnail, including touch and stylus drags.
  ui.host.addEventListener(
    'pointerdown',
    (e) => {
      const button = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-kind]')
      if (!button || transfer || e.button !== 0 || w.showing || ui.hidden) return
      const kind = button.dataset.kind as Kind
      transfer = { kind, id: e.pointerId, x: e.clientX, y: e.clientY, moved: false }
      button.setPointerCapture(e.pointerId)
    },
    { signal },
  )
  ui.host.addEventListener(
    'click',
    (e) => {
      if (performance.now() < suppressed && e.detail > 0 && (e.target as HTMLElement).closest('[data-kind]')) {
        e.preventDefault()
        e.stopImmediatePropagation()
      }
    },
    { capture: true, signal },
  )
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      if (transfer || (w.showing && !ui.hidden)) return
      const x = e.clientX,
        y = e.clientY,
        pan = e.shiftKey || e.button === 2 || e.button === 1
      const item = !pan && !ui.kit && !ui.hidden && ui.panel === 'decorate' ? tree.pick(pointer(x, y)) : null
      canvas.setPointerCapture(e.pointerId)
      contacts.set(e.pointerId, { x, y, sx: x, sy: y, touch: e.pointerType === 'touch', pan, dragged: false, item })
      if (contacts.size > 1) {
        suspended = true
        tree.cancelPreview()
        for (const f of contacts.values()) {
          f.dragged = true
          f.item = null
        }
      }
    },
    { signal },
  )
  window.addEventListener(
    'pointermove',
    (e) => {
      const { clientX: x, clientY: y } = e
      if (transfer?.id === e.pointerId) {
        const a = transfer
        if (!a.moved && Math.hypot(a.x - x, a.y - y) > 5) {
          transfer.moved = true
          ui.host.classList.add('dragging')
        }
        if (a.moved) fly(x, y, a.kind, document.elementFromPoint(x, y) === canvas)
        return
      }
      if (w.showing) return
      const f = contacts.get(e.pointerId)
      if (!f) {
        if (e.pointerType === 'touch' || transfer) return
        if (e.target !== canvas || ui.hidden || director.riding) {
          if (ui.kit) tree.cancelPreview()
          canvas.style.cursor = ''
          return
        }
        const rc = pointer(x, y)
        if (ui.panel === 'decorate' && ui.kit) {
          canvas.style.cursor = tree.preview(rc, ui.kit) ? 'copy' : 'crosshair'
        } else {
          const item = ui.panel === 'decorate' && tree.pick(rc)
          canvas.style.cursor = item
            ? 'grab'
            : tree.hit(rc) || w.rides.pick(rc) || (ui.panel !== 'decorate' && pickNeighbour(rc, w))
              ? 'pointer'
              : 'grab'
        }
        return
      }
      const dx = x - f.x,
        dy = y - f.y
      if (contacts.size === 2) {
        const b = [...contacts.values()].find((g) => g !== f)!
        const prev = Math.hypot(f.x - b.x, f.y - b.y),
          now = Math.hypot(x - b.x, y - b.y)
        if (prev > 4 && now > 4) director.zoom(prev / now)
        director.drag(dx * 0.5, dy * 0.5, true)
        f.x = x
        f.y = y
        return
      }
      if (suspended) return
      if (Math.hypot(x - f.sx, y - f.sy) > (f.touch ? 7 : 4)) f.dragged = true
      if (!f.dragged) return
      if (f.item && ui.panel === 'decorate') {
        fly(x, y, f.item.kind, document.elementFromPoint(x, y) === canvas, f.item.id)
      } else if (ui.kit && !f.pan && ui.panel === 'decorate' && tree.hit(pointer(f.sx, f.sy))) {
        fly(x, y, ui.kit, true)
      } else {
        tree.cancelPreview()
        canvas.style.cursor = 'grabbing'
        director.drag(dx, dy, f.pan)
      }
      f.x = x
      f.y = y
    },
    { signal },
  )
  window.addEventListener('pointercancel', cancel, { signal })
  window.addEventListener(
    'pointerup',
    (e) => {
      const { clientX: x, clientY: y } = e
      if (transfer?.id === e.pointerId) {
        const batch = transfer
        transfer = null
        ui.host.classList.remove('dragging')
        chip.hidden = true
        if (batch.moved) {
          suppressed = performance.now() + 55
          if (document.elementFromPoint(x, y) === canvas) hang(x, y, batch.kind)
          else tree.cancelPreview()
        }
        return
      }
      const f = contacts.get(e.pointerId)
      if (!f) return
      contacts.delete(e.pointerId)
      if (contacts.size === 0 && suspended) {
        suspended = false
        return
      }
      if (contacts.size > 0 || suspended || f.pan) return
      canvas.style.cursor = 'grab'
      chip.hidden = true
      if (ui.hidden) {
        if (!f.dragged) ui.hide(false)
        return
      }
      if (w.showing || director.riding) return
      if (document.elementFromPoint(x, y) !== canvas) {
        tree.cancelPreview()
        return
      }
      const rc = pointer(x, y)
      if (f.dragged) {
        if (f.item && ui.panel === 'decorate') hang(x, y, f.item.kind, f.item.id)
        else if (ui.kit && ui.panel === 'decorate' && tree.hit(pointer(f.sx, f.sy))) hang(x, y, ui.kit)
        return
      }
      if (ui.panel === 'decorate') {
        if (ui.kit) {
          hang(x, y, ui.kit)
          return
        }
        const item = tree.pick(rc)
        if (item || tree.selected) {
          tree.select(item?.id ?? null)
          ui.refresh(true)
          return
        }
        if (tree.hit(rc)) return
        ui.open(null)
        return
      }
      const ride = w.rides.pick(rc)
      const spot = pickNeighbour(rc, w)
      const treeDist = tree.hit(rc) ? rc.ray.origin.distanceTo(w.tree.root.position) - 2 : Infinity
      if (ride && ride.distance < treeDist && ride.distance < (spot?.distance ?? Infinity)) {
        ui.open(ride.kind)
      } else if (spot && spot.distance < treeDist) {
        ui.open(spot.kind === 'card' ? 'card' : null)
        greet(w, spot)
      } else if (treeDist < Infinity) ui.open('decorate')
      else if (ui.panel) ui.open(null)
    },
    { signal },
  )
}
