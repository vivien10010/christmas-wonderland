import {
  BoxGeometry,
  BufferGeometry,
  Color,
  CylinderGeometry,
  Euler,
  Float32BufferAttribute,
  Group,
  Int16BufferAttribute,
  IcosahedronGeometry,
  Matrix3,
  Matrix4,
  Mesh,
  OctahedronGeometry,
  PlaneGeometry,
  Quaternion,
  SphereGeometry,
  TorusGeometry,
  Vector3,
  type Material,
} from 'three'
import type { VillageFinish } from './finish'

export type Finish =
  'timber' | 'enamel' | 'cloth' | 'snow' | 'brass' | 'ice' | 'floe' | 'illuminated' | 'paint' | 'shadow' | 'spill'
export type Point = [number, number, number]
export const TAU = Math.PI * 2
export const PI = Math.PI
export const C = {
  ink: 0x17253c,
  coal: 0x222028,
  rail: 0x233842,
  slate: 0x35405a,
  copper: 0x397176,
  snow: 0xf4f9ff,
  snowBlue: 0xd3e6fb,
  ice: 0xb7d5f1,
  rose: 0xa42439,
  ruby: 0xc32837,
  holly: 0x174a38,
  spruce: 0x25634c,
  blackwood: 0x371e24,
  wood: 0x68372b,
  oak: 0x9f5939,
  cedar: 0x82422e,
  honey: 0xc8884a,
  butter: 0xffebc1,
  ivory: 0xefd9b3,
  cream: 0xf5dfbc,
  oldBrass: 0xb98545,
  brass: 0xf4bc59,
  sun: 0xffce73,
  glow: 0xffc066,
}
export const V = (x: number, y: number, z: number) => new Vector3(x, y, z)
const up = V(0, 1, 0)
const rectangles = new BoxGeometry()
const sphere = new SphereGeometry(1, 14, 10)
const bead = new SphereGeometry(1, 8, 5)
const pine = new IcosahedronGeometry(1)
const fleck = new OctahedronGeometry(1)
const poster = new PlaneGeometry()
const profile = new Map<string, BufferGeometry>()
const alternate = new WeakMap<BufferGeometry, number[]>()
function memo(key: string, create: () => BufferGeometry) {
  let geo = profile.get(key)
  if (!geo) {
    geo = create()
    profile.set(key, geo)
  }
  return geo
}
function tube(taper: number, n: number, open = false) {
  const r = Math.round(taper * 100) / 100
  return memo('p' + n + ',' + r + ',' + open, () => new CylinderGeometry(r, 1, 1, n, 1, open))
}

/** Select a coarser topology on the same vertices. Close-ups and wide shots
 * share the material, normal field and vertex buffer, including the skyline. */
function simplified(geo: BufferGeometry) {
  const known = alternate.get(geo)
  if (known) return known
  if (!(geo instanceof SphereGeometry || geo instanceof TorusGeometry)) return
  const s = geo instanceof SphereGeometry
  const w = s ? geo.parameters.widthSegments : geo.parameters.tubularSegments
  const h = s ? geo.parameters.heightSegments : geo.parameters.radialSegments
  const idx: number[] = []
  for (let y = 0; y < h; y += 2) {
    const next = Math.min(y + 2, h)
    for (let x = 0; x < w; x += 2) {
      const right = Math.min(x + 2, w)
      const a = y * (w + 1) + x,
        b = y * (w + 1) + right,
        c = next * (w + 1) + x,
        d = next * (w + 1) + right
      if (s) {
        if (y > 0) idx.push(b, a, d)
        if (next < h) idx.push(a, c, d)
      } else idx.push(c, a, d, a, b, d)
    }
  }
  alternate.set(geo, idx)
  return idx
}

/** Contiguous indexed geometry per finish. Baking transforms here keeps hundreds of
 * miniature parts from turning into scene nodes and alternating material states. */
