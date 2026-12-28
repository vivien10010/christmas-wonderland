import { MathUtils, PerspectiveCamera, Spherical, Vector2, Vector3 } from 'three'
import type { Shot } from './scene'
import type { CameraClearance } from './clearance'
import { terrain } from '../world/terrain'
import type { Rides } from '../rides'
import { mix, sat, smooth, TAU } from './math'

export type Ride = 'wheel' | 'train' | 'chase'
export type Preset = 'home' | 'tree' | 'aerial' | 'market' | 'lake' | 'station' | 'square' | 'orbit'
export type CameraMode = Preset | Ride | 'free' | 'show'
interface Transfer {
  from: Shot
  elapsed: number
  duration: number
  lift: number
  clearance: number
  passage?: ReturnType<Rides['gateway']>
  departing?: boolean
  heading?: number
}
type ReturnView = {
  mode: Preset | 'free'
  orbit: Spherical
  centre: Vector3
  fov: number
  focus: boolean
  aspect: number
}
const v = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
function shot(x: number, y: number, z: number, ax: number, ay: number, az: number, fov = 36): Shot {
  return { eye: v(x, y, z), target: v(ax, ay, az), fov }
}
function between(a: Shot, b: Shot, t: number, lift: number, path: Transfer, fly: number): Shot {
  const eye = a.eye.clone().lerp(b.eye, t)
  eye.y += lift
  const target = a.target.clone().lerp(b.target, t)
  // A straight interpolation of look-at points reverses the view whenever
  // the camera travels directly above its target. Carry the azimuth across
  // the vertical instead, unwrapping the train's changing heading each frame.
  const from = Math.atan2(a.target.x - a.eye.x, a.target.z - a.eye.z)
  const to = Math.atan2(b.target.x - b.eye.x, b.target.z - b.eye.z)
  const heading = (path.heading = to + TAU * Math.round(((path.heading ?? from) - to) / TAU))
  const start = Math.hypot(a.target.x - a.eye.x, a.target.z - a.eye.z)
  const end = Math.hypot(b.target.x - b.eye.x, b.target.z - b.eye.z)
  const blend = smooth(0, 1, fly)
  const bias = MathUtils.clamp((end - start) / Math.max(1, end + start), -0.71, 0.71)
  const yaw = mix(from, heading, blend + bias * blend * (1 - blend))
  const forward = Math.hypot(target.x - eye.x, target.z - eye.z)
  const reach = Math.hypot(forward, 1.52 * blend * (1 - blend) * mix(start, end, blend))
  target.x = eye.x + Math.sin(yaw) * reach
  target.z = eye.z + Math.cos(yaw) * reach
  return { eye, target, fov: mix(a.fov ?? 36, b.fov ?? 36, t) }
}
/** The clock, chalet roofs and wheel require a higher arc than the open
 * stretch in front of the tree. Distances are measured on the ground plane. */
