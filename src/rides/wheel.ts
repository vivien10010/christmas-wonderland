import { Box3, Group, InstancedMesh, Matrix4, Ray, Raycaster } from 'three'
import { pool } from '../core/accents'
import type { Frame, Shot } from '../core/scene'
import { Casting, coat, Detail, finishMaterial, lamp, mold, out, paint as c, sides, TAU, up, v } from './atelier'
import { Marquee, type WheelMode } from './fx'
import { star, traveller } from './trim'

const CABINS = 14,
  R = 4.25,
  H = 5.25,
  ARC = TAU / CABINS
const YAW = -0.27,
  SPEED = TAU / 83
// An overhung axle puts the glazed gondolas in front of the structural
// rings. The viewer can look out from the window without cutting away a spoke.
const OUTBOARD = 1.72
const stand = v(9.3 - 0.74 * Math.sin(YAW), 0, -5.7 - 0.74 * Math.cos(YAW))
const cabinBounds = new Box3(v(-0.46, -0.831, -0.46), v(0.46, 0.031, 0.46))
function softMax(a: number, b: number) {
  return 0.5 * (a + b + Math.hypot(a - b, 0.029))
}
function polar(radius: number, angle: number, z: number) {
  return v(Math.cos(angle) * radius, Math.sin(angle) * radius, z)
}

/** Eight folded brass petals, as on an old Viennese clock. */
function medallion(model: Casting, x: number, y: number, z: number, r: number, side: number) {
  const n = 8,
    heart = v(x, y, z + side * 0.32 * r)
  function tooth(i: number) {
    const a = (i * Math.PI) / n
    const d = r * (i % 2 === 0 ? 1 : 0.41)
    return v(x + d * Math.cos(a), y + d * Math.sin(a), z)
  }
  for (let i = 0; i < n * 2; i++) {
    model.face(i % 2 ? c.bright : c.brass, heart, tooth(i), tooth(i + side))
  }
}

function cabin(cream: boolean) {
  const m = new Casting()
  const panel = cream ? coat(0xffe6b4, 0.349, 0.21, 0.244) : coat(0xdf2b39, 0.336, 0.23, 0.267)
  const trim = cream ? c.berry : c.garnet
  const stripe = cream ? coat(0xcb1e2c, 0.361, 0.18, 0.271) : coat(0xffe6b5, 0.342, 0.21, 0.387)
  m.box(c.fir, 0, -0.79, 0, 0.69, 0.07, 0.73)
  m.box(panel, 0, -0.66, 0, 0.77, 0.25, 0.8)
  m.box(c.gold, 0, -0.771, 0, 0.786, 0.029, 0.815)
  m.box(trim, 0, -0.539, 0, 0.803, 0.073, 0.831)
  m.box(c.bright, 0, -0.5, 0, 0.81, 0.019, 0.84)
  m.box(coat(0x713825, 0.7, 0.08), 0, -0.485, 0, 0.74, 0.038, 0.758)
  for (const side of sides) {
    const z = side * 0.402
    m.box(trim, 0, -0.666, z, 0.57, 0.142, 0.016)
    m.box(stripe, 0, -0.666, z + side * 0.011, 0.535, 0.112, 0.017)
    m.disc(c.gold, v(0, -0.655, side * 0.431), out, 0.075, 0.017, 10)
    m.disc(lamp(0xffb54e, 2.05), v(0, -0.655, side * 0.443), out, 0.055, 0.014, 9)
    for (const x of [-0.208, 0.208]) star(m, v(x, -0.669, 0.428 * side), v(0, 0, side), 0.053)
    m.box(c.gold, 0.392 * side, -0.67, 0, 0.013, 0.045, 0.81)
    m.box(c.brass, side * 0.394, -0.322, 0, 0.027, 0.385, 0.031)
    m.box(c.bright, side * 0.388, -0.423, 0, 0.023, 0.016, 0.8)
    m.box(c.gold, 0, -0.424, side * 0.4, 0.79, 0.019, 0.022)
    for (const sign of sides) {
      // Suspension loops near the sides leave a panoramic opening facing the town.
      m.rod(c.gold, v(0.35 * sign, -0.508, 0.354 * side), v(0.34 * sign, -0.19, 0.255 * side), 0.018, 5)
      m.box(trim, 0.35 * sign, -0.648, side * 0.406, 0.042, 0.235, 0.021)
      m.disc(c.light, v(0.349 * sign, -0.538, 0.423 * side), out, 0.026, 0.026, 6)
    }
  }
  // Upholstery at the back of the carriage and a carved passenger in every
  // other seat, illuminated from above by the opal ceiling panel.
  m.box(c.garnet, 0, -0.423, -0.249, 0.602, 0.081, 0.247)
  m.box(lamp(0xffb658, 0.663), 0, -0.36, -0.359, 0.598, 0.183, 0.055)
  if (cream) traveller(m, v(0.096, -0.393, -0.215), 1, 3, 0.714)
  // A warm opal light in the canopy, brass lip and canvas ceiling.
  m.box(lamp(0xffbf65, 1.57), 0, -0.201, 0, 0.657, 0.035, 0.752)
  m.box(trim, 0, -0.154, 0, 0.883, 0.062, 0.892)
  m.beveled(c.gold, 0, -0.184, 0, 0.888, 0.024, 0.903, 0.01)
  m.box(c.scarlet, 0, -0.122, 0, 0.766, 0.076, 0.832)
  m.beveled(c.snow, 0, -0.085, 0, 0.922, 0.097, 0.94, 0.046)
  m.ellipse(c.snow, 0.037, -0.051, -0.019, 0.353, 0.06, 0.414, 10, 4)
  m.disc(c.iron, v(0, -0.02, 0), out, 0.054, 1.085, 8)
  for (const sign of sides) {
    m.box(trim, 0, -0.09, 0.47 * sign, 0.11, 0.166, 0.04)
    m.disc(c.brass, v(0, -0.026, 0.494 * sign), out, 0.07, 0.024, 9)
    for (const side of sides) {
      m.disc(c.light, v(0.35 * side, -0.16, 0.47 * sign), out, 0.042, 0.019, 8)
      m.disc(c.light, v(0.174 * side, -0.16, 0.47 * sign), out, 0.03, 0.019, 7)
    }
  }
  return m
}

