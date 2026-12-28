import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  Euler,
  Float32BufferAttribute,
  LatheGeometry,
  Matrix3,
  Matrix4,
  Quaternion,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
const white = new Color()
type Paint = number | Color
export type Finish = 'metal' | 'satin' | 'matte' | 'glass' | 'luminous' | 'ice' | 'confetti'
export type Chunk = { geometry: BufferGeometry; finish: Finish }
const color = new Color()
const v = V()
const n = V()
const m4 = new Matrix4()
const m3 = new Matrix3()
const one = V(1, 1, 1)
const zero = V()
const id = new Quaternion()
const up = V(0, 1, 0)

/**
 * A small indexed geometry writer. Most miniature objects have hundreds of tiny
 * parts. Store colour per vertex so repeated pieces share a single material.
 */
export class Batch {
  p: number[] = []
  c: number[] = []
  n: number[] = []
  i: number[] = []
  uv: number[] = []
  get size() {
    return this.p.length / 3
  }
  at(position: Vector3, col: Paint, normal?: Vector3, u?: number, v?: number) {
    this.p.push(position.x, position.y, position.z)
    if (normal) this.n.push(normal.x, normal.y, normal.z)
    if (u !== undefined && v !== undefined) this.uv.push(u, v)
    if (typeof col === 'number') col = color.setHex(col)
    this.c.push(col.r, col.g, col.b)
    return this.size - 1
  }
  tri(a: number, b: number, c: number) {
    this.i.push(a, b, c)
  }
  quad(a: number, b: number, c: number, d: number) {
    this.i.push(a, b, d, b, c, d)
  }
  /** Vertices with explicit normals. */
  push(geom: BufferGeometry, col: Paint = white, offset = zero, q = id, s = one) {
    const matrix = m4.compose(offset, q, s)
    m3.getNormalMatrix(matrix)
    const P = geom.attributes.position as BufferAttribute
    const N = geom.attributes.normal as BufferAttribute
    const C = geom.attributes.color as BufferAttribute | undefined
    const count = this.size
    if (typeof col === 'number') col = new Color(col)
    for (let j = 0; j < P.count; j++) {
      v.fromBufferAttribute(P, j).applyMatrix4(matrix)
      n.fromBufferAttribute(N, j).applyMatrix3(m3).normalize()
      this.at(v, C ? color.fromBufferAttribute(C, j).multiply(col) : col, n)
    }
    const idx = geom.index
    if (idx) for (let j = 0; j < idx.count; j++) this.i.push(idx.getX(j) + count)
    else for (let j = 0; j < P.count; j++) this.i.push(j + count)
  }
  build() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.p, 3))
    g.setAttribute('color', new Float32BufferAttribute(this.c, 3))
    if (this.uv.length) g.setAttribute('uv', new Float32BufferAttribute(this.uv, 2))
    g.setIndex(this.i)
    if (this.n.length === this.p.length) g.setAttribute('normal', new Float32BufferAttribute(this.n, 3))
    else g.computeVertexNormals()
    return g
  }
}

const table = new Map<string, BufferGeometry>()
function primitive(key: string, f: () => BufferGeometry) {
  const existing = table.get(key)
  if (existing) return existing
  const geom = f()
  table.set(key, geom)
  return geom
}
export function turn(x = 0, y = 0, z = 0) {
  return new Quaternion().setFromEuler(new Euler(x, y, z))
}
export const between = (a: Vector3, b: Vector3) =>
  new Quaternion().setFromUnitVectors(up, b.clone().sub(a).normalize())