function clearanceLift(a: Vector3, b: Vector3, lower: number) {
  const dx = b.x - a.x,
    dz = b.z - a.z,
    len = dx * dx + dz * dz
  if (len < 32) return lower
  let lift = lower
  for (const [x, z, rx, rz, roof] of [
    [0, 0, 3.4, 3.4, 11.7],
    [-9, -4, 2, 2, 10.1],
    [-8.5, -1.6, 7.1, 5.6, 7.4],
    [8.9, -5.65, 5.6, 2.9, 10.7],
    [12.45, -0.3, 2.88, 2.71, 6.75],
    [-1, -7.3, 6.1, 3.1, 6.55],
    [-17.9, -5.1, 3, 4.5, 5.2],
    [3.7, -4.28, 1.3, 1.3, 4.6],
  ]) {
    const u = sat(((x - a.x) * dx + (z - a.z) * dz) / len)
    const spacing = Math.hypot((x - a.x - dx * u) / rx, (z - a.z - dz * u) / rz)
    const rise = Math.max(0, roof - mix(a.y, b.y, u))
    lift = Math.max(lift, rise * (1 - smooth(0.78, 1.32, spacing)))
  }
  return lift
}
function lens(base: number, aspect: number, limit: number) {
  // Retain horizontal coverage on phones in portrait, while leaving the tree large enough to edit.
  return Math.min(
    limit,
    MathUtils.radToDeg(
      2 * Math.atan(Math.tan(MathUtils.degToRad(0.5 * base)) * Math.max(1, 1.388 / aspect) ** 0.74),
    ),
  )
}
export function isRide(mode: CameraMode): mode is Ride {
  return mode === 'train' || mode === 'chase' || mode === 'wheel'
}
function location(mode: Preset, aspect: number) {
  const compact = aspect < 0.91
  const q = (f: number, max = 78) => lens(f, aspect, max)
  switch (mode) {
    case 'home':
      return compact ? shot(-2, 6.45, 26.6, 0, 3.94, 0, q(35, 53)) : shot(-1.65, 6.26, 29.55, 0, 4.02, 0, q(36.6))
    case 'tree':
      return compact || aspect <= 1
        ? shot(0, 5.8, 17.3, 0, 4.78, 0, innerHeight < 720 ? 61 : 56)
        : shot(1.8, 5.8, 18.6, 0, 5.05, 0, 39.6)
    case 'aerial':
      return shot(13, 18.7, 28, 0, 2.2, -0.35, q(42))
    case 'market':
      return shot(-2.27, 3.83, 11.6, -7.68, 3.35, 1.55, q(48))
    case 'lake':
      return shot(2.97, 3.14, 10.75, 8.33, 2.55, -0.4, q(52))
    case 'station':
      return shot(-16.53, 3.34, 1.63, -17.55, 1.71, -6.04, q(53))
    case 'square':
      return shot(-0.72, 2.55, 12.13, 0, 4.41, 0, q(61.6, 75))
    case 'orbit':
      return shot(-11, 10.65, 24, 0, 3.96, 0, q(37))
  }
}

function ceremony(t: number, aspect: number): Shot {
  const p = aspect < 0.9
  // A slow reverse dolly as the first lanterns relight. Keep the train out of the close-up.
  const approach = smooth(1.7, 8.65, t)
  const circle = smooth(6.8, 14.25, t)
  const pull = smooth(11.25, 24.7, t)
  const pane = smooth(16.45, 22.7, t)
  const x = mix(-3.9, 3.05, circle) - 2.96 * pull
  const y = 3.45 + 2.35 * approach + 1.78 * pull
  const z = 15.55 + 3.45 * approach + 12.82 * pull
  const fov = (p ? 54 : 43.2) - 5.5 * approach + 2.62 * pull
  // Settle inside the track for the first lamps. Rise with the illumination
  // front and reveal the complete crown just before the star blooms.
  const climb = smooth(3.88, 6.72, t)
  const reveal = smooth(4.08, 7.72, t)
  const first = Math.min(p ? 63 : lens(38.5, aspect, 54), MathUtils.radToDeg(2 * Math.atan(0.427 / aspect)))
  return shot(
    mix(-0.564, x, reveal),
    mix(2.23 + 2.15 * climb, y, reveal),
    mix(5.96, z, reveal),
    mix(-0.21, 0, reveal),
    mix(1.71 + 4.22 * climb, 4.35 + 0.82 * approach - 1.3 * pull + pane * 2.35, reveal),
    2.17 * (1 - reveal),
    mix(first, p ? fov + 6 : lens(fov, aspect, 62), reveal),
  )
}

