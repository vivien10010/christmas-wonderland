import { Group, Vector3 } from 'three'
import { pool } from '../core/accents'
import { Casting, coat, type Coating, Detail, forward, lamp, paint as c, random, sides, up, v } from './atelier'
import { Marquee } from './fx'
import { BRIDGE, RAIL, Railway, TUNNEL } from './railway'
import { star } from './trim'

const masonry = [coat(0x746e70, 0.77), coat(0x887772, 0.82), coat(0x80777b, 0.81), coat(0x666973, 0.73)]
const mustard = coat(0xbf865a, 0.59),
  sandstone = coat(0xb09b87, 0.72)
const granite = coat(0x48505e, 0.72, 0.13)
const mortar = coat(0x514e52, 0.88),
  tile = coat(0x75453c, 0.83),
  archStone = coat(0xaba096, 0.72)
const ice = coat(0x5f96b3, 0.24, 0.31)

function flip(
  m: Casting,
  f: ReturnType<typeof coat>,
  side: number,
  a: Vector3,
  b: Vector3,
  c: Vector3,
  d: Vector3,
) {
  if (side > 0) m.face(f, a, b, c, d)
  else m.face(f, d, c, b, a)
}

function stoneBridge(path: Railway, m: Casting, fine: Casting, bulbs: Marquee) {
  const rand = random(797)
  const P = (x: number, h: number, z: number) => path.at(BRIDGE + x, h, z)
  const bridgeHalf = 2.23
  const arch = (x: number) => -0.718 + 0.365 * Math.sqrt(Math.max(0, 1 - (x / 1.04) ** 2))
  // The deck follows both rail curvature and bank alignment; its vault spans an icy runnel.
  for (let j = 0; j < 36; j++) {
    const a = bridgeHalf * (j / 18 - 1),
      b = bridgeHalf * ((j + 1) / 18 - 1)
    m.face(granite, P(a, arch(a), 1.125), P(a, arch(a), -1.125), P(b, arch(b), -1.125), P(b, arch(b), 1.125))
    m.face(masonry[2], P(a, -0.145, -1.125), P(a, -0.145, 1.125), P(b, -0.145, 1.125), P(b, -0.145, -1.125))
    for (const side of sides) {
      const z = 1.125 * side
      flip(m, granite, side, P(a, arch(a), z), P(b, arch(b), z), P(b, -0.14, z), P(a, -0.14, z))
      m.rod(c.wood, P(a, -0.136, z), P(b, -0.136, z), 0.062, 6)
    }
  }
  for (const side of sides) {
    const z = 1.041 * side
    const curve = (i: number) => {
      const angle = Math.PI * (1 - i / 15)
      return [Math.cos(angle), Math.sin(angle)]
    }
    for (let i = 0; i < 15; i++) {
      const [x1, y1] = curve(i + 0.03),
        [x2, y2] = curve(i + 0.97)
      const width = i === 7 ? 1.282 : 1.222
      flip(
        m,
        i === 7 ? mustard : archStone,
        side,
        P(x1 * 1.043, -0.707 + y1 * 0.362, z * 1.093),
        P(x2 * 1.043, -0.707 + y2 * 0.362, z * 1.093),
        P(x2 * width, -0.707 + y2 * 0.501, z * 1.093),
        P(x1 * width, -0.707 + y1 * 0.501, z * 1.093),
      )
    }
    for (const d of sides) {
      for (let j = 0; j < 3; j++)
        for (let k = 0; k < 3; k++) {
          const x = (1.372 + k * 0.323) * d
          m.at(path.frame(BRIDGE + x), () => {
            m.box(masonry[(j + k) % 4], 0, -0.581 + j * 0.168, side * 1.086, 0.312, 0.157, 0.121)
          })
        }
    }
    for (let i = 0; i <= 8; i++) {
      const s = bridgeHalf * (i / 4 - 1)
      const p = P(s, -0.111, z)
      m.rod(c.berry, p, P(s, 0.415, z), 0.053, 7)
      m.disc(c.gold, P(s, 0.355, z), up, 0.068, 0.053, 8)
      m.ellipse(c.snow, ...P(s, 0.453, z).toArray(), 0.071, 0.052, 0.071, 8, 4)
      if (i === 8 || i === 0) {
        m.rod(c.fir, P(s, 0.346, z), P(s, 1.105, z), 0.052, 8, 0.036)
        m.disc(c.brass, P(s, 1.079, z), up, 0.128, 0.077, 8)
        m.disc(c.light, P(s, 1.246, z), up, 0.092, 0.277, 8, 0.13)
        m.disc(c.fir, P(s, 1.444, z), up, 0.17, 0.131, 8, 0.036)
        m.ellipse(c.snow, ...P(s, 1.484, z).toArray(), 0.14, 0.057, 0.139, 8, 4)
        bulbs.bulb(P(s, 1.234, z + side * 0.126), 0.071, 0.41, 0.53, 0.84)
      }
      if (i === 8) continue
      const next = s + bridgeHalf / 4
      m.rod(c.berry, P(s, 0.388, z), P(next, 0.388, z), 0.047, 6)
      m.rod(c.snow, P(s, 0.433, z), P(next, 0.433, z), 0.056, 7)
      m.rod(c.wood, P(s, -0.029, z), P(next, 0.313, z), 0.033, 6)
      m.rod(c.wood, P(s, 0.313, z), P(next, -0.029, z), 0.033, 6)
      m.rod(c.brass, P(s, -0.035, z), P(next, -0.035, z), 0.025, 6)
      for (let k = 0; k < 3; k++) {
        const u = k / 3
        bulbs.bulb(
          P(s + (next - s) * u, 0.317 - 0.065 * Math.sin(u * Math.PI), z + side * 0.057),
          0.028,
          (i + u) / 9,
          0.53 + i * 0.021,
          0.79,
        )
      }
    }
  }
  const surface = -0.485 - RAIL + 0.029
  const bridgePose = path.frame(BRIDGE)
  m.at(bridgePose, () => {
    m.ellipse(ice, 0, surface - 0.025, 0, 1.037, 0.024, 2.89, 24, 4)
    m.ellipse(coat(0x85aec2, 0.3, 0.17), 0.07, surface - 0.023, 0.02, 1.182, 0.018, 3.021, 23, 4)
    for (const sign of sides)
      for (let k = 0; k < 9; k++) {
        const z = sign * (1.13 + k * 0.212)
        for (const edge of sides) {
          const x = edge * (0.98 + 0.095 * rand()) * Math.sqrt(Math.max(0.1, 1 - (z / 3.0) ** 2))
          m.ellipse(c.snow, x, surface - 0.031, z, 0.257 + rand() * 0.19, 0.121 + rand() * 0.065, 0.28, 8, 4)
        }
      }
    for (const side of sides) m.ellipse(c.snow, 0, surface - 0.023, side * 2.918, 0.674, 0.114, 0.308, 9, 4)
  })
  fine.at(bridgePose, () => {
    const crack = coat(0xaacedc, 0.51, 0.13)
    for (const side of sides)
      for (let k = 0; k < 7; k++) {
        const x = rand() - 0.5,
          z = side * (1.3 + 1.26 * rand())
        fine.rod(crack, v(x, surface + 0.002, z), v(x + 0.08, surface + 0.002, z - 0.19), 0.006, 4)
      }
  })
}