class Batch {
  readonly position: number[] = []
  readonly normal: number[] = []
  readonly uv: number[] = []
  readonly colour: number[] = []
  readonly meta: number[] = []
  readonly anchors: number[] = []
  readonly index: number[] = []
  readonly reduced: number[] = []
  readonly detailed: number[] = []
  constructor(readonly kind: Finish) {}
  add(
    geo: BufferGeometry,
    mat: Matrix4,
    tone: number,
    intensity: number,
    phase: number,
    style: number,
    atlas?: number[],
    site?: Point,
  ) {
    const p = geo.getAttribute('position')
    const n = geo.getAttribute('normal')
    const t = geo.getAttribute('uv')
    const dye = geo.getAttribute('color')
    const off = this.position.length / 3
    const a = mat.elements
    const b = new Matrix3().getNormalMatrix(mat).elements
    const color = new Color(tone).multiplyScalar(intensity)
    const meta = this.kind === 'illuminated' || this.kind === 'spill' || this.kind === 'shadow'
    const flip = mat.determinant() < 0
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i)
      this.position.push(
        a[0] * x + a[4] * y + a[8] * z + a[12],
        a[1] * x + a[5] * y + a[9] * z + a[13],
        a[2] * x + a[6] * y + a[10] * z + a[14],
      )
      const nx = n.getX(i),
        ny = n.getY(i),
        nz = n.getZ(i)
      const q = b[0] * nx + b[3] * ny + b[6] * nz,
        r = b[1] * nx + b[4] * ny + b[7] * nz,
        s = b[2] * nx + b[5] * ny + b[8] * nz
      const mag = 1 / (Math.hypot(q, r, s) || 1)
      this.normal.push(q * mag, r * mag, s * mag)
      if (this.kind === 'timber') {
        // Run grain along the length of each board, including inclined roof battens.
        const dx = Math.hypot(a[0], a[1], a[2]),
          dy = Math.hypot(a[4], a[5], a[6]),
          dz = Math.hypot(a[8], a[9], a[10])
        const u = dy > dx && dy > dz ? y * dy : dx > dz ? x * dx : z * dz
        this.uv.push(u * 0.58 + a[14] * 0.29, (x * dx + y * dy + z * dz - u) * 1.8 + a[12] * 0.83 + a[13] * 1.1)
      } else if (atlas) this.uv.push(atlas[0] + t.getX(i) * atlas[2], atlas[1] + t.getY(i) * atlas[3])
      else this.uv.push(t?.getX(i) ?? 0, t?.getY(i) ?? 0)
      if (dye) this.colour.push(color.r * dye.getX(i), color.g * dye.getY(i), color.b * dye.getZ(i))
      else this.colour.push(color.r, color.g, color.b)
      if (meta) this.meta.push(phase, style)
      if (site) this.anchors.push(site[0], site[1], site[2])
      else this.anchors.push(0, 0, 0)
    }
    const idx = geo.getIndex(),
      low = simplified(geo)
    const main = low ? this.detailed : this.index
    if (low)
      for (let i = 0; i < low.length; i += 3) {
        this.reduced.push(off + low[i], off + low[i + (flip ? 2 : 1)], off + low[i + (flip ? 1 : 2)])
      }
    if (idx) {
      for (let i = 0; i < idx.count; i += 3)
        main.push(off + idx.getX(i), off + idx.getX(i + (flip ? 2 : 1)), off + idx.getX(i + (flip ? 1 : 2)))
    } else {
      for (let i = 0; i < p.count; i += 3) main.push(off + i, off + i + (flip ? 2 : 1), off + i + (flip ? 1 : 2))
    }
  }
  mesh(mat: Material) {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.position, 3))
    g.setAttribute('site', new Int16BufferAttribute(this.anchors, 3))
    g.setAttribute('normal', new Float32BufferAttribute(this.normal, 3))
    g.setAttribute('uv', new Float32BufferAttribute(this.uv, 2))
    g.setAttribute('color', new Float32BufferAttribute(this.colour, 3))
    if (this.meta.length) g.setAttribute('village', new Float32BufferAttribute(this.meta, 2))
    if (this.reduced.length) {
      g.setIndex(this.reduced.concat(this.index, this.detailed))
      g.userData.near = [this.reduced.length, this.index.length + this.detailed.length]
      g.userData.far = [0, this.index.length + this.reduced.length]
      g.setDrawRange(this.reduced.length, this.index.length + this.detailed.length)
    } else g.setIndex(this.index)
    g.computeBoundingSphere()
    const obj = new Mesh(g, mat)
    const shadow = this.kind !== 'spill' && this.kind !== 'shadow' && this.kind !== 'illuminated'
    obj.castShadow = shadow && this.kind !== 'ice' && this.kind !== 'paint' && this.kind !== 'floe'
    obj.receiveShadow = shadow
    obj.name = 'Village • ' + this.kind
    if (this.kind === 'shadow') obj.renderOrder = 1
    if (this.kind === 'spill') obj.renderOrder = 2
    return obj
  }
}

export function surface(points: Point[], index: number[], uv?: number[]) {
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(points.flat(), 3))
  if (uv) geo.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  geo.setIndex(index)
  geo.computeVertexNormals()
  return geo
}