/** A damped orbit and a set of camera tracks. The simulation never depends on the frame rate. */
export class Director {
  readonly camera = new PerspectiveCamera(37, innerWidth / innerHeight, 0.065, 238)
  private actual: Shot
  private desired = new Spherical()
  private orbit = new Spherical()
  private centre = new Vector3()
  private aim = new Vector3()
  private transition: Transfer | null = null
  private offset = new Vector2()
  private look = new Vector2()
  private baseFov = 37
  private previous: ReturnView | null = null
  private viewOffset = 0
  private editPanel = 0
  private editBottom = 0
  private verticalShift = 0
  private tourAngle = 0
  private focused = false
  private clearance = 0
  mode: CameraMode = 'home'
  focus = 29
  constructor(
    private rides: Rides,
    private skyline: CameraClearance,
  ) {
    this.actual = location('home', this.camera.aspect)
    this.resetOrbit(this.actual)
    this.apply(this.actual)
  }
  get travelling() {
    return !!this.transition
  }
  get riding() {
    return isRide(this.mode)
  }
  get target() {
    return this.actual.target
  }
  private resetOrbit(s: Shot) {
    this.desired.setFromVector3(s.eye.clone().sub(s.target))
    this.orbit.copy(this.desired)
    this.aim.copy(s.target)
    this.centre.copy(s.target)
    this.baseFov = s.fov ?? 37
  }
  private animate(duration: number, lift: number, ride?: Ride, departing = false) {
    const passage = ride && this.rides.gateway(ride, departing ? 0 : duration)
    this.transition = {
      from: this.actual,
      elapsed: 0,
      duration,
      lift,
      clearance: this.clearance,
      passage,
      departing,
    }
    this.look.set(0, 0)
    this.offset.set(0, 0)
  }
  preset(mode: Preset, immediate = false) {
    this.mode = mode
    this.focused = mode === 'tree'
    const s = location(mode, this.camera.aspect)
    const distance = this.actual.eye.distanceTo(s.eye)
    this.resetOrbit(s)
    this.tourAngle = this.orbit.theta
    if (immediate) {
      this.transition = null
      this.clearance = +this.focused
      this.apply(s)
    } else {
      const arc = clearanceLift(this.actual.eye, s.eye, Math.min(3, distance * 0.132))
      this.animate(Math.min(2.7, 1.01 + distance * 0.026 + arc * 0.05), arc)
    }
  }
  ride(mode: Ride) {
    if (!isRide(this.mode) && this.mode !== 'show') {
      // Store the orbit before the editor's lens compensation and automatic
      // roof clearance. Reapplying those effects to a rendered shot zooms twice.
      this.previous = {
        mode: this.mode,
        orbit: this.orbit.clone(),
        centre: this.centre.clone(),
        fov: this.baseFov,
        focus: this.focused,
        aspect: this.camera.aspect,
      }
    }
    this.focused = false
    this.mode = mode
    if (mode === 'wheel') {
      this.rides.board()
      this.rides.wheelRunning = true
    } else this.rides.trainRunning = true
    const eye = this.rides.shot(mode).eye
    const length = this.actual.eye.distanceTo(eye)
    const overpass = mode !== 'wheel' && eye.z < 0.8
    const arc = clearanceLift(this.actual.eye, eye, overpass ? 11.82 : mode === 'wheel' ? 7.3 : length > 12 ? 6 : 3)
    this.animate(Math.min(3.35, 1.56 + length * 0.031 + arc * 0.062), arc, mode)
  }
  leave() {
    if (!isRide(this.mode)) return
    const ride = this.mode
    const old = this.previous
    this.previous = null
    if (!old) {
      this.preset('home')
      return
    }
    if (old.mode !== 'free' && old.mode !== 'orbit' && Math.abs(old.aspect - this.camera.aspect) > 0.01) {
      this.preset(old.mode)
      return
    }
    this.orbit.copy(old.orbit)
    this.desired.copy(old.orbit)
    this.centre.copy(old.centre)
    this.aim.copy(old.centre)
    this.tourAngle = this.orbit.theta
    this.mode = old.mode
    this.baseFov = old.fov
    this.focused = old.focus
    const end = v().setFromSpherical(old.orbit).add(old.centre)
    const distance = this.actual.eye.distanceTo(end)
    const overpass = ride !== 'wheel' && this.actual.eye.z < 0.8
    const lift = clearanceLift(this.actual.eye, end, overpass ? 11.82 : Math.min(6.3, distance * 0.27))
    this.animate(Math.min(2.85, 1.74 + 0.018 * distance + 0.054 * lift), lift, ride, true)
  }
  startShow() {
    this.focused = false
    this.mode = 'show'
    this.editPanel = this.editBottom = 0
    const start = ceremony(3.35, this.camera.aspect)
    const arch = clearanceLift(this.actual.eye, start.eye, this.actual.eye.z < 2 ? 8 : 1.85)
    this.animate(3.35, arch)
  }
  setPanel(width: number, bottom = 0) {
    this.editPanel = width
    this.editBottom = bottom
  }
  resize(w: number, h: number) {
    const a = w / h
    this.camera.aspect = a
    if (!isRide(this.mode) && this.mode !== 'show' && this.mode !== 'free' && this.mode !== 'orbit') {
      this.preset(this.mode, true)
    }
    this.camera.updateProjectionMatrix()
  }
  private interrupt() {
    if (this.mode === 'show' || this.riding) return
    if (this.mode !== 'free' || this.transition) this.skyline.reset(this.actual.eye.y - 0.6)
    if (this.transition || this.mode === 'orbit') this.resetOrbit(this.actual)
    this.transition = null
    this.mode = 'free'
  }
  drag(dx: number, dy: number, pan = false) {
    if (this.mode === 'show') return
    const unit = 1 / Math.max(280, Math.min(innerHeight, innerWidth))
    if (this.riding) {
      this.offset.x = MathUtils.clamp(this.offset.x - dx * unit * 2.1, -1.44, 1.44)
      this.offset.y = MathUtils.clamp(this.offset.y + dy * unit * 2.1, -0.74, 0.74)
      return
    }
    this.interrupt()
    if (pan) {
      const range = (this.desired.radius * 2 * Math.tan(MathUtils.degToRad(this.camera.fov * 0.5))) / innerHeight
      this.aim.addScaledVector(v(1, 0, 0).applyQuaternion(this.camera.quaternion), -dx * range)
      this.aim.addScaledVector(v(0, 1, 0).applyQuaternion(this.camera.quaternion), dy * range)
      this.aim.clamp(v(-16, 0.24, -12), v(16, 11, 12))
    } else {
      this.desired.theta -= dx * unit * 3.55
      this.desired.phi = MathUtils.clamp(this.desired.phi - dy * unit * 2.66, 0.16, 1.96)
    }
  }
  zoom(ratio: number) {
    if (this.mode === 'show' || this.riding) return
    this.interrupt()
    this.desired.radius = MathUtils.clamp(this.desired.radius * ratio, 3.8, 51)
  }
  private apply(s: Shot) {
    const cam = this.camera
    this.actual = s
    cam.position.copy(s.eye)
    cam.lookAt(s.target)
    cam.fov = s.fov ?? 37
    // Project both ends of the canopy onto the viewing axis to bound the near plane
    // and keep a clear line of sight to the tree from the opposite side of the square.
    const eye = s.eye,
      axis = cam.getWorldDirection(v())
    const projected = -eye.dot(axis)
    const lateral = Math.hypot(axis.x, axis.z)
    const low = axis.y * 0.75 - lateral * 3.95
    const high = axis.y * 10.42 - lateral * 0.93
    const front = 1 - eye.z / Math.max(0.1, Math.hypot(eye.x, eye.z))
    const irising = this.clearance * smooth(0.015, 0.19, front)
    cam.near = Math.max(0.065, (projected + Math.min(low, high) - 0.4) * irising)
    const aspect = cam.aspect
    if (this.viewOffset > 0.5 || this.verticalShift > 0.5) {
      const height = 1000,
        width = height * aspect
      cam.setViewOffset(
        width,
        height,
        ((-this.viewOffset * height) / innerHeight) * 0.5,
        ((this.verticalShift * height) / innerHeight) * 0.5,
        width,
        height,
      )
    } else if (cam.view?.enabled) cam.clearViewOffset()
    cam.updateProjectionMatrix()
    cam.updateMatrixWorld()
    const dist = cam.position.distanceTo(s.target)
    this.focus = this.mode === 'train' ? 4.6 : Math.max(1, dist - (dist > 9 ? 1.83 : 0.15))
  }
  update(dt: number, showTime: number) {
    const decay = 1 - Math.exp(-dt * 12.4)
    this.viewOffset = mix(this.viewOffset, this.editPanel, 1 - Math.exp(-dt * 5))
    this.verticalShift = mix(this.verticalShift, this.editBottom, 1 - Math.exp(-dt * 5))
    let dest: Shot
    if (this.mode === 'show') {
      dest = ceremony(showTime, this.camera.aspect)
    } else if (isRide(this.mode)) {
      dest = this.rides.shot(this.mode)
      this.look.lerp(this.offset, decay)
      const to = dest.target.sub(dest.eye)
      const r = new Spherical().setFromVector3(to)
      r.theta += this.look.x
      r.phi = MathUtils.clamp(r.phi - this.look.y, 0.25, Math.PI - 0.24)
      to.setFromSpherical(r).add(dest.eye)
    } else {
      if (this.mode === 'orbit') {
        this.tourAngle += dt * 0.068
        this.desired.theta = this.tourAngle
        this.desired.phi = 1.247 + 0.083 * Math.sin(this.tourAngle * 1.86 + 0.13)
      }
      const o = this.orbit,
        d = this.desired
      o.theta = mix(o.theta, d.theta, decay)
      o.phi = mix(o.phi, d.phi, decay)
      o.radius = mix(o.radius, d.radius, decay)
      this.centre.lerp(this.aim, decay)
      const eye = v().setFromSpherical(o).add(this.centre)
      eye.y = Math.max(0.59 + terrain(eye.x, eye.z), eye.y)
      const rear = 1 - Math.cos(o.theta)
      const target = this.centre.clone()
      let fov = this.baseFov
      if (this.focused) {
        // A modest dolly with a compensating change in focal length keeps
        // the tree a constant size as the camera passes between the cabins.
        const factor = 1 - 0.365 * smooth(0.085, 0.935, rear) * smooth(6, 17, o.radius)
        eye.x = target.x + (eye.x - target.x) * factor
        eye.z = target.z + (eye.z - target.z) * factor
        eye.y += 0.78 * (1 - factor)
        fov = MathUtils.radToDeg(2 * Math.atan(Math.tan(MathUtils.degToRad(fov * 0.5)) / factor))
      } else if (this.mode === 'free' || this.mode === 'orbit') {
        // Rise gently above the perimeter forest on the arc behind the houses.
        const reach = Math.hypot(eye.x, eye.z)
        const amount = smooth(11.7, 21, reach) * (1 - smooth(5, 13, Math.hypot(target.x, target.z)))
        const level =
          smooth(0.017, 0.465, rear) * (13.65 + 2.75 * smooth(0.74, 1.66, rear) + Math.max(0, reach - 28) * 0.215)
        this.skyline.lift(eye, target, dt, level * amount, !!this.transition)
      }
      dest = { eye, target, fov }
    }
    this.clearance = +this.focused
    if (this.transition) {
      const a = this.transition
      a.elapsed = this.mode === 'show' ? showTime : a.elapsed + dt
      const t = sat(a.elapsed / a.duration)
      let from = a.from,
        fly = t
      if (a.passage) {
        const section = this.mode === 'wheel' || a.departing ? 0.16 : 0.275
        if (a.departing) {
          from = a.passage(from, smooth(0, section, t))
          fly = sat((t - section) / (1 - section))
        } else {
          dest = a.passage(dest, 1 - smooth(1 - section, 1, t))
          fly = sat(t / (1 - section))
        }
      }
      // Rise before crossing a roof. Finish horizontal travel before landing.
      const over = a.lift >= 3.15
      const u = over ? sat((fly - 0.089) / 0.822) : fly
      const eased = u * u * u * (10 + u * (-15 + 6 * u))
      const lift = over ? smooth(0, 0.39, fly) * smooth(0, 0.39, 1 - fly) : Math.sin(eased * Math.PI)
      this.clearance = mix(a.clearance, this.clearance, eased)
      dest = between(from, dest, eased, a.lift * lift, a, fly)
      if (t === 1) this.transition = null
    }
    this.apply(dest)
  }
}