class Suspension {
  public angle = 0
  public omega = 0
  public matrix = new Matrix4()
  constructor(readonly phase: number) {}
  update(theta: number, velocity: number, acc: number, dt: number, t: number) {
    const a = theta + this.phase,
      sin = Math.sin(a),
      cos = Math.cos(a)
    // A damped pendulum, driven by the lateral acceleration of the turning support.
    const ax = -R * (cos * velocity * velocity + sin * acc)
    const breeze = 0.117 * Math.sin(1.63 * t + this.phase * 5) + 0.046 * Math.sin(3.3 * t + this.phase)
    this.omega += ((-9.81 * Math.sin(this.angle) - ax + breeze) / 0.54 - this.omega * 1.42) * dt
    this.angle += this.omega * dt
    this.matrix.makeRotationZ(this.angle).setPosition(R * cos, R * sin, OUTBOARD)
  }
}

export class Wheel {
  readonly center = stand.clone().addScaledVector(up, H)
  private base: Group
  private frame: Group
  private moving: Group
  private facing = new Matrix4().makeRotationY(YAW).setPosition(this.center)
  private inverse = this.facing.clone().invert()
  private coating = finishMaterial('Etoile • wheel enamel and brass')
  private lights = new Marquee()
  private marquee = new Marquee()
  private cabins: InstancedMesh[] = []
  private suspensions: Suspension[] = []
  private rotation = 0.123
  private speed = SPEED
  private passenger = 0
  private entry = 0
  private entryCorrection = 0
  private glow: ReturnType<typeof pool>
  plotClearance(plot: (x: number, y: number, z: number) => void) {
    const p = v()
    for (let x = -R - 0.51; x <= R + 0.51; x += 0.2) {
      const y = Math.sqrt(Math.max(0, R ** 2 - Math.max(0, Math.abs(x) - 0.52) ** 2))
      for (let z = -0.78; z < OUTBOARD + 0.61; z += 0.31) {
        p.set(x, y + 0.12, z).applyMatrix4(this.facing)
        plot(p.x, p.y, p.z)
      }
    }
  }
  constructor(parent: Group, detail: Detail) {
    this.base = mold(parent, 'Étoile • Ferris wheel', stand)
    this.base.rotation.y = YAW
    this.frame = mold(this.base, 'Main axle', v(0, H))
    this.moving = mold(this.frame, 'Rotating rims and spokes')
    this.glow = pool(this.base, 0, 0.72, 8, 5, 0xffac48, 0.32, true)
    pool(this.base, 0, 0, 7.8, 3.9, 0x182942, 0.47)
    this.buildPlatform()
    this.buildRotor(detail)
    this.marquee.attach(this.frame, 'Stationary arc lights')
    this.lights.attach(this.moving, 'Four chase circuits')
    for (let i = 0; i < 2; i++) {
      this.cabins.push(
        cabin(i === 1).instances(this.frame, this.coating, 'Snow-topped cabin ' + (i + 1), CABINS / 2),
      )
    }
    for (let k = 0; k < CABINS; k++) this.suspensions.push(new Suspension(ARC * k))
    this.move(0, 0, 0)
    this.board()
  }

