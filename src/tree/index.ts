import {
  BufferGeometry,
  DoubleSide,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  Object3D,
  Raycaster,
  Sphere,
  Texture,
  Vector3,
} from 'three'
import { pool } from '../core/accents'
import type { Frame, Part } from '../core/scene'
import { decorate, locate, restore, storageKey } from './design'
import { Spruce } from './foliage'
import { presents } from './gifts'
import { Hangers, pose } from './hangers'
import { Garlands } from './lights'
import { OrnamentShop } from './materials'
import {
  isCrown,
  isWrap,
  radial,
  radius,
  sizes,
  starY,
  tau,
  treeTip,
  type Design,
  type Kind,
  type LightColor,
  type LightMode,
  type Ornament,
  type Placed,
} from './types'

export { catalog } from './types'
export type { Kind, LightColor, LightMode, Ornament } from './types'

// This low-cost surface is exclusively a raycasting accelerator. It is never
// added to the scene. Snapping uses the actual tip positions of the 3D boughs.
function hitSurface() {
  const verts: Vector3[] = [],
    idx: number[] = []
  const steps = 48
  for (let j = 0; j <= 30; j++) {
    const y = 0.5 + ((treeTip - 0.5) * j) / 30
    for (let i = 0; i < steps; i++) {
      const theta = (i * tau) / steps
      const r = radius(y, theta) + (j === 0 ? -0.14 : 0.132)
      verts.push(radial(theta, r, y))
      if (j) {
        const a = (j - 1) * steps + i,
          b = (j - 1) * steps + ((i + 1) % steps)
        idx.push(a, b, a + steps, b, b + steps, a + steps)
      }
    }
  }
  const g = new BufferGeometry().setFromPoints(verts)
  g.setIndex(idx)
  return new Mesh(g, new MeshBasicMaterial({ side: DoubleSide }))
}

const canopyCentre = new Vector3(0, 4.7, 0)
const crownSphere = new Sphere(new Vector3(0, starY, 0), 0.68)
const ghostStar: Placed = { kind: 'topper', id: -1, scale: 1, site: -1, angle: 0 }

