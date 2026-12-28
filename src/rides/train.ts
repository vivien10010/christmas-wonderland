import {
  Box3,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshPhysicalMaterial,
  Quaternion,
  Ray,
  Raycaster,
  Vector3,
} from 'three'
import { pool } from '../core/accents'
import type { Frame, Shot } from '../core/scene'
import {
  Casting,
  type Coating,
  Detail,
  finishMaterial,
  forward,
  mold,
  out,
  paint as c,
  sides,
  smooth,
  v,
} from './atelier'
import { Marquee, Steam } from './fx'
import { BRIDGE, GAUGE, Railway, STATION, TUNNEL } from './railway'
import { body, CONSIST, HEADLAMP, MAIN_R, SMALL_R, STACK, WHISTLE } from './rolling-stock'

const CRUISE = 1.35,
  THROW = 0.135,
  ZPIN = 0.504
const local = v(),
  tmp = v(),
  world = new Matrix4(),
  spin = new Matrix4(),
  q = new Quaternion(),
  scale = v()
const carriageBounds = CONSIST.map(
  (car) => new Box3(v(-car.half - 0.06, 0, -0.58), v(car.half + 0.12, car.roof, 0.58)),
)

function wheels(radius: number) {
  const m = new Casting(),
    big = radius === MAIN_R
  m.disc(c.iron, v(), out, 0.049, GAUGE + 0.039, 9)
  for (const s of sides) {
    const z = s * GAUGE * 0.5
    const edge = z + s * 0.054
    m.disc(c.iron, v(0, 0, z), out, radius, 0.096, 22)
    m.disc(c.steel, v(0, 0, z - 0.046 * s), out, radius + 0.019, 0.021, 22)
    m.disc(c.soot, v(0, 0, edge), out, radius * 0.86, 0.028, 19)
    m.hoop(c.steel, v(0, 0, edge), out, radius * 0.93, 0.016, 22, 5)
    m.hoop(big ? c.scarlet : c.brass, v(0, 0, edge + 0.014 * s), out, radius * 0.79, 0.017, 18, 5)
    const spokes = big ? 6 : 5
    for (let k = 0; k < spokes; k++)
      m.box(big ? c.berry : c.iron, 0, 0, edge + 0.025 * s, radius * 1.58, 0.026, 0.02, (Math.PI * k) / spokes)
    m.disc(c.brass, v(0, 0, edge + 0.026 * s), out, radius * 0.267, 0.048, 10)
    m.disc(c.black, v(0, 0, edge + 0.056 * s), out, radius * 0.108, 0.018, 8)
    if (big) {
      // The two sides of a locomotive are quartered to avoid a dead centre.
      const x = s > 0 ? THROW : 0,
        y = s < 0 ? THROW : 0
      m.disc(c.scarlet, v(-x, -y, edge + 0.018 * s), out, 0.075, 0.047, 10)
      m.disc(c.gold, v(x, y, edge + 0.051 * s), out, 0.05, 0.084, 10)
      m.disc(c.steel, v(x, y, edge + 0.107 * s), out, 0.03, 0.054, 8)
    }
  }
  return m
}

function connect(batch: InstancedMesh, index: number, a: Vector3, b: Vector3) {
  const axis = tmp.subVectors(b, a)
  const length = axis.length()
  q.setFromUnitVectors(forward, axis.normalize())
  scale.set(length, 1, 1)
  batch.setMatrixAt(index, world.compose(a, q, scale))
}

interface Stock {
  pose: Matrix4
  group: Group
  center: Vector3
}

