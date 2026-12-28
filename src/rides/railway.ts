import { CatmullRomCurve3, Group, Matrix4, Vector3 } from 'three'
import { Casting, coat, Detail, paint as c, random, sides, smooth, TAU, up, v, type Coating } from './atelier'

export const RAIL = 0.184,
  GAUGE = 0.786,
  TUNNEL = 31.48,
  STATION = 61.44,
  BRIDGE = 15.78
const a = v(),
  b = v(),
  axis = v(),
  normal = v(),
  lateral = v(),
  pose = new Matrix4()

/** Distances are metres of rail, not curve parameter. Wheelsets sample the path independently. */
export class Railway {
  private curve: CatmullRomCurve3
  readonly length: number
  constructor() {
    const controls: Vector3[] = []
    const n = 192
    for (let i = 0; i < n; i++) {
      const t = (TAU * i) / n
      controls.push(v(16.8 * Math.sin(t), RAIL, 10.7 * Math.cos(t) - 1))
    }
    this.curve = new CatmullRomCurve3(controls, true)
    this.curve.arcLengthDivisions = 1536
    const arcs = this.curve.getLengths(1536)
    for (let i = 0; i < n; i++) {
      // Ease gently up the bridge approaches. Keep a level deck for the span.
      const distance = Math.abs(arcs[i * 8] - BRIDGE)
      controls[i].y += 0.485 * (1 - smooth(2.09, 8.45, distance))
    }
    this.curve.updateArcLengths()
    this.length = this.curve.getLength()
  }
  distance(s: number, marker: number) {
    const d = (s - marker) / this.length
    return (d - Math.round(d)) * this.length
  }
  point(s: number, target = v()) {
    const t = s / this.length
    return this.curve.getPointAt(t - Math.floor(t), target)
  }
  frame(s: number, span = 0.025, target = new Matrix4()) {
    this.point(s - span, a)
    this.point(s + span, b)
    axis.subVectors(b, a).normalize()
    lateral.crossVectors(axis, up).normalize()
    normal.crossVectors(lateral, axis)
    return target.makeBasis(axis, normal, lateral).setPosition(a.lerp(b, 0.5))
  }
  at(s: number, y = 0, z = 0) {
    return v(0, y, z).applyMatrix4(this.frame(s, 0.025, pose))
  }

