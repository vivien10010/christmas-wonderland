import { Group, Raycaster } from 'three'
import type { Frame, Part, Shot } from '../core/scene'
import { Detail, finishMaterial } from './atelier'
import { Railway } from './railway'
import { station } from './station'
import { crossings } from './crossings'
import { Train } from './train'
import { Wheel } from './wheel'
import type { WheelMode } from './fx'
export type { WheelMode } from './fx'

export class Rides implements Part {
  readonly root = new Group()
  readonly supports = new Group()
  trainRunning = true
  wheelRunning = true
  trainSpeed = 1
  wheelSpeed = 1
  wheelMode: WheelMode = 'chase'
  private detail = new Detail()
  private track = new Railway()
  private coating = finishMaterial('Railway • metal and timber')
  private railFinish = finishMaterial('Rails • moving shadows', true)
  private wheel: Wheel
  private train: Train
  private station: ReturnType<typeof station>
  private crossings: ReturnType<typeof crossings>
  constructor() {
    this.root.name = 'North Pole railway & Étoile'
    this.wheel = new Wheel(this.root, this.detail)
    this.supports.name = 'North Pole • landscape'
    this.root.add(this.supports)
    this.track.build(this.supports, this.railFinish, this.detail)
    this.station = station(this.supports, this.track, this.coating, this.detail)
    this.crossings = crossings(this.supports, this.track, this.coating, this.detail)
    this.train = new Train(this.root, this.track, this.detail, this.railFinish)
  }
  plotClearance(plot: (x: number, y: number, z: number) => void) {
    this.wheel.plotClearance(plot)
    for (let s = 0; s < this.track.length; s += 0.2) {
      const p = this.track.point(s)
      plot(p.x, p.y + 1.86, p.z)
    }
  }
  get stationFlue() {
    return this.station.flue
  }
  get engineTransform() {
    return this.train.engineTransform
  }
  get trainPosition() {
    return this.train.position
  }
  get trainVelocity() {
    return this.train.velocity
  }
  get wheelPosition() {
    return this.wheel.center
  }
  board() {
    this.wheel.board()
  }
  whistle() {
    this.train.whistle()
  }
  gateway(mode: 'wheel' | 'train' | 'chase', seconds: number) {
    if (mode === 'wheel') {
      // Enter horizontally through the open corner window, below the eave.
      return (view: Shot, amount: number) => {
        const eye = view.eye.clone()
        eye.x -= 0.36 * amount
        eye.z += 0.29 * amount
        return { ...view, eye }
      }
    }
    return this.train.gateway(mode, seconds, this.trainSpeed)
  }
  shot(mode: 'wheel' | 'train' | 'chase'): Shot {
    return mode === 'wheel' ? this.wheel.shot() : this.train.shot(mode)
  }
  update(f: Frame) {
    this.coating.gain.value = f.townLight * f.brilliance
    this.station.tick(f.time)
    this.station.bulbs.update(f)
    this.station.glow.material.opacity = 0.387 * f.townLight * f.brilliance
    this.crossings.update(f)
    this.wheel.update(f, this.wheelRunning, this.wheelSpeed, this.wheelMode)
    this.train.update(f, this.trainRunning, this.trainSpeed)
    this.detail.update(f)
  }
  pick(raycaster: Raycaster): { kind: 'train' | 'wheel'; distance: number } | null {
    const engine = this.train.pick(raycaster),
      wheel = this.wheel.pick(raycaster)
    if (engine !== null && (wheel === null || engine < wheel)) return { kind: 'train', distance: engine }
    if (wheel !== null) return { kind: 'wheel', distance: wheel }
    return null
  }
}