  private buildPlatform() {
    const m = new Casting()
    m.beveled(c.tin, 0, 0.028, 0.607, 6.6, 0.17, 3.814, 0.068)
    m.box(c.oak, 0, 0.106, 0.607, 6.395, 0.034, 3.634)
    m.beveled(c.snow, 0, 0.088, 2.456, 6.54, 0.099, 0.255, 0.047)
    m.beveled(c.snow, 0, 0.088, -1.242, 6.54, 0.099, 0.255, 0.047)
    for (const side of sides) {
      const z = side * 0.895
      for (const sign of sides) {
        const x = sign * 2.305
        m.beveled(coat(0x7a8393), x, 0.248, z, 0.66, 0.305, 0.63, 0.035)
        m.beveled(c.snow, x, 0.415, z, 0.674, 0.065, 0.64, 0.027)
        m.disc(c.berry, v(x, 0.486, z), up, 0.218, 0.155, 12, 0.178)
        m.disc(c.gold, v(x, 0.56, z), up, 0.188, 0.036, 12)
        const foot = v(x, 0.531, z),
          crown = v(0.012 * sign, H, z)
        m.rod(c.berry, foot, crown, 0.139, 11, 0.095)
        m.rod(
          c.ivory,
          foot.clone().addScaledVector(out, side * 0.103),
          crown.clone().addScaledVector(out, side * 0.093),
          0.061,
          9,
          0.05,
        )
        for (let i = 1; i < 8; i++) {
          const p = foot.clone().lerp(crown, i / 8)
          const slope = crown.clone().sub(foot).normalize()
          m.disc(c.gold, p, slope, 0.155 - 0.006 * i, 0.043, 10)
        }
        const lampZ = z + side * 0.165
        for (let i = 0; i < 25; i++) {
          const h = i / 25
          this.marquee.bulb(v(x * (1 - h), (0.596 - H) * (1 - h), lampZ), 0.028, 0.24 * h, 0.04 + 0.56 * h, 0.86)
        }
        // Queue rail and brass finials.
        for (let i = 0; i < 3; i++) {
          const post = sign * (0.88 + 0.46 * i)
          m.disc(c.fir, v(post, 0.353, z), up, 0.032, 0.47, 6)
          m.ellipse(c.gold, post, 0.593, z, 0.055, 0.055, 0.055, 7, 4)
        }
        m.rod(c.brass, v(sign * 0.88, 0.534, z), v(sign * 1.81, 0.534, z), 0.025)
        m.rod(c.gold, v(sign * 0.88, 0.316, z), v(sign * 1.81, 0.316, z), 0.012)
        m.rod(c.berry, v(x, 0.393, z), v(x, 0.393, 0), 0.082, 7)
        m.rod(c.gold, v(x, 0.435, z), v(sign * 1.79, 1.54, z), 0.045)
      }
      m.disc(c.berry, v(0, H, z), out, 0.413, 0.31, 34)
      m.disc(c.gold, v(0, H, side * 1.05), out, 0.376, 0.066, 34)
      m.disc(c.garnet, v(0, H, side * 1.09), out, 0.315, 0.03, 32)
      medallion(m, 0, H, side * 1.107, 0.306, side)
      m.disc(c.light, v(0, H, side * 1.2), out, 0.091, 0.021, 16)
      for (let j = 0; j < 23; j++) {
        const phase = j / 23
        this.marquee.bulb(polar(0.349, phase * TAU, side * 1.101), 0.025, phase, 0.01 + 0.09 * phase, 0.92)
      }
    }
    m.disc(c.brass, v(0, H, 0), out, 0.256, 1.86, 26)
    // Boarding step and runner.
    m.beveled(c.wood, 0, 0.051, 2.596, 1.58, 0.092, 0.36, 0.022)
    m.box(c.scarlet, 0, 0.101, 2.603, 1.3, 0.014, 0.338)
    m.mesh(this.base, this.coating, 'A-frame, station, brass centre', true)
  }