const orientation = (pitch: number, yaw: number, roll: number) =>
  new Quaternion().setFromEuler(new Euler(pitch, yaw, roll, 'YXZ'))
const matrix = (x: number, y: number, z: number, q: Quaternion, sx: number, sy: number, sz: number) =>
  new Matrix4().compose(V(x, y, z), q, V(sx, sy, sz))

export class Craft {
  private parts = new Map<Finish, Batch>()
  private frame = new Matrix4()
  private seed: number
  phase = 0.5
  footprint = 0
  private anchor?: Point
  constructor(
    readonly finish: VillageFinish,
    seed = 120843,
  ) {
    this.seed = seed
  }
  rand(min = 0, max = 1) {
    this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0
    return min + ((max - min) * this.seed) / 4294967296
  }
  pick<T>(v: T[]) {
    return v[Math.floor(this.rand(0, v.length))]
  }
  world(x: number, y: number, z: number) {
    return V(x, y, z).applyMatrix4(this.frame)
  }
  pose() {
    return this.frame.clone()
  }
  block(x: number, y: number, z: number, yaw: number, draw: () => void, pitch = 0, roll = 0, scale = 1) {
    const old = this.frame,
      t = this.phase,
      base = this.anchor
    if (this.footprint && !base)
      this.anchor = [Math.round(x * 100), Math.round(z * 100), Math.round(this.footprint * 100)]
    this.frame = old.clone().multiply(matrix(x, y, z, orientation(pitch, yaw, roll), scale, scale, scale))
    draw()
    this.frame = old
    this.phase = t
    this.anchor = base
  }
  stage(x: number, y: number, z: number, roll: number, draw: () => void) {
    this.block(x, y, z, 0, draw, 0, roll)
  }
  put(
    kind: Finish,
    tone: number,
    geo: BufferGeometry,
    x: number,
    y: number,
    z: number,
    sx = 1,
    sy = 1,
    sz = 1,
    q = orientation(0, 0, 0),
    amount = 1,
    style = 0,
    atlas?: number[],
  ) {
    let b = this.parts.get(kind)
    if (!b) {
      b = new Batch(kind)
      this.parts.set(kind, b)
    }
    b.add(
      geo,
      this.frame.clone().multiply(matrix(x, y, z, q, sx, sy, sz)),
      tone,
      amount,
      this.phase,
      style,
      atlas,
      this.anchor,
    )
  }
  box(
    kind: Finish,
    tone: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    roll = 0,
    pitch = 0,
    yaw = 0,
  ) {
    this.put(kind, tone, rectangles, x, y, z, w, h, d, orientation(pitch, yaw, roll))
  }
  ball(
    kind: Finish,
    tone: number,
    x: number,
    y: number,
    z: number,
    rx: number,
    ry = rx,
    rz = rx,
    detail = 1,
    roll = 0,
    pitch = 0,
  ) {
    const g = detail === 2 ? sphere : detail === 1 ? bead : detail === 0 ? pine : fleck
    this.put(kind, tone, g, x, y, z, rx, ry, rz, orientation(pitch, 0, roll))
  }
  column(
    kind: Finish,
    tone: number,
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    top = r,
    n = 12,
    pitch = 0,
    roll = 0,
    amount = 1,
  ) {
    this.put(kind, tone, tube(top / r, n), x, y, z, r, h, r, orientation(pitch, 0, roll), amount)
  }
  beam(kind: Finish, tone: number, p: Point, end: Point, width: number, depth = width, round = 0, taper = 1) {
    const vec = V(...end).sub(V(...p))
    const length = vec.length()
    if (length < 1e-5) return
    const q = new Quaternion().setFromUnitVectors(up, vec.normalize())
    this.put(
      kind,
      tone,
      round ? tube(taper, round, true) : rectangles,
      (p[0] + end[0]) / 2,
      (p[1] + end[1]) / 2,
      (p[2] + end[2]) / 2,
      width,
      length,
      depth,
      q,
    )
  }
  wire(kind: Finish, tone: number, p: Point[], r: number, n = 6) {
    for (let i = 1; i < p.length; i++) this.beam(kind, tone, p[i - 1], p[i], r, r, n)
  }
  ring(
    kind: Finish,
    tone: number,
    x: number,
    y: number,
    z: number,
    r: number,
    thickness: number,
    pitch = 0,
    segments = 24,
    start = 0,
    arc = TAU,
  ) {
    const t = Math.round((thickness / r) * 100) * 0.01
    const geo = memo('o' + t + ',' + segments + ',' + arc, () => new TorusGeometry(1, t, 6, segments, arc))
    this.put(kind, tone, geo, x, y, z, r, r, r, orientation(pitch, 0, start))
  }
  light(x: number, y: number, z: number, r: number, color = C.sun, power = 4, maxDetail = false) {
    this.put('illuminated', color, maxDetail ? bead : pine, x, y, z, r, r, r, undefined, power)
  }
  glass(x: number, y: number, z: number, w: number, h: number, color = C.glow, power = 2.25, style = 1) {
    this.put('illuminated', color, poster, x, y, z, w, h, 1, undefined, power, style)
  }
  sign(x: number, y: number, z: number, w: number, h: number, id: string) {
    this.put('paint', 0xffffff, poster, x, y, z, w, h, 1, undefined, 1, 0, this.finish.rect(id))
  }
  stamp(x: number, z: number, w: number, d: number, alpha = 0.5, y = 0.026, color = C.ink) {
    this.put('shadow', color, poster, x, y, z, w, d, 1, orientation(-PI / 2, 0, 0), 1, alpha)
  }
  pool(x: number, z: number, w: number, d: number, power = 0.56, y = 0.031, tone = 0xffaa49, style = 0) {
    this.put('spill', tone, poster, x, y, z, w, d, 1, orientation(-PI / 2, 0, 0), power, style)
  }
  /** Pillow of wind-packed snow with a sagging front lip and rounded, irregular edge. */
  snow(x: number, y: number, z: number, w: number, h: number, d: number, lod = 1, color = C.snow) {
    const nx = lod === 2 ? 12 : lod === 1 ? 6 : 3,
      nz = lod === 2 ? 9 : lod === 1 ? 5 : 2
    const seed = this.rand(0, 50)
    const row: Point[] = [],
      idx: number[] = []
    const count = 2 * (nx + nz)
    const wave = (u: number, v: number) =>
      Math.cos(u * 6 + seed) * 0.6 + Math.sin(v * 7 + seed) * 0.5 + Math.cos(11 * v + 5 * u + 2 * seed) * 0.32
    for (let k = 0; k < (lod ? 5 : 3); k++) {
      const edge = lod ? [0.77, 0.96, 1, 0.95, 0.65][k] : [0.78, 1, 0.82][k]
      const level = lod ? [-0.5, -0.44, -0.05, 0.33, 0.49][k] : [-0.48, 0.06, 0.49][k]
      const inset = 1 - edge
      const sx = 1 - (Math.min(w * 0.5, h * 1.75) / w) * inset * 2.9
      const sz = 1 - (Math.min(d * 0.5, h * 1.75) / d) * inset * 2.9
      for (let i = 0; i < count; i++) {
        const u = i < nx ? -1 + (2 * i) / nx : i < nx + nz ? 1 : i < 2 * nx + nz ? 1 - (2 * (i - nx - nz)) / nx : -1
        const v =
          i < nx
            ? -1
            : i < nx + nz
              ? -1 + (2 * (i - nx)) / nz
              : i < 2 * nx + nz
                ? 1
                : 1 - (2 * (i - 2 * nx - nz)) / nz
        const a = wave(u, v)
        const corner = u * u * v * v
        row.push([
          u * (w * sx * 0.5 + Math.min(w * 0.09, h * 0.12) * (a * 0.58 - corner)),
          h * (level + (level < 0.1 ? 0.125 : 0.08) * a + (level > 0 ? 0.02 : 0)),
          v * (d * sz * 0.5 + Math.min(d * 0.12, h * 0.17) * (0.39 * wave(v, -u) - corner)),
        ])
        if (k) {
          const m = (k - 1) * count + i,
            next = (k - 1) * count + ((i + 1) % count)
          idx.push(m, m + count, next, next, m + count, next + count)
        }
      }
    }
    const last = row.length - count,
      center = row.length
    row.push([0, h * 0.53, 0], [0, -h * 0.48, 0])
    for (let i = 0; i < count; i++) {
      const next = (i + 1) % count
      idx.push(center, last + next, last + i, center + 1, i, next)
    }
    const geo = surface(row, idx)
    this.put('snow', color, geo, x, y, z)
    geo.dispose()
  }
  bake(parent: Group, name: string) {
    const group = new Group()
    group.name = name
    for (const [key, b] of this.parts) {
      const material = this.finish.materials[key]
      group.add(b.mesh(material))
    }
    parent.add(group)
    this.parts.clear()
    return group
  }
}
