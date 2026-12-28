import {
  Color,
  CylinderGeometry,
  DynamicDrawUsage,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  Quaternion,
  Raycaster,
  Sphere,
  TorusGeometry,
  Vector3,
} from 'three'
import { Craft, V, turn } from './craft'
import { locate } from './design'
import { OrnamentShop } from './materials'
import { isCrown, isWrap, sizes, starY, type Kind, type Mount, type Placed } from './types'

interface Rack {
  meshes: InstancedMesh[]
  items: Placed[]
  capacity: number
}
const up = V(0, 1, 0)
const zAxis = V(0, 0, 1)
const xAxis = V(1, 0, 0)
const p = V(),
  s = V(),
  q = new Quaternion(),
  q2 = new Quaternion(),
  mat = new Matrix4()
const tau = Math.PI * 2
const clasp: Partial<Record<Kind, number>> = {
  red: 0.275,
  gold: 0.273,
  silver: 0.263,
  crystal: 0.275,
  bow: 0.058,
  bell: 0.172,
  ginger: 0.274,
  cane: 0.239,
  flake: 0.268,
  star: 0.257,
  deer: 0.14,
  gift: 0.197,
}
const pin = V(),
  bend = V(),
  branch = V(),
  shaft = V(),
  threadCenter = V(),
  threadScale = V()
const threadMatrix = new Matrix4()
const threadQ = new Quaternion()
function span(mesh: InstancedMesh, j: number, a: Vector3, b: Vector3) {
  shaft.subVectors(b, a)
  threadScale.set(1, shaft.length(), 1)
  threadQ.setFromUnitVectors(up, shaft.normalize())
  threadCenter.lerpVectors(a, b, 0.5)
  mesh.setMatrixAt(j, threadMatrix.compose(threadCenter, threadQ, threadScale))
}

export function pose(o: Placed, sites: Mount[], time: number, elastic = 1) {
  const isStar = isCrown(o.kind)
  const tilt = isStar ? 0 : 0.045 * Math.sin(o.id * 11 + time * 1.41)
  const yaw = isStar ? 0 : sites[o.site].a
  locate(o, sites, p)
  q.setFromAxisAngle(up, yaw + tilt * 0.71).multiply(q2.setFromAxisAngle(zAxis, (o.angle * tau) / 360 + tilt))
  if (!isStar) q.multiply(q2.setFromAxisAngle(xAxis, -0.041 + 0.04 * Math.sin(time * 1.29 + o.id * 13.41)))
  s.setScalar(o.scale * elastic)
  return mat.compose(p, q, s)
}