  private buildRotor(detail: Detail) {
    const m = new Casting(),
      fine = new Casting()
    for (const side of sides) {
      const z = 0.602 * side
      m.hoop(c.berry, v(0, 0, z), out, 4.184, 0.074, 112, 7)
      m.hoop(c.ivory, v(0, 0, z), out, 3.877, 0.043, 112, 6)
      m.hoop(c.brass, v(0, 0, z + 0.056 * side), out, 4.249, 0.026, 112, 5)
      m.hoop(c.gold, v(0, 0, z), out, 0.812, 0.047, 56, 6)
      m.hoop(c.ivory, v(0, 0, z), out, 1.143, 0.032, 70, 5)
      m.disc(c.berry, v(0, 0, z), out, 0.462, 0.128, 40)
      m.hoop(c.bright, v(0, 0, z + 0.068 * side), out, 0.45, 0.018, 42, 5)
      const lampZ = z + 0.083 * side
      for (let j = 0; j < CABINS; j++) {
        const a = j * ARC
        const foot = polar(0.4, a, z),
          tip = polar(R, a, z)
        m.rod(c.ivory, foot, tip, 0.034, 7, 0.044)
        m.rod(c.gold, polar(0.785, a + ARC * 0.5, z), tip, 0.017, 5)
        m.rod(c.brass, polar(0.785, a - ARC * 0.5, z), tip, 0.017, 5)
        // Fan trusses between the inner and outer hoops.
        for (const dir of sides) {
          m.rod(c.berry, polar(0.44, a, z), polar(1.14, a + dir * 0.5 * ARC, z), 0.026, 6)
          m.rod(c.brass, polar(3.876, a, z), polar(4.18, a + dir * 0.25 * ARC, z), 0.026, 6)
          m.rod(c.berry, polar(4.18, a + dir * 0.25 * ARC, z), polar(3.876, a + dir * 0.5 * ARC, z), 0.021, 6)
          fine.rod(c.iron, polar(1.14, a, z), polar(4.18, a + dir * ARC, z), 0.0085, 4)
        }
        m.disc(c.gold, tip, out, 0.104, 0.155, 11)
        m.disc(c.berry, polar(R, a, z + 0.092 * side), out, 0.067, 0.045, 9)
        this.lights.bulb(polar(R, a, z + 0.126 * side), 0.048, j / CABINS, 0.79 + (0.1 * j) / CABINS, 0.95)
        if (side > 0) {
          m.rod(c.brass, tip, polar(R, a, OUTBOARD + 0.1), 0.053, 9)
          m.rod(c.berry, polar(R, a, z + 0.06), polar(R, a, OUTBOARD - 0.53), 0.076, 10, 0.053)
          m.disc(c.gold, polar(R, a, OUTBOARD - 0.56), out, 0.088, 0.085, 12)
          m.rod(c.iron, polar(R, a, -z), tip, 0.038, 7)
          fine.rod(c.berry, polar(3.88, a + ARC * 0.5, -z), polar(3.88, a + ARC * 0.5, z), 0.024, 6)
          fine.rod(c.gold, polar(4.18, a, -z), polar(4.18, a + ARC * 0.5, z), 0.016, 5)
          fine.rod(c.gold, polar(4.18, a, z), polar(4.18, a + ARC * 0.5, -z), 0.016, 5)
          for (let i = 0; i < 16; i++) {
            const progress = i / 16
            this.lights.bulb(
              polar(0.7 + 3.08 * progress, a, z + 0.049),
              0.024,
              j / CABINS + progress * 0.15,
              0.105 + 0.39 * progress,
              0.8,
              0xffc976,
            )
          }
          for (let i = 0; i < 8; i++) {
            const phase = (j + i / 8) / CABINS
            this.lights.bulb(polar(3.878, TAU * phase, z + 0.052), 0.029, phase, 0.51 + 0.09 * phase, 0.92)
          }
        }
        const n = side === 1 ? 12 : 8
        for (let i = 0; i < n; i++) {
          const phase = (j + i / n) / CABINS
          this.lights.bulb(
            polar(4.182, phase * TAU, lampZ),
            side === 1 ? 0.038 : 0.029,
            phase,
            0.6 + 0.23 * phase,
            side === 1 ? 1 : 0.72,
            i % 3 === 1 ? 0xffdc91 : 0xffb955,
          )
        }
        for (let i = 0; i < 4; i++) {
          const phase = (j + i / 4) / CABINS
          this.lights.bulb(
            polar(1.14, phase * TAU, z + 0.043 * side),
            0.028,
            phase,
            0.08 + 0.135 * phase,
            side === 1 ? 0.98 : 0.63,
          )
        }
      }
    }
    m.mesh(this.moving, this.coating, 'Rolling rims and carriage pins')
    detail.track(fine.mesh(this.moving, this.coating, 'Tension wires and braces'), this.center, 42)
  }

