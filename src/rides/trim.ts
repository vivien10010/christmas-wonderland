import { Matrix4, Vector3 } from 'three'
import { Casting, coat, enamel, forward, out, up, paint as c, sides, TAU, v } from './atelier'

type Finish = ReturnType<typeof coat>

/** A little ribbon with folded tails and two rounded loops. Faces local +Z. */
export function bow(m: Casting, x: number, y: number, z: number, r: number, f = c.scarlet) {
  for (const d of sides) {
    m.ellipse(f, x + d * 0.48 * r, y + 0.095 * r, z, 0.56 * r, 0.39 * r, 0.19 * r, 7, 4, d * 0.33)
    m.box(f, x + d * 0.29 * r, y - 0.42 * r, z - 0.035 * r, 0.35 * r, 0.91 * r, 0.086 * r, d * 0.42)
  }
  m.ellipse(f, x, y, z + 0.11 * r, 0.246 * r, 0.245 * r, 0.192 * r, 7, 4)
}

export function wreath(m: Casting, p: Vector3, dir: Vector3, r: number) {
  const yaw = Math.atan2(dir.x, dir.z)
  m.at(new Matrix4().makeRotationY(yaw).setPosition(p), () => {
    m.hoop(c.fir, v(), out, r, 0.197 * r, 16, 5)
    for (let k = 0; k < 13; k++) {
      const a = (TAU * k) / 13,
        x = Math.cos(a) * r,
        y = Math.sin(a) * r
      m.ellipse(k % 2 ? c.sage : c.pine, x, y, r * 0.09, 0.25 * r, 0.38 * r, 0.13 * r, 6, 3, a + 0.73)
      if (k % 2 === 0)
        m.ellipse(k % 4 ? c.bright : c.scarlet, x, y, 0.215 * r, 0.115 * r, 0.115 * r, 0.097 * r, 6, 3)
    }
    bow(m, 0, 0.96 * r, r * 0.31, 0.66 * r)
  })
}

const wraps = [c.scarlet, c.pine, c.berry, c.ivory, enamel(0x337376), enamel(0xd68233), c.fir]
export function parcel(
  m: Casting,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  style: number,
  yaw = 0,
  loops = true,
) {
  const paper = wraps[style % wraps.length]
  const ribbon = style % 3 === 0 ? c.scarlet : style % 2 ? c.bright : c.ivory
  m.at(new Matrix4().makeRotationY(yaw).setPosition(x, y, z), () => {
    m.box(paper, 0, h * 0.46, 0, w, h * 0.91, d)
    m.box(paper, 0, h * 0.916, 0, w + 0.017, h * 0.168, d + 0.017)
    m.box(ribbon, 0, h * 0.507, 0, w + 0.023, h * 1.014, d * 0.16)
    m.box(ribbon, 0, h * 0.51, 0, w * 0.155, h * 1.021, d + 0.024)
    if (loops) {
      for (const a of sides)
        m.ellipse(ribbon, w * 0.128 * a, h + w * 0.072, 0, w * 0.146, w * 0.068, d * 0.109, 7, 4, a * 0.43)
    }
  })
}

// Engraved brass sign lettering in a simple single-stroke railway alphabet.
const outlines: Record<string, string> = {
  A: '0613203446 1434',
  B: '06003041423303 233344453606',
  C: '403010010513163646',
  D: '06002041452606',
  E: '40000646 0323',
  F: '400006 0323',
  G: '40301001051536454323',
  H: '0006 4046 0343',
  I: '1030 2026 1636',
  K: '0006 400346',
  L: '000646',
  M: '0600234046',
  N: '06004640',
  O: '103041453616050110',
  P: '06003041423303',
  R: '06003041423303 2346',
  S: '403010010213334445361606',
  T: '0040 2026',
  U: '000516364540',
  W: '0016233640',
  X: '0046 4006',
  Y: '002340 2326',
  '2': '0110304142050646',
  '5': '40000313334445361605',
  '1': '112026 1636',
  '0': '103041453616050110',
}
export function lettering(
  m: Casting,
  label: string,
  p: Vector3,
  dir: Vector3,
  width: number,
  height: number,
  stroke: number,
  finish: Finish = c.bright,
) {
  const span = width / (label.length * 6 - 2)
  const turn = new Matrix4().makeRotationY(Math.atan2(dir.x, dir.z)).setPosition(p)
  m.at(turn, () => {
    for (let i = 0; i < label.length; i++) {
      const glyph = outlines[label[i]]
      if (!glyph) continue
      for (const path of glyph.split(' ')) {
        let a: Vector3 | undefined
        for (let k = 0; k < path.length; k += 2) {
          const b = v(-0.5 * width + (i * 6 + Number(path[k])) * span, (0.5 - Number(path[k + 1]) / 6) * height, 0)
          if (a) {
            const len = a.distanceTo(b)
            m.box(
              finish,
              (a.x + b.x) * 0.5,
              (a.y + b.y) * 0.5,
              0,
              len + stroke * 0.44,
              stroke,
              stroke * 0.68,
              Math.atan2(a.y - b.y, a.x - b.x),
            )
          }
          a = b
        }
      }
    }
  })
}