export class ChristmasTree implements Part {
  readonly root = new Group()
  private readonly spruce = new Spruce()
  private readonly shop = new OrnamentShop()
  private readonly sites = this.spruce.mounts
  private readonly hanging = new Hangers(this.shop, this.sites)
  private readonly garlands = new Garlands(this.shop, this.sites, this.spruce.lamps)
  private readonly parcels = presents(this.shop)
  private readonly test = hitSurface()
  private readonly shade = pool(this.root, 0, 0, 8.38, 8.38, 0x111d38, 0.78, false, 0.038)
  private state = restore(this.sites) ?? decorate(this.sites)
  private history = [this.state]
  private cursor = 0
  private focus: number | null = null
  private previewID: number | null = null
  private ghost: Object3D | null = null
  private ghostKey = ''
  private time = 0
  private eye = new Vector3(0, 8.2, 28)
  private substitute = false
  constructor() {
    this.root.name = 'The village Christmas tree'
    this.root.add(this.spruce.root, this.parcels, this.garlands.root, this.hanging.root)
    this.sync()
  }
  snapshot(): Design {
    return { ...this.state, items: this.state.items.map((o) => ({ ...o })) }
  }
  get color() {
    return this.state.color
  }
  get mode() {
    return this.state.mode
  }
  get selected(): Ornament | null {
    return this.find(this.focus) ?? null
  }
  get canUndo() {
    return this.cursor > 0
  }
  get canRedo() {
    return this.cursor < this.history.length - 1
  }
  get count() {
    return this.state.items.length
  }
  get hasTopper() {
    return !!this.crown()
  }
  private find(id: number | null) {
    return id === null ? undefined : this.state.items.find((o) => o.id === id)
  }
  private crown() {
    return this.state.items.find((o) => isCrown(o.kind))
  }
  private sync() {
    const list = this.substitute && !this.hasTopper ? [...this.state.items, ghostStar] : this.state.items
    this.hanging.sync(list)
    this.hanging.update(this.time, this.eye, this.find(this.focus), this.previewID)
    this.garlands.sync(list, this.previewID)
  }
  private change(state: Design, commit = true) {
    this.state = state
    if (!this.find(this.focus)) this.focus = null
    this.sync()
    if (!commit || JSON.stringify(this.history[this.cursor]) === JSON.stringify(state)) return
    this.history.splice(this.cursor + 1)
    this.history.push(state)
    if (this.history.length > 81) this.history.shift()
    this.cursor = this.history.length - 1
    this.save()
  }
  private restoreAt(n: number) {
    this.cancelPreview()
    this.cursor = n
    this.state = this.history[n]
    if (!this.find(this.focus)) this.focus = null
    this.sync()
    this.save()
  }
  thumbnail(kind: Kind) {
    return this.shop.thumbnail(kind)
  }
  setReflection(env: Texture | null) {
    this.shop.setReflection(env)
  }
  select(id: number | null) {
    this.focus = this.find(id)?.id ?? null
  }
  hit(ray: Raycaster) {
    return (
      ray.ray.intersectsSphere(crownSphere) || ray.intersectObject(this.test, false).length > 0 || !!this.pick(ray)
    )
  }
  pick(ray: Raycaster): Ornament | null {
    const nearest = ray.intersectObject(this.test, false)[0]
    const { item, depth } = this.hanging.pick(ray, nearest ? nearest.distance + 0.24 : ray.far)
    return this.garlands.pick(ray.ray, depth) ?? item
  }
  private snap(ray: Raycaster, kind: Kind, moving?: number): Placed | null {
    const prior = moving === undefined ? undefined : this.find(moving)
    const pointer = ray.intersectObject(this.test, false)[0]
    const o: Placed = { id: prior?.id ?? 0, kind, site: -1, scale: prior?.scale ?? 1, angle: prior?.angle ?? 0 }
    if (isCrown(kind)) return pointer || ray.ray.intersectsSphere(crownSphere) ? o : null
    if (!pointer) return null
    const wrap = isWrap(kind)
    const nearby: { pos: Vector3; r: number }[] = []
    const occupied = new Set<number>()
    const loops: { y: number; span: number }[] = []
    for (const object of this.state.items) {
      if (object.id === moving || isCrown(object.kind) || isWrap(object.kind) !== wrap) continue
      occupied.add(object.site)
      const pos = locate(object, this.sites)
      const r = (object.kind === 'bow' ? 0.27 : sizes[object.kind].radius) * object.scale
      if (wrap) loops.push({ y: pos.y, span: r })
      else if (pointer.point.distanceToSquared(pos) < 7.1) nearby.push({ pos, r })
    }
    let best = Infinity,
      which = -1
    const pos = new Vector3()
    const r = (kind === 'bow' ? 0.27 : sizes[kind].radius) * o.scale
    for (let j = 0; j < this.sites.length; j++) {
      const site = this.sites[j]
      if (Math.abs(pointer.point.y - site.y) > 1.37 || occupied.has(j)) continue
      o.site = j
      locate(o, this.sites, pos)
      if (!wrap && site.y - sizes[kind].drop * o.scale < 0.86 + r) continue
      if (wrap && (pos.y < 1.18 || pos.y > 8.76 || loops.some((l) => Math.abs(l.y - pos.y) < 0.67 * (l.span + r))))
        continue
      const dist = pointer.point.distanceToSquared(pos)
      if (dist > 1.94) continue
      let score = ray.ray.distanceSqToPoint(pos) + 0.11 * dist
      if (score > best) continue
      for (const n of nearby) {
        const overlap = n.r + r - n.pos.distanceTo(pos)
        if (overlap > 0.016) {
          score = Infinity
          break
        }
        if (overlap > -0.081) score += (overlap + 0.081) ** 2 * 4
      }
      if (score < best) {
        best = score
        which = j
      }
    }
    if (which < 0) return null
    o.site = which
    return o
  }
  preview(ray: Raycaster, kind: Kind, movingId?: number): Vector3 | null {
    const o = this.snap(ray, kind, movingId)
    if (!o) {
      this.cancelPreview()
      return null
    }
    const key = [kind, o.site, o.scale, o.angle, movingId].join('/')
    if (key !== this.ghostKey) {
      this.clearGhost()
      this.ghostKey = key
      this.previewID = movingId ?? (isCrown(kind) ? (this.crown()?.id ?? null) : null)
      const ghost = isWrap(kind) ? this.garlands.preview(o) : this.shop.model(kind, true)
      if (!isWrap(kind)) {
        ghost.matrixAutoUpdate = false
        ghost.matrix.copy(pose(o, this.sites, this.time))
      }
      this.ghost = ghost
      ghost.renderOrder = 6
      this.root.add(ghost)
      this.sync()
    }
    return locate(o, this.sites)
  }
  private clearGhost() {
    if (!this.ghost) return
    this.ghost.removeFromParent()
    if (this.ghost instanceof Mesh) this.ghost.geometry.dispose()
    this.ghost = null
    this.ghostKey = ''
    this.previewID = null
  }
  cancelPreview() {
    if (!this.ghost) return
    this.clearGhost()
    this.sync()
  }
  place(ray: Raycaster, kind: Kind, movingId?: number): Vector3 | null {
    const o = this.snap(ray, kind, movingId)
    if (!o) {
      this.cancelPreview()
      return null
    }
    this.clearGhost()
    const list = this.state.items
    if (o.id && this.find(o.id)?.site === o.site) {
      this.focus = o.id
      this.sync()
      return locate(o, this.sites)
    }
    if (!o.id) o.id = list.reduce((id, item) => Math.max(id, item.id), 0) + 1
    const items = list.filter((p) => p.id !== o.id && !(isCrown(o.kind) && isCrown(p.kind)))
    items.push(o)
    this.focus = o.id
    this.hanging.bounce(o.id, this.time)
    this.change({ ...this.state, items, mode: kind === 'lights' && this.mode === 'off' ? 'twinkle' : this.mode })
    return locate(o, this.sites)
  }
  transform(scale: number, angle: number, commit = true) {
    const item = this.find(this.focus)
    if (!item || !Number.isFinite(scale) || !Number.isFinite(angle)) return
    const edited = { ...item, scale: MathUtils.clamp(scale, 0.55, 1.8), angle: MathUtils.clamp(angle, -180, 180) }
    this.change({ ...this.state, items: this.state.items.map((o) => (o.id === item.id ? edited : o)) }, commit)
  }
  remove() {
    this.cancelPreview()
    if (!this.find(this.focus)) return
    this.change({ ...this.state, items: this.state.items.filter((o) => o.id !== this.focus) })
  }
  randomize() {
    this.cancelPreview()
    this.focus = null
    this.change(decorate(this.sites, true))
  }
  clear() {
    this.cancelPreview()
    this.focus = null
    this.change({ items: [], mode: 'off', color: this.color })
  }
  undo() {
    if (this.canUndo) this.restoreAt(this.cursor - 1)
  }
  redo() {
    if (this.canRedo) this.restoreAt(this.cursor + 1)
  }
  setLights(color: LightColor, mode: LightMode) {
    this.change({ ...this.state, color, mode })
  }
  save(): boolean {
    try {
      localStorage.setItem(storageKey, JSON.stringify(this.state))
      return true
    } catch {
      return false
    }
  }
  update(f: Frame) {
    this.time = f.time
    this.eye.copy(f.eye)
    const crown = this.crown()
    this.shop.reflect(f.brilliance * (0.71 * f.townLight + 0.29 * f.treeLight))
    const showDefault = !crown && f.showTime >= 0
    if (showDefault !== this.substitute) {
      this.substitute = showDefault
      this.sync()
    }
    this.garlands.update(
      f,
      this.color,
      this.mode,
      showDefault ? ghostStar : crown?.id === this.previewID ? undefined : crown,
    )
    this.spruce.update(f, this.garlands.bounce, this.garlands.gain)
    this.hanging.lod(f.quality, f.eye.distanceTo(canopyCentre))
    this.hanging.update(f.time, f.eye, f.showTime >= 0 ? undefined : this.find(this.focus), this.previewID)
  }
  dispose() {
    this.cancelPreview()
    this.test.geometry.dispose()
    this.test.material.dispose()
    this.hanging.dispose()
    this.spruce.disposeLevels()
    this.shop.dispose()
    const groups = [this.spruce.root, this.parcels, this.garlands.root]
    for (const group of groups)
      group.traverse((object) => {
        if (!(object instanceof Mesh)) return
        object.geometry.dispose()
        if (group === this.spruce.root) object.material.map?.dispose()
        if (!Object.values(this.shop.materials).includes(object.material)) object.material.dispose()
      })
    this.shade.material.dispose()
    this.root.removeFromParent()
  }
}