export class Hangers {
  readonly root = new Group()
  private racks = new Map<Kind, Rack>()
  private compact = false
  private newID = -1
  private born = 0
  private socket: Mesh
  private cord = new CylinderGeometry(0.0056, 0.0065, 1, 5, 1, true)
  private wire!: InstancedMesh
  private ring = new Mesh(
    new TorusGeometry(1, 0.017, 4, 64),
    new MeshBasicMaterial({
      color: new Color(2.3, 1.43, 0.52),
      transparent: true,
      opacity: 0.96,
      depthWrite: false,
    }),
  )
  constructor(
    private shop: OrnamentShop,
    private sites: Mount[],
  ) {
    this.root.name = 'Hanging ornaments'
    // The support is independent of the star. Rotating a topper never turns
    // the mounting post sideways, even with a small or upside-down star.
    const mount = new Craft()
    mount.turned(
      'metal',
      0xffcb56,
      V(),
      [
        [0.047, -0.594],
        [0.051, -0.53],
        [0.024, -0.429],
        [0.018, 0],
      ],
      undefined,
      12,
    )
    mount.ring('metal', 0xe8a23c, V(0, -0.537, 0), 0.052, 0.012, turn(Math.PI / 2))
    this.socket = new Mesh(mount.finish()[0].geometry, shop.materials.metal)
    this.socket.position.y = starY
    this.root.add(this.ring, this.socket)
    this.ring.visible = false
  }
  sync(items: Placed[]) {
    if (!this.wire || this.wire.instanceMatrix.count < items.length * 2) {
      if (this.wire) {
        this.wire.removeFromParent()
        this.wire.dispose()
      }
      const capacity = 2 ** Math.ceil(Math.log2(Math.max(items.length * 2, 32)))
      this.wire = new InstancedMesh(this.cord, this.shop.materials.metal, capacity)
      this.wire.name = 'Brass hanging thread'
      this.wire.instanceColor = null
      const amber = new Color(0xecac3c)
      for (let i = 0; i < capacity; i++) this.wire.setColorAt(i, amber)
      this.wire.instanceMatrix.setUsage(DynamicDrawUsage)
      this.wire.boundingSphere = new Sphere(V(0, 5, 0), 6.1)
      this.root.add(this.wire)
    }
    const groups = new Map<Kind, Placed[]>()
    for (const o of items) {
      if (isWrap(o.kind)) continue
      if (!groups.has(o.kind)) groups.set(o.kind, [])
      groups.get(o.kind)!.push(o)
    }
    this.racks.forEach((rack) => {
      rack.items = []
    })
    groups.forEach((list, kind) => {
      let rack = this.racks.get(kind)
      if (!rack || rack.capacity < list.length) {
        if (rack)
          rack.meshes.forEach((m) => {
            m.removeFromParent()
            m.dispose()
          })
        const capacity = 2 ** Math.ceil(Math.log2(Math.max(list.length, 4)))
        const meshes = this.shop.parts(kind, this.compact).map(({ geometry, finish }) => {
          const m = new InstancedMesh(geometry, this.shop.materials[finish], capacity)
          m.name = 'Ornaments · ' + kind
          m.instanceMatrix.setUsage(DynamicDrawUsage)
          m.boundingSphere = new Sphere(V(0, 5, 0), 6.1)
          this.root.add(m)
          return m
        })
        rack = { meshes, capacity, items: [] }
        this.racks.set(kind, rack)
      }
      rack.items = list
    })
  }
  lod(quality: number, distance: number) {
    const threshold = quality === 0 ? 8 : quality === 1 ? 14 : quality === 2 ? 36 : 55
    const compact = distance > threshold + (this.compact ? -1 : 1)
    if (compact === this.compact) return
    this.compact = compact
    this.racks.forEach((rack, kind) => {
      const pieces = this.shop.parts(kind, compact)
      rack.meshes.forEach((mesh, i) => {
        mesh.geometry = pieces[i].geometry
      })
    })
  }
  bounce(id: number, time: number) {
    this.newID = id
    this.born = time
  }
  update(time: number, eye: Vector3, selected: Placed | undefined, hidden: number | null) {
    let thread = 0
    this.socket.visible = false
    this.racks.forEach((rack) => {
      const count = rack.items.length
      let n = 0
      for (let j = 0; j < count; j++) {
        const o = rack.items[j]
        if (o.id === hidden) continue
        const age = time - this.born
        const size =
          o.id === this.newID && age >= 0 && age < 1 ? 1 - 0.62 * Math.exp(-6.41 * age) * Math.cos(12.76 * age) : 1
        const matrix = pose(o, this.sites, time, size)
        for (const m of rack.meshes) m.setMatrixAt(n, matrix)
        if (!isCrown(o.kind)) {
          const node = this.sites[o.site]
          pin.set(0, clasp[o.kind] ?? 0.18, 0).applyMatrix4(matrix)
          const length = node.r - 0.046
          branch.set(Math.sin(node.a) * length, Math.max(node.y + 0.04, pin.y + 0.035), Math.cos(node.a) * length)
          bend.lerpVectors(pin, branch, 0.32)
          bend.y += 0.031 * o.scale
          span(this.wire, thread++, pin, bend)
          span(this.wire, thread++, bend, branch)
        } else this.socket.visible = true
        n++
      }
      for (const m of rack.meshes) {
        m.visible = n > 0
        m.count = n
        if (n) m.instanceMatrix.needsUpdate = true
      }
    })
    this.wire.count = thread
    this.wire.visible = thread > 0
    this.wire.instanceMatrix.needsUpdate = true
    this.ring.visible = !!selected && selected.id !== hidden
    if (this.ring.visible && selected) {
      locate(selected, this.sites, this.ring.position)
      this.ring.lookAt(eye)
      this.ring.scale.setScalar(
        (sizes[selected.kind].radius + 0.062) * selected.scale * (1.08 + 0.03 * Math.sin(time * 4.1)),
      )
    }
  }
  pick(ray: Raycaster, cutoff: number) {
    let nearest: Placed | null = null
    let best = cutoff
    // Broad phase encloses even narrow, perforated ornaments. Compare actual
    // camera depths to prevent selecting decorations behind the canopy.
    for (const rack of this.racks.values()) {
      for (const o of rack.items) {
        locate(o, this.sites, p)
        const r = sizes[o.kind].radius * o.scale + 0.037
        const d2 = ray.ray.distanceSqToPoint(p)
        if (d2 > r * r) continue
        const depth = ray.ray.origin.distanceTo(p) - Math.sqrt(r * r - d2)
        if (depth < best && depth > 0) {
          nearest = o
          best = depth
        }
      }
    }
    return { item: nearest, depth: best }
  }
  dispose() {
    this.racks.forEach((r) => r.meshes.forEach((m) => m.dispose()))
    this.wire.dispose()
    this.cord.dispose()
    this.socket.geometry.dispose()
    this.ring.material.dispose()
    this.ring.geometry.dispose()
  }
}