/** Convex folded star, perimeter counter-clockwise as seen on the outside. */
export function star(m: Casting, p: Vector3, dir: Vector3, r: number) {
  const transform = new Matrix4().makeRotationY(Math.atan2(dir.x, dir.z)).setPosition(p)
  m.at(transform, () => {
    const center = v(0, 0, r * 0.335)
    const corner = (i: number) => {
      const a = Math.PI * 0.5 + (i * TAU) / 10
      return v(Math.cos(a) * r * (i % 2 ? 0.462 : 1), Math.sin(a) * r * (i % 2 ? 0.462 : 1), 0)
    }
    for (let i = 0; i < 10; i++) m.face(i % 2 ? c.bright : c.gold, center, corner(i), corner(i + 1))
  })
}

/** Tiny carved travellers, each with a knitted cap, chin and scarf. */
export function traveller(m: Casting, base: Vector3, side: number, style: number, height = 1) {
  const coatColor = [
    coat(0x213141, 0.56, 0.09, 0.37),
    coat(0x6c2637, 0.61, 0.06, 0.42),
    coat(0x244735, 0.66, 0.05, 0.41),
    coat(0x7b5327, 0.65, 0.04, 0.51),
  ][style % 4]
  const skin = coat(style % 3 ? 0xde9b68 : 0xae704f, 0.68, 0.015, 0.46)
  const scarf = style % 2 ? c.fir : c.berry
  const dir = style % 3 === 1 ? -1 : 1
  const t = new Matrix4().makeScale(height, height, height).setPosition(base)
  m.at(t, () => {
    m.ellipse(coatColor, 0, 0.028, 0, 0.088, 0.117, 0.068, 8, 5)
    m.ellipse(skin, 0.012 * dir, 0.16, 0, 0.056, 0.064, 0.053, 10, 5)
    m.ellipse(c.dark, -0.02 * dir, 0.159, -0.005 * side, 0.038, 0.065, 0.055, 8, 4)
    m.ellipse(skin, 0.067 * dir, 0.155, 0.009 * side, 0.014, 0.012, 0.017, 6, 3)
    m.ellipse(c.black, 0.047 * dir, 0.171, 0.04 * side, 0.006, 0.007, 0.006, 6, 3)
    m.disc(scarf, v(0, 0.102, 0), up, 0.061, 0.033, 9)
    m.box(scarf, -0.029 * dir, 0.064, 0.061 * side, 0.029, 0.108, 0.017, -0.234 * dir)
    m.ellipse(coatColor, 0.046 * dir, 0.059, 0.056 * side, 0.054, 0.025, 0.022, 7, 4, 0.17 * dir)
    m.ellipse(skin, 0.097 * dir, 0.076, 0.058 * side, 0.024, 0.021, 0.017, 7, 4)
    if (style === 0) {
      m.disc(c.iron, v(0.017, 0.201, 0), up, 0.081, 0.014, 10)
      m.disc(coatColor, v(0.001, 0.226, 0), up, 0.058, 0.042, 11, 0.065)
      m.disc(c.brass, v(0.004, 0.212, 0), up, 0.061, 0.009, 10)
      m.disc(c.bright, v(0.061, 0.228, 0), forward, 0.013, 0.012, 6)
    } else {
      m.ellipse(scarf, 0, 0.211, 0, 0.063, 0.042, 0.061, 8, 4)
      m.disc(style % 2 ? c.ivory : coatColor, v(0.009 * dir, 0.191, 0), up, 0.061, 0.024, 10)
      m.ellipse(c.snow, -0.025 * dir, 0.253, 0, 0.023, 0.019, 0.022, 7, 3)
    }
  })
}
