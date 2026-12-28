import { Group, InstancedMesh, Material, Mesh, Points, Texture, type BufferGeometry, type Vector3 } from 'three'
import type { Frame, Part } from '../core/scene'
import { clearSightline } from './sightline'
import { Craft } from './craft'
import { VillageFinish } from './finish'
import { VillageLife } from './life'
import { houses } from './houses'
import { market } from './market'
import { lake } from './lake'
import { street } from './street'
import { reindeer } from './reindeer'
import { yards } from './yards'

export class Village implements Part {
  readonly root = new Group()
  private readonly finish = new VillageFinish()
  private readonly life = new VillageLife()
  private readonly detail: BufferGeometry[] = []
  private reduced = false

  constructor(stationFlue?: Vector3) {
    this.root.name = 'Nordic village'
    const workshop = new Craft(this.finish)
    for (const m of Object.values(this.finish.materials)) clearSightline(m)
    workshop.footprint = 2.46
    houses(workshop, this.life)
    workshop.footprint = 1.61
    market(workshop, this.life)
    workshop.footprint = 0
    lake(workshop)
    street(workshop, this.root, this.life)
    reindeer(workshop, this.root, this.life)
    workshop.bake(this.root, 'Timber quarter and frozen pond')
    yards(workshop, this.root, this.life)
    workshop.bake(this.root, 'Courtyards and wintry hedges')
    if (stationFlue) this.life.plume(stationFlue, 'chimney')
    this.life.attach(this.root)
    this.root.traverse((node) => {
      if (node instanceof Mesh && node.geometry.userData.far) this.detail.push(node.geometry)
    })
  }
  update(f: Frame) {
    this.finish.update(f)
    this.life.update(f)
    // Distance to the inhabited area, with a switching band to prevent flicker.
    const d = Math.hypot(
      Math.max(0, Math.abs(f.eye.x) - 13),
      Math.max(0, f.eye.y - 6),
      Math.max(0, Math.abs(f.eye.z) - 7),
    )
    const reduce = d > [5, 13, 29, 54][f.quality] + (this.reduced ? -1 : 1)
    if (reduce !== this.reduced) {
      this.reduced = reduce
      for (const g of this.detail) {
        const [start, count] = reduce ? g.userData.far : g.userData.near
        g.setDrawRange(start, count)
      }
    }
  }
  interact(kind: 'deer' | 'snowman' | 'clock', time: number) {
    const last = this.life.touched
    if (time - last[kind] < 1.18) return false
    last[kind] = time
    return true
  }
  dispose() {
    const materials = new Set<Material>(),
      maps = new Set<Texture>()
    this.root.traverse((node) => {
      if (node instanceof Mesh || node instanceof Points) {
        node.geometry.dispose()
        if (node instanceof InstancedMesh) node.dispose()
        materials.add(node.material)
      }
    })
    for (const mat of materials) {
      for (const value of Object.values(mat)) if (value instanceof Texture) maps.add(value)
      mat.dispose()
    }
    for (const tex of maps) tex.dispose()
    this.life.animate.length = this.detail.length = 0
    this.root.clear()
  }
}