  build(parent: Group, finish: Coating, detail: Detail) {
    const m = new Casting(),
      rand = random(19827)
    const points = 320
    const tieCount = 264
    const sections = 12
    const small = Array.from({ length: sections }, () => new Casting())
    const woods = [c.oak, coat(0x68391f), coat(0x715039), coat(0x503224)]
    const stone = [coat(0x54494a), coat(0x485464), coat(0x72747d), coat(0x75727b), coat(0xc6d7e6)]
    const railHead = coat(0xb8c3d1, 0.413, 0.69)
    const ice = coat(0x9fb4ca, 0.85, 0.04)
    const rust = coat(0x685346, 0.59, 0.51)
    const frame0 = new Matrix4(),
      frame1 = new Matrix4()
    for (let i = 0; i < points; i++) {
      const s = (this.length * i) / points
      this.frame(s, 0.025, frame0)
      this.frame((this.length * (i + 1)) / points, 0.025, frame1)
      const strip = (
        f: ReturnType<typeof coat>,
        z1: number,
        y1: number,
        z2: number,
        y2: number,
        z3 = z2,
        y3 = y2,
        z4 = z1,
        y4 = y1,
      ) => {
        m.face(
          f,
          v(0, y1 - RAIL, z1).applyMatrix4(frame0),
          v(0, y2 - RAIL, z2).applyMatrix4(frame0),
          v(0, y3 - RAIL, z3).applyMatrix4(frame1),
          v(0, y4 - RAIL, z4).applyMatrix4(frame1),
        )
      }
      // Coarse ballast partly buried under windrows on either side.
      strip(ice, -0.717, 0.053, -0.59, 0.045)
      strip(stone[1], -0.59, 0.045, 0.59, 0.045)
      strip(ice, 0.59, 0.045, 0.717, 0.053)
      for (const side of sides) {
        const z = (side * GAUGE) / 2
        strip(rust, z - 0.052, 0.107, z - 0.016, 0.122)
        strip(c.tin, z - 0.016, 0.122, z - 0.016, 0.152)
        strip(c.iron, z - 0.016, 0.152, z - 0.034, 0.159)
        strip(c.steel, z - 0.034, 0.159, z - 0.031, 0.182)
        strip(railHead, z - 0.031, 0.182, z + 0.031, 0.182)
        strip(c.steel, z + 0.031, 0.182, z + 0.034, 0.159)
        strip(c.iron, z + 0.034, 0.159, z + 0.016, 0.152)
        strip(c.tin, z + 0.016, 0.152, z + 0.016, 0.122)
        strip(rust, z + 0.016, 0.122, z + 0.052, 0.107)
      }
    }
    for (let i = 0; i < tieCount; i++) {
      const s = (i * this.length) / tieCount
      const fine = small[Math.floor((i * sections) / tieCount)]
      const matrix = this.frame(s)
      m.at(matrix, () => {
        m.box(woods[Math.floor(rand() * woods.length)], 0, 0.077 - RAIL, 0, 0.146, 0.065, 1.415)
        for (const side of sides) {
          if (rand() > 0.66) {
            const depth = 0.067 + rand() * 0.075
            m.ellipse(
              c.snow,
              0.016 * (rand() - 0.5),
              0.112 - RAIL,
              side * (0.731 - depth * 0.91),
              0.07 + 0.036 * rand(),
              0.031 + 0.026 * rand(),
              depth,
              7,
              4,
            )
          }
        }
      })
      fine.at(matrix, () => {
        for (const side of sides) {
          fine.box(c.iron, 0, 0.112 - RAIL, (side * GAUGE) / 2, 0.116, 0.017, 0.196)
          for (const edge of sides) {
            fine.box(c.tin, 0, 0.128 - RAIL, (side * GAUGE) / 2 + edge * 0.069, 0.033, 0.023, 0.036)
          }
        }
        // Uneven gravel and flecks of crushed ice between the sleepers.
        for (let k = 0; k < 19; k++) {
          const x = 0.088 + rand() * 0.151,
            z = (rand() - 0.5) * 1.25
          const radius = 0.034 + rand() * 0.045
          const top = v(x, 0.054 + rand() * 0.026 - RAIL, z)
          const chip = stone[Math.floor(rand() * stone.length)]
          const angle = TAU * rand(),
            breadth = 0.64 + rand() * 0.64
          let previous = v(x + radius * Math.cos(angle), 0.04 - RAIL, z + breadth * radius * Math.sin(angle))
          for (let corner = 1; corner <= 5; corner++) {
            const t = angle - (TAU * corner) / 5
            const next = v(x + radius * Math.cos(t), 0.04 - RAIL, z + breadth * radius * Math.sin(t))
            fine.face(chip, previous, next, top)
            previous = next
          }
        }
        if (rand() > 0.46)
          fine.ellipse(
            rand() > 0.5 ? c.frost : ice,
            0.144,
            0.039 - RAIL,
            (rand() - 0.5) * 0.376,
            0.075 + rand() * 0.059,
            0.033 + rand() * 0.042,
            0.081 + rand() * 0.087,
            8,
            4,
          )
      })
    }
    // Windblown powder has a continuous rounded profile. The inside edge can
    // cover the sleepers while staying outside the wheel flanges. Follow the
    // gradient up the bridge embankment rather than floating above it.
    const start = BRIDGE + 1.91,
      extent = this.length - 3.82
    for (const sign of sides) {
      m.shell(c.snow, 9, 456, (u, w) => {
        const s = start + w * extent,
          t = sign > 0 ? u : 1 - u
        const phase = (TAU * s) / this.length
        const drift =
          0.5 +
          0.25 * Math.sin(17 * phase + sign * 13) +
          0.16 * Math.cos(40 * phase) +
          0.09 * Math.sin(77 * phase + sign)
        const lift = this.point(s).y - RAIL
        const rail = 0.499 + 0.176 * drift + 0.022 * Math.sin(5.1 * s)
        const shoulder = 1.064 + 0.492 * drift + 0.707 * lift + 0.07 * Math.sin(31 * phase + sign)
        const shelf = 0.084 + 0.231 * drift + 0.019 * Math.sin(113 * phase) * Math.cos(19 * phase + sign)
        const h = 0.031 - 0.069 * t + shelf * Math.sin(Math.sqrt(t) * Math.PI) - lift * smooth(0.195, 0.99, t)
        return this.at(s, h - RAIL, sign * (rail + (shoulder - rail) * t))
      })
      for (let i = 0; i < 53; i++) {
        const s = start + 1.19 + ((extent - 2.38) * (i + rand())) / 53
        if (Math.abs(s - TUNNEL) < 2.32 || Math.abs(s - BRIDGE) < 3.69) continue
        const x = 0.197 + 0.469 * rand()
        const h = 0.095 + 0.113 * rand()
        const z = 0.884 + 0.262 * rand()
        m.at(this.frame(s), () => {
          m.ellipse(c.snow, 0, -RAIL - 0.019, sign * z, x, h, 0.163 + 0.213 * rand(), 9, 4)
        })
      }
    }
    m.mesh(parent, finish, 'Continuous steel rails, timber and windrows', false)
    for (let i = 0; i < sections; i++) {
      const model = small[i].mesh(parent, finish, 'Ballast and fishplates ' + i)
      detail.track(model, this.point((this.length * (i + 0.5)) / sections), 19)
    }
  }
}