export class Train {
  private finish = finishMaterial('No. 25 • enamel, brass, windows')
  private bulbs = new Marquee()
  private mist: Steam
  private train: Stock[] = []
  private axle: InstancedMesh
  private bogie: InstancedMesh
  private levers: InstancedMesh
  private rods: InstancedMesh
  private couplings: InstancedMesh
  private pins = Array.from({ length: 6 }, () => v())
  private wheel = new Matrix4()
  private sweep = new Matrix4()
  private beam: ReturnType<typeof pool>
  private under: ReturnType<typeof pool>[] = []
  private previousShow = -1
  private s = -3.2
  velocity = CRUISE
  get position() {
    return this.train[0].center
  }
  get engineTransform() {
    return this.train[0].pose
  }

  constructor(
    parent: Group,
    private path: Railway,
    detail: Detail,
    private railFinish: Coating,
  ) {
    const stock = mold(parent, 'Nord Express • No. 25')
    this.mist = new Steam(stock)
    const windowGlass = new MeshPhysicalMaterial({
      color: 0x94bdd1,
      roughness: 0.19,
      metalness: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.13,
      envMapIntensity: 1.57,
      transparent: true,
      opacity: 0.133,
      depthWrite: false,
    })
    for (const car of CONSIST) {
      const group = mold(stock, car.name)
      group.matrixAutoUpdate = false
      const center = v()
      this.train.push({ pose: group.matrix, group, center })
      const { m, fine, glass } = body(car)
      if (car.name === 'engine' || car.name === 'saloon' || car.name === 'observation') {
        const panes = new Mesh(glass.finish(), windowGlass)
        panes.name = 'Reflective carriage glazing'
        group.add(panes)
      }
      m.mesh(group, this.finish, car.name + ' • coachwork')
      detail.track(fine.mesh(group, this.finish, car.name + ' • fittings'), center, 28)
      if (car.name === 'engine' || car.name === 'saloon' || car.name === 'observation') {
        this.under.push(pool(group, 0, 0, car.half * 2.62, 4.15, 0xff862c, 0.215, true, -0.105))
      }
    }
    this.bulbs.bulb(HEADLAMP.clone().addScaledVector(forward, 0.016), 0.104, 0.1, 0, 0.62, 0xffdb91)
    this.bulbs.attach(this.train[0].group, 'Headlamp • warm beam')
    this.beam = pool(stock, 0, 0, 4.13, 2.78, 0xffab4f, 0.49, true)
    this.beam.matrixAutoUpdate = false

    this.axle = wheels(MAIN_R).instances(stock, this.finish, 'Driving wheels', 3)
    this.bogie = wheels(SMALL_R).instances(stock, this.finish, 'Bogie wheelsets', 9)
    const coupling = new Casting()
    coupling.box(c.iron, 0.5, 0, 0, 1, 0.063, 0.082)
    this.couplings = coupling.instances(stock, this.finish, 'Couplings', 4)
    const linkage = new Casting()
    linkage.box(c.steel, 0.5, 0, 0, 1, 0.051, 0.031)
    linkage.box(c.brass, 0.5, 0, 0, 0.826, 0.023, 0.041)
    this.levers = linkage.instances(stock, this.finish, 'Coupled crank pins', 4)
    const rod = new Casting()
    rod.box(c.steel, 0.5, 0, 0, 1, 0.039, 0.032)
    rod.box(c.bright, 0.5, 0, 0, 0.77, 0.017, 0.036)
    this.rods = rod.instances(stock, this.finish, 'Crosshead pistons', 4)
    this.pose()
  }