export class Craft {
  batches = new Map<Finish, Batch>()
  layer(f: Finish) {
    let batch = this.batches.get(f)
    if (!batch) {
      batch = new Batch()
      this.batches.set(f, batch)
    }
    return batch
  }
  finish(): Chunk[] {
    const chunks: Chunk[] = []
    this.batches.forEach((batch, finish) => {
      if (batch.size) chunks.push({ geometry: batch.build(), finish })
    })
    return chunks
  }
  box(f: Finish, color: Paint, pos: Vector3, size: Vector3, rot = id, rounded = false) {
    const geom = rounded
      ? primitive('bevel', () => new RoundedBoxGeometry(1, 1, 1, 1, 0.038))
      : primitive('box', () => new BoxGeometry())
    this.layer(f).push(geom, color, pos, rot, size)
  }
  orb(f: Finish, color: Paint, pos: Vector3, scale: number | Vector3, q = id, w = 10, h = Math.floor(w * 0.7)) {
    const geom = primitive('ball' + w + '-' + h, () => new SphereGeometry(1, w, h))
    this.layer(f).push(geom, color, pos, q, typeof scale === 'number' ? V(scale, scale, scale) : scale)
  }
  bead(f: Finish, color: Paint, pos: Vector3, scale: number | Vector3, q = id) {
    this.orb(f, color, pos, scale, q, 6, 4)
  }
  pole(f: Finish, color: Paint, a: Vector3, b: Vector3, r: number, r2 = r, segments = 6, cap = false) {
    const len = a.distanceTo(b)
    if (len < 0.000001) return
    const key = 'shaft' + segments + '_' + r2 / r + '_' + cap
    const geom = primitive(key, () => new CylinderGeometry(r2 / r, 1, 1, segments, 1, !cap))
    this.layer(f).push(geom, color, a.clone().lerp(b, 0.5), between(a, b), V(r, len, r))
  }
  tube(f: Finish, color: Paint, points: Vector3[], radius: number, segments: number, sides = 5, closed = false) {
    const line = new CatmullRomCurve3(points, closed)
    const geom = new TubeGeometry(line, segments, radius, sides, closed)
    this.layer(f).push(geom, color)
    geom.dispose()
  }
  ring(f: Finish, color: Paint, pos: Vector3, radius: number, wire: number, rot = id, segments = 14, sides = 4) {
    const geom = primitive(
      'hoop' + segments + '_' + wire / radius + '_' + sides,
      () => new TorusGeometry(1, wire / radius, sides, segments),
    )
    this.layer(f).push(geom, color, pos, rot, V(radius, radius, radius))
  }
  turned(f: Finish, color: Paint, pos: Vector3, profile: number[][], q = id, segments = 14) {
    const geom = new LatheGeometry(
      profile.map(([x, y]) => new Vector2(x, y)),
      segments,
    )
    this.layer(f).push(geom, color, pos, q)
    geom.dispose()
  }
  /** A fluted silk surface following a spline, with contrasting selvedge. */
  silk(
    f: Finish,
    color: Paint,
    path: Vector3[],
    width: number,
    axis: Vector3,
    endAxis = axis,
    trim?: Paint,
    steps = 12,
  ) {
    const curve = new CatmullRomCurve3(path)
    const b = this.layer(f)
    const start = b.size
    const across = trim === undefined ? [-1, 0, 1] : [-1, -0.89, -0.84, 0, 0.84, 0.89, 1]
    const shade = typeof color === 'number' ? new Color(color) : color
    const edge = typeof trim === 'number' ? new Color(trim) : trim
    for (let i = 0; i <= steps; i++) {
      const t = i / steps
      const p = curve.getPointAt(t)
      const tangent = curve.getTangentAt(t)
      const lat = axis.clone().lerp(endAxis, t)
      lat.addScaledVector(tangent, -lat.dot(tangent)).normalize()
      const normal = tangent.clone().cross(lat).normalize()
      for (let j = 0; j < across.length; j++) {
        const k = across[j]
        const isEdge = Math.abs(k) > 0.86 && !!edge
        const pos = p
          .clone()
          .addScaledVector(lat, width * 0.5 * k)
          .addScaledVector(normal, width * 0.125 * (1 - k * k))
        const u = normal
          .clone()
          .addScaledVector(lat, k * 0.5)
          .normalize()
        b.at(pos, isEdge ? edge! : shade.clone().multiplyScalar(0.94 + 0.06 * Math.cos(k * 4)), u)
        if (j && i) {
          const a = start + i * across.length + j
          b.quad(a - 1 - across.length, a - 1, a, a - across.length)
        }
      }
    }
  }
}