  private move(dt: number, acc: number, t: number) {
    for (let i = 0; i < CABINS; i++) {
      const seat = this.suspensions[i]
      seat.update(this.rotation, this.speed, acc, dt, t)
      this.cabins[i % 2].setMatrixAt(Math.floor(i / 2), seat.matrix)
    }
    for (const batch of this.cabins) batch.instanceMatrix.needsUpdate = true
    this.moving.rotation.z = this.rotation
  }

  update(f: Frame, running: boolean, speed: number, mode: WheelMode) {
    this.entry = Math.max(0, this.entry - f.dt / 2.6)
    const show = f.showTime >= 0
    const goal = (show ? 0.88 : running ? speed : 0) * SPEED
    const prev = this.speed
    this.speed += (goal - this.speed) * (1 - Math.exp(-f.dt * 2.24))
    if (Math.abs(this.speed) < 0.00001) this.speed = 0
    const acc = (this.speed - prev) / Math.max(0.0001, f.dt)
    this.rotation = (this.rotation + f.dt * (prev + this.speed) * 0.5) % TAU
    this.move(f.dt, acc, f.time)
    const effect = show ? 'chase' : mode
    const gain = (effect === 'off' ? 0 : f.wheelLight) * f.brilliance
    this.coating.gain.value = gain
    this.glow.material.opacity = gain * 0.283
    this.lights.update(f, effect, f.wheelLight)
    this.marquee.update(f, effect, f.wheelLight)
  }

  board() {
    // Choose an ascending cabin clear of the market roof. Ease from the
    // boarding height to its exact window level while the camera settles.
    this.passenger = Math.round((TAU - 0.435 - this.rotation) / ARC + CABINS) % CABINS
    const height = H + R * Math.sin(this.rotation + this.passenger * ARC) - 0.311
    this.entryCorrection = Math.max(2.88, Math.min(3.53, height)) - height
    this.entry = 1
  }
  shot(): Shot {
    const seat = this.suspensions[this.passenger]
    // Move with the suspension. The eye stays just inside the brass corner rail.
    const eye = v(-0.367, -0.311, 0.394).applyMatrix4(seat.matrix).applyMatrix4(this.facing)
    eye.y += this.entryCorrection * this.entry * this.entry * (3 - 2 * this.entry)
    const low = Math.max(0, Math.min(1, (2.9 - eye.y) / 2.19))
    const target = v(-0.75, 4.18 + 1.15 * low * low, 0.81 - 2.4 * low * low)
    // The descending cabins pass almost six metres nearer the tree. Widen the
    // lens gradually and keep the tip of the star inside the upper frame.
    const d = Math.hypot(eye.x, eye.z)
    const high = Math.atan2(10.73 - eye.y, d),
      base = Math.atan2(-0.18 - eye.y, d)
    const aperture = softMax((65 * Math.PI) / 180, 1.16 * (high - base))
    const aim = Math.hypot(target.x - eye.x, target.z - eye.z)
    const tilt = softMax(Math.atan2(target.y - eye.y, aim), high - 0.434 * aperture)
    target.y = eye.y + aim * Math.tan(tilt)
    return { eye, target, fov: (aperture * 180) / Math.PI }
  }
  pick(r: Raycaster) {
    const ray = new Ray().copy(r.ray).applyMatrix4(this.inverse)
    const hit = v()
    let nearest = Infinity
    if (Math.abs(ray.direction.z) > 0.0001) {
      for (const z of [-0.719, 0, 0.719]) {
        const t = (z - ray.origin.z) / ray.direction.z
        if (t < r.near || t > r.far || t >= nearest) continue
        ray.at(t, hit)
        if (Math.hypot(hit.x, hit.y) < R + 0.188 || (Math.abs(hit.x) < 2.8 && hit.y < -H + 1.18 && hit.y > -H))
          nearest = t
      }
    }
    // Suspended cabins extend beyond the circular truss at the lower corners.
    const local = new Ray(),
      inverse = new Matrix4()
    for (const seat of this.suspensions) {
      local.copy(ray).applyMatrix4(inverse.copy(seat.matrix).invert())
      if (!local.intersectBox(cabinBounds, hit)) continue
      const t = local.origin.distanceTo(hit)
      if (t >= r.near && t <= r.far) nearest = Math.min(nearest, t)
    }
    return Number.isFinite(nearest) ? nearest : null
  }
}