  private pose() {
    let lead = 0,
      trailing = 0
    for (let i = 0; i < CONSIST.length; i++) {
      const car = CONSIST[i],
        coach = this.train[i]
      const d = this.s + car.center
      this.path.frame(d, car.bogies[car.bogies.length - 1], coach.pose)
      coach.group.matrixWorldNeedsUpdate = true
      coach.center.setFromMatrixPosition(coach.pose)
      this.railFinish.contact.value[i].set(
        coach.center.x,
        coach.center.z,
        coach.pose.elements[0],
        coach.pose.elements[2],
      )
      if (i) {
        const a = v(CONSIST[i].half - 0.009, 0.346, 0).applyMatrix4(coach.pose)
        const b = v(-CONSIST[i - 1].half + 0.009, 0.346, 0).applyMatrix4(this.train[i - 1].pose)
        connect(this.couplings, i - 1, a, b)
      }
      for (const x of car.bogies) {
        const driver = !i && x < 0.7
        const r = driver ? MAIN_R : SMALL_R
        this.path.frame(d + x, 0.025, this.wheel)
        spin.makeRotationZ(-this.s / r).setPosition(0, r, 0)
        this.wheel.multiply(spin)
        if (driver) {
          this.axle.setMatrixAt(lead, this.wheel)
          this.pins[lead].set(THROW, 0, ZPIN).applyMatrix4(this.wheel)
          this.pins[lead + 3].set(0, THROW, -ZPIN).applyMatrix4(this.wheel)
          lead++
        } else this.bogie.setMatrixAt(trailing++, this.wheel)
      }
    }
    for (let k = 0; k < 2; k++) {
      const i = k * 3,
        side = k ? -1 : 1
      connect(this.levers, k * 2, this.pins[i], this.pins[i + 1])
      connect(this.levers, k * 2 + 1, this.pins[i + 1], this.pins[i + 2])
      const crank = local.copy(this.pins[i + 1])
      const piston = tmp.copy(crank).applyMatrix4(world.copy(this.train[0].pose).invert())
      const crossheadX = piston.x + Math.sqrt(0.803 ** 2 - (piston.y - 0.294) ** 2)
      const crosshead = v(crossheadX, 0.294, 0.557 * side).applyMatrix4(this.train[0].pose)
      const cylinder = v(0.874, 0.294, 0.557 * side).applyMatrix4(this.train[0].pose)
      crank.z += 0.042 * side * this.train[0].pose.elements[10]
      crank.x += 0.042 * side * this.train[0].pose.elements[8]
      connect(this.rods, k * 2, crank, crosshead)
      connect(this.rods, k * 2 + 1, crosshead, cylinder)
    }
    for (const model of [this.axle, this.bogie, this.levers, this.rods, this.couplings])
      model.instanceMatrix.needsUpdate = true
    this.path.frame(this.s + 2.69, 0.55, this.beam.matrix)
    this.beam.matrix.multiply(this.sweep.makeTranslation(0, -0.04, 0))
    this.beam.matrixWorldNeedsUpdate = true
  }

  whistle() {
    this.mist.whistle()
  }

  update(f: Frame, running: boolean, speed: number) {
    const now = f.showTime
    const stageAt = 4.15
    if (now >= stageAt) {
      // During the close-up, stage the locomotive just off screen. An analytic
      // acceleration curve keeps the whistle cue aligned even on slow devices.
      if (this.previousShow < stageAt) this.mist.clear()
      const elapsed = Math.max(0, now - 12.65),
        tau = 1.24
      const ease = Math.exp(-elapsed / tau)
      this.s = -13.03 + 1.42 * (elapsed - tau * (1 - ease))
      this.velocity = 1.42 * (1 - ease)
    } else {
      // Even on an early exit, resume here. Restoring the pre-show pose
      // during the pull-back could move a visible carriage across the town.
      const target = (running ? speed : 0) * CRUISE
      const prev = this.velocity
      this.velocity += (target - this.velocity) * (1 - Math.exp(-f.dt * (target > prev ? 1.14 : 1.66)))
      if (this.velocity < 0.003) this.velocity = 0
      this.s += (f.dt * (this.velocity + prev)) / 2
    }
    this.previousShow = now
    this.pose()
    const glow = now >= 0 ? Math.max(f.townLight, smooth(11.55, 12.8, now)) : f.townLight
    this.railFinish.gain.value = this.finish.gain.value = glow * f.brilliance
    this.bulbs.update(f, 'steady', glow)
    this.beam.material.opacity = 0.157 * glow * f.brilliance
    for (const under of this.under) under.material.opacity = 0.086 * glow * f.brilliance
    const tunnel = 1 - smooth(2.48, 3.45, Math.abs(this.path.distance(this.s + 0.73, TUNNEL)))
    this.mist.update(
      f,
      STACK.clone().applyMatrix4(this.train[0].pose),
      WHISTLE.clone().applyMatrix4(this.train[0].pose),
      this.velocity,
      tunnel,
    )
  }