function tunnel(path: Railway, m: Casting, fine: Casting, bulbs: Marquee) {
  const half = 2.098,
    spring = 1.436,
    radius = 1.135,
    curve = 1.029
  const P = (s: number, y: number, z: number) => path.at(TUNNEL + s, y, z)
  const arch = (s: number, t: number, r = 0) => P(s, spring + (curve + r) * Math.sin(t), (radius + r) * Math.cos(t))
  const end = 16,
    segments = 10
  const aTunnel = coat(0x343341, 0.85, 0.02, 0.046),
    bTunnel = coat(0x2d2a36, 0.91, 0.02, 0.053)
  const lights = [2, 5, 8].map((i) => half * ((2 * i) / segments - 1))
  const warmth = (s: number, y: number) => {
    const closest = Math.min(...lights.map((x) => (s - x) ** 2))
    return Math.exp(-2.03 * (closest + (1.22 - y) ** 2))
  }
  const block = (s: number, y: number, odd: boolean) => {
    const light = warmth(s, y)
    const hue = light > 0.27 ? (odd ? 0x67483d : 0x644c43) : odd ? 0x414151 : 0x494657
    return coat(hue, 0.836, 0.076, 0.156 + light * 1.37)
  }
  for (const sign of sides) {
    // Staggered coursing and the glow of the brass sconces reach into the vault.
    const z = (radius - 0.012) * sign
    for (let row = 0; row < 6; row++) {
      const h = spring - (6 - row) * 0.248
      for (let col = 0; col < 10; col++) {
        const x = -half - 0.244 * (row % 2) + col * 0.486
        const a = Math.max(-half, x) + 0.005,
          b = Math.min(half, x + 0.486) - 0.005
        if (b - a < 0.07) continue
        const brick = block((a + b) / 2, h + 0.124, (col + row) % 3 > 0)
        flip(fine, brick, -sign, P(a, h + 0.006, z), P(b, h + 0.006, z), P(b, h + 0.241, z), P(a, h + 0.241, z))
      }
    }
  }
  for (let i = 0; i < segments; i++) {
    const s = half * ((2 * i) / segments - 1),
      q = half * ((2 * (i + 1)) / segments - 1)
    for (let j = 0; j < end; j++) {
      const a = (Math.PI * j) / end,
        b = (Math.PI * (j + 1)) / end
      m.face((i + j) % 3 ? aTunnel : bTunnel, arch(s, a), arch(s, b), arch(q, b), arch(q, a))
      const stone = block((s + q) / 2, spring + curve * Math.sin((a + b) / 2), (i + j) % 3 === 0)
      fine.face(
        stone,
        arch(s + 0.009, a + 0.005, -0.018),
        arch(s + 0.009, b - 0.005, -0.018),
        arch(q - 0.009, b - 0.005, -0.018),
        arch(q - 0.009, a + 0.005, -0.018),
      )
      m.face(masonry[(i + j) % 4], arch(s, a, 0.378), arch(q, a, 0.378), arch(q, b, 0.378), arch(s, b, 0.378))
    }
    for (const sign of sides) {
      const z = sign * radius
      flip(m, bTunnel, sign, P(s, -0.239, z), P(s, spring, z), P(q, spring, z), P(q, -0.239, z))
      flip(
        m,
        masonry[i % 4],
        sign,
        P(s, -0.239, z + sign * 0.378),
        P(q, -0.239, z + sign * 0.378),
        P(q, spring, z + sign * 0.378),
        P(s, spring, z + sign * 0.378),
      )
      m.rod(granite, P(s, 0.135, z * 0.93), P(q, 0.135, z * 0.93), 0.069, 6)
      m.rod(tile, P(s, 0.89, z * 0.98), P(q, 0.89, z * 0.98), 0.048, 6)
      if (i % 2 === 0) {
        for (let row = 0; row < 5; row++) {
          const h = 0.123 + row * 0.281
          const z0 = z + sign * 0.386
          flip(
            fine,
            masonry[((i >> 1) + row) % 4],
            sign,
            P(s + 0.013, h - 0.131, z0),
            P(q + 0.407, h - 0.131, z0),
            P(q + 0.407, h + 0.131, z0),
            P(s + 0.013, h + 0.131, z0),
          )
        }
      }
    }
    if (i === 2 || i === 5 || i === 8) {
      for (let j = 0; j < end; j++) {
        const a = (Math.PI * j) / end,
          b = (Math.PI * (j + 1)) / end
        m.rod(granite, arch(s, a, -0.013), arch(s, b, -0.013), 0.057, 5)
      }
      for (const sign of sides) {
        const z = sign * 1.074
        m.rod(granite, P(s, -0.212, z), P(s, spring, z), 0.072, 6)
        m.disc(c.gold, P(s, 1.088, z * 0.912), up, 0.098, 0.063, 8)
        m.disc(lamp(0xffac57, 2.58), P(s, 1.238, z * 0.904), up, 0.084, 0.255, 12)
        m.disc(c.fir, P(s, 1.378, z * 0.904), up, 0.12, 0.082, 9, 0.064)
        m.disc(c.gold, P(s, 1.338, z * 0.904), up, 0.094, 0.032, 11)
        m.rod(c.brass, P(s, 1.099, z * 0.904), P(s, 1.099, z * 1.042), 0.03, 7)
        for (const edge of sides) {
          const pole = z * 0.855,
            offset = 0.067 * edge
          fine.rod(c.brass, P(s + offset, 1.116, pole), P(s + offset, 1.353, pole), 0.009, 5)
        }
      }
    }
  }
  // Recessed ashlar voussoirs and exposed keystones at both ends.
  for (const side of sides) {
    const s = half * side
    for (const sign of sides) {
      m.at(path.frame(TUNNEL + s), () => {
        const z = sign * (radius + 0.194)
        m.box(mortar, 0, 0.619, z, 0.164, 1.654, 0.417)
        for (let i = 0; i < 7; i++)
          m.box(i % 2 ? sandstone : archStone, 0.092 * side, -0.071 + 0.226 * i, z, 0.188, 0.216, 0.426)
        m.box(mustard, 0.021 * side, 1.435, z, 0.384, 0.126, 0.511)
        m.beveled(c.snow, 0.051 * side, 1.515, z, 0.364, 0.091, 0.504, 0.04)
        m.box(granite, 0.081 * side, 0.003, z, 0.309, 0.268, 0.498)
        m.disc(c.dark, v(0.254 * side, 0.994, z), up, 0.102, 0.332, 8)
        m.disc(c.light, v(0.255 * side, 1.03, z), up, 0.107, 0.221, 8)
        m.disc(c.iron, v(0.255 * side, 1.17, z), up, 0.149, 0.131, 8, 0.058)
      })
      bulbs.bulb(P(s + 0.36 * side, 1.04, sign * 1.323), 0.071, 0.4, 0.51, 0.79)
    }
    for (let j = 0; j < 19; j++) {
      const theta = (j: number) => (Math.PI * j) / 19
      const a = theta(j),
        b = theta(j + 1)
      flip(m, mortar, side, arch(s, a), arch(s, b), arch(s, b, 0.389), arch(s, a, 0.389))
      const edge = s + side * (j === 9 ? 0.233 : 0.167)
      const band = j === 9 ? 0.438 : 0.363
      const face = (t: number, r: number) => arch(edge, t, r)
      const u = theta(j + 0.026),
        w = theta(j + 0.974)
      flip(
        m,
        j === 9 ? mustard : j % 2 ? archStone : sandstone,
        side,
        face(u, -0.022),
        face(w, -0.022),
        face(w, band),
        face(u, band),
      )
      flip(m, granite, side, arch(s, u, -0.022), arch(s, w, -0.022), face(w, -0.022), face(u, -0.022))
      flip(m, masonry[0], side, arch(s, u, band), face(u, band), face(w, band), arch(s, w, band))
      const lit = arch(s + 0.233 * side, (a + b) / 2, 0.166)
      bulbs.bulb(lit, 0.037, j / 19, 0.429 + j * 0.014, 0.86)
      if (j >= 2 && j <= 16) m.rod(c.snow, face(u, band + 0.023), face(w, band + 0.023), 0.064, 7)
    }
    m.at(path.frame(TUNNEL + s), () => {
      m.disc(c.berry, v(0.241 * side, 2.678, 0), forward, 0.197, 0.082, 19)
      m.disc(c.gold, v(0.293 * side, 2.678, 0), forward, 0.153, 0.045, 21)
      m.disc(c.berry, v(0.323 * side, 2.678, 0), forward, 0.128, 0.021, 18)
      star(m, v(0.34 * side, 2.678, 0), v(side, 0, 0), 0.109)
    })
  }
  // A snow-laden stone cut. The hillside falls away from the wheel keep-out.
  m.shell(c.snow, 26, 18, (u, w) => {
    const s = (w * 2 - 1) * (half + 0.045)
    const theta = (0.977 - 0.954 * u) * Math.PI
    const depth = 0.494 + 0.084 * Math.sin(w * Math.PI) + 0.03 * Math.sin(u * 13 + w * 16)
    return arch(s, theta, depth)
  })
  m.shell(c.frost, 12, 17, (u, w) => {
    const s = (w * 2 - 1) * (half - 0.061)
    const h = 1.632 + 0.04 * Math.cos(12 * w) - 1.883 * u + 0.147 * Math.sin(u * 6 + w * 4)
    return P(s, h, 1.493 + u * (2.451 + 0.223 * Math.sin(12 * w)))
  })
  for (const side of sides) {
    const s = side * (half - 0.062)
    const ridge = [P(s, -0.24, 1.429), P(s, 1.584, 1.426), P(s, 1.223, 2.273), P(s, -0.219, 4.06)]
    flip(m, masonry[0], side, ridge[0], ridge[1], ridge[2], ridge[3])
  }
  const rand = random(5717)
  for (let j = 0; j < 19; j++) {
    const s = (rand() - 0.5) * 4.12
    const z = 1.595 + rand() * 1.919
    const point = P(s, 1.41 - 0.72 * (z - 1.53), z)
    m.ellipse(masonry[j % 4], point.x, point.y, point.z, 0.459, 0.417, 0.49, 8, 4)
    m.ellipse(c.snow, point.x - 0.027, point.y + 0.246, point.z, 0.425, 0.224, 0.415, 8, 4)
  }
}

export function crossings(parent: Group, path: Railway, finish: Coating, detail: Detail) {
  const model = new Casting(),
    small = new Casting(),
    bulbs = new Marquee()
  stoneBridge(path, model, small, bulbs)
  detail.track(small.mesh(parent, finish, 'Crystals on the creek'), path.point(BRIDGE), 28)
  tunnel(path, model, small, bulbs)
  detail.track(small.mesh(parent, finish, 'Tunnel masonry'), path.point(TUNNEL), 28)
  model.mesh(parent, finish, 'The Snow Pass • viaduct and vaulted tunnel', true)
  bulbs.attach(parent, 'Railway lanterns')
  const shadows = pool(parent, 0, 0, 8.8, 5.62, 0x0e223a, 0.53)
  shadows.position.copy(path.at(TUNNEL, -RAIL + 0.029, 0.288))
  shadows.quaternion.setFromRotationMatrix(path.frame(TUNNEL))
  return bulbs
}
