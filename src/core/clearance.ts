import { InstancedMesh, Matrix4, Mesh, Vector3, type Object3D } from 'three'
import { mix, smooth } from './math'
import type { Rides } from '../rides'

const centre = 238,
  size = centre * 2 + 1,
  step = 0.25
const toGrid = (x: number) => x / step + centre
type Plot = (x: number, y: number, z: number) => void

/** Bake a safety surface once from the actual architecture, forest instances and
 * moving envelopes. The camera only does bilinear lookups while being dragged.
 * Two distance sweeps turn cliffs into finite slopes. Filtering each ramp
 * keeps the lens from rocking as it crosses spires and individual roof tiles. */
export class CameraClearance {
  private readonly surface = new Float32Array(size * size)
  constructor(village: Object3D, forest: Object3D, rides: Rides) {
    const floor = this.surface,
      point = new Vector3(),
      matrix = new Matrix4()
    const add: Plot = (x, y, z) => {
      if (y < 0.25) return
      const i = Math.round(toGrid(x)),
        j = Math.round(toGrid(z))
      if (i < 1 || j < 1 || i >= size - 1 || j >= size - 1) return
      const k = i + size * j
      if (floor[k] < y) floor[k] = y
    }
    const architecture = (node: Object3D) => {
      if (!(node instanceof Mesh) || node instanceof InstancedMesh || node.material.transparent) return
      const positions = node.geometry.getAttribute('position')
      for (let j = 0; j < positions.count; j++) {
        point.fromBufferAttribute(positions, j).applyMatrix4(node.matrixWorld)
        add(point.x, point.y, point.z)
      }
    }
    village.updateWorldMatrix(true, true)
    village.traverse(architecture)
    rides.supports.updateWorldMatrix(true, true)
    rides.supports.traverse(architecture)
    rides.plotClearance(add)
    forest.traverse((node) => {
      if (!(node instanceof InstancedMesh) || !node.name) return
      const cabin = !!node.geometry.attributes.litPane
      for (let j = 0; j < node.count; j++) {
        node.getMatrixAt(j, matrix)
        const e = matrix.elements
        const y = e[13] + e[5] * (cabin ? 1.665 : 1)
        add(e[12], y, e[14])
        if (cabin)
          for (let k = 0; k < 6; k++) {
            const t = (k * Math.PI) / 3
            add(
              e[12] + e[0] * Math.cos(t) + e[8] * Math.sin(t),
              y - 0.4,
              e[14] + e[2] * Math.cos(t) + e[10] * Math.sin(t),
            )
          }
      }
    })
    // Keep the tree clear from other presets, including a manual orbit
    // about the cocoa stall. Its editor has a dedicated near-plane system.
    add(0, 10.74, 0)
    for (const side of [-1, 1]) {
      const end = side > 0 ? size - 1 : 0
      const slope = step * 1.78,
        diagonal = slope * Math.SQRT2
      for (let j = side > 0 ? 1 : size - 2; j !== end; j += side)
        for (let i = side > 0 ? 1 : size - 2; i !== end; i += side) {
          const k = j * size + i,
            p = k - size * side
          floor[k] = Math.max(
            floor[k],
            floor[k - side] - slope,
            floor[p] - slope,
            floor[p - 1] - diagonal,
            floor[p + 1] - diagonal,
          )
        }
    }
    const temp = new Float32Array(floor.length)
    const smoothRow = (a: Float32Array, b: Float32Array, d: number) => {
      for (let k = 4 * size; k < a.length - 4 * size; k++) {
        b[k] =
          (a[k] * 6 +
            4 * (a[k - d] + a[k + d]) +
            2 * (a[k - 2 * d] + a[k + 2 * d]) +
            (a[k - 3 * d] + a[k + 3 * d])) *
          0.05
      }
    }
    for (let i = 0; i < 3; i++) {
      smoothRow(floor, temp, 1)
      smoothRow(temp, floor, size)
    }
  }
  private height(x: number, z: number) {
    const a = toGrid(x),
      b = toGrid(z),
      i = Math.floor(a),
      j = Math.floor(b)
    if (i < 0 || j < 0 || i >= size - 1 || j >= size - 1) return 0
    const field = this.surface,
      n = i + size * j
    return mix(mix(field[n], field[n + 1], a - i), mix(field[n + size], field[n + size + 1], a - i), b - j)
  }
  private lower = 0
  private rate = 0
  reset(height: number) {
    this.lower = height
    this.rate = 0
  }
  lift(eye: Vector3, target: Vector3, dt: number, skyline: number, arriving: boolean) {
    const dx = eye.x - target.x,
      dz = eye.z - target.z
    const length = Math.hypot(dx, dz)
    const lookahead = smooth(4.2, 9.9, length)
    // Sample a fan a little way ahead of the lens. Project obstacles onto
    // the camera end of each ray so a rooftop cannot fill the whole frame.
    // Tangential samples start the ascent before the edge of a building.
    const reach = Math.min(0.42, 5.2 / Math.max(0.01, length)) * lookahead
    const cone = 0.014 + 0.064 * smooth(7.8, 13, length)
    let floor = 0
    for (let ray = -5; ray <= 5; ray++) {
      const angle = ray * cone
      const c = Math.cos(angle),
        s = Math.sin(angle)
      const x = c * dx - s * dz,
        z = s * dx + c * dz
      const spread = ray * ray * 0.214
      for (let k = 0; k <= 9; k++) {
        const t = (reach * k) / 9
        const h = this.height(target.x + x * (1 - t), target.z + z * (1 - t))
        const margin = 0.58 + 0.93 * smooth(2.45, 4.6, h)
        const falloff = smooth(0.27, 0.46, t)
        const safe = (h + margin - target.y * t) / (1 - t)
        const raised = mix(safe, h, falloff)
        floor = Math.max(floor, raised - spread)
      }
    }
    floor = Math.max(skyline, Math.min(floor, 13.1))
    // Smooth the clearance independently of the user's pitch and zoom.
    // An exact critically damped spring adapts even when the refresh rate changes.
    if (arriving) this.reset(floor)
    else {
      const f = this.lower - floor,
        omega = f > 0 ? 9 : 18
      const v = this.rate + omega * f,
        k = Math.exp(-omega * dt)
      this.lower = floor + (f + dt * v) * k
      this.rate = (this.rate - dt * omega * v) * k
    }
    const at = this.height(eye.x, eye.z)
    const guard = at + 0.56 + 0.78 * smooth(2.51, 5, at)
    const soft = Math.max(0, 0.56 - Math.abs(this.lower - guard))
    const gap = Math.max(this.lower, guard) + (soft * soft) / 2.24 - eye.y
    eye.y += gap > 0.24 ? gap : gap < -0.24 ? 0 : (gap + 0.24) ** 2 / 0.96
  }
}