  /** A train under the stone vault is only reachable through a portal.
   * Predict the eye position at boarding, including the motor's acceleration.
   * On exit the starting shot is stationary while the train carries on. */
  gateway(mode: 'train' | 'chase', seconds: number, multiplier: number) {
    const destSpeed = CRUISE * multiplier
    const k = destSpeed > this.velocity ? 1.14 : 1.66
    const delta = destSpeed * seconds + ((this.velocity - destSpeed) * (1 - Math.exp(-k * seconds))) / k
    const here = this.s
    const offset = (s: number) =>
      mode === 'train'
        ? 0.291
        : 4.47 - 1.17 * (1 - smooth(4.38, 10.65, Math.abs(this.path.distance(s, TUNNEL) + 2.03)))
    const end = here + delta
    const ahead = this.path.distance(end + offset(end), TUNNEL)
    if (ahead < -2.82 || ahead > 3.05 + delta * 0.35) return
    return (view: Shot, amount: number) => {
      const position = seconds > 0 ? this.s : here
      const origin = position + offset(position)
      const travel = (3.14 - this.path.distance(origin, TUNNEL)) * amount
      const shift = this.path.point(origin + travel).sub(this.path.point(origin))
      return { eye: view.eye.clone().add(shift), target: view.target.clone().add(shift), fov: view.fov }
    }
  }

  shot(mode: 'train' | 'chase'): Shot {
    if (mode === 'train') {
      const eye = v(0.291, 2.041, -0.484).applyMatrix4(this.train[0].pose)
      const target = this.path.at(this.s + 4.67, 1.099, -0.11)
      return { eye, target, fov: 65 }
    }
    const offset = this.path.distance(this.s, TUNNEL)
    const portal = 1 - smooth(4.38, 10.65, Math.abs(offset + 2.03))
    // A tracking dolly crosses from the open square to the inner side of the
    // track opposite the firs, then tucks into the centreline for the tunnel.
    const cameraS = this.s + 4.47 - portal * 1.17
    const near = (s: number, a: number, b: number) => 1 - smooth(a, b, Math.abs(this.path.distance(cameraS, s)))
    const front = near(0, 3.72, 9.76)
    const grove = near(this.path.length * 0.5, 7.85, 13.67)
    const bridge = near(BRIDGE, 1.29, 4.63)
    const station = near(STATION, 3.68, 8.33)
    const z = (1 - portal) * (0.131 + 3.23 * front - 2.2 * grove + 1.265 * bridge)
    const rise = smooth(2.69, 7.1, this.path.distance(cameraS, TUNNEL))
    const y = 3.16 - 1.76 * portal + station * 1.1 + grove * 1.28 * rise + bridge * 0.58
    const eye = this.path.at(cameraS, y, z)
    const target = this.path.at(this.s - 1.186 + 0.72 * portal, 0.843 + 0.175 * portal)
    return { eye, target, fov: 52 + portal * 7 }
  }

  pick(r: Raycaster) {
    const ray = new Ray(),
      inverse = new Matrix4(),
      hit = v()
    let distance = Infinity
    for (let i = 0; i < this.train.length; i++) {
      const item = this.train[i]
      ray.copy(r.ray).applyMatrix4(inverse.copy(item.pose).invert())
      if (!ray.intersectBox(carriageBounds[i], hit)) continue
      const d = hit.distanceTo(ray.origin)
      if (d < r.near || d > r.far) continue
      distance = Math.min(d, distance)
    }
    return isFinite(distance) ? distance : null
  }
}
