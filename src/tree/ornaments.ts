import { CatmullRomCurve3, Color, ExtrudeGeometry, Shape, Vector3 } from 'three'
import { Craft, V, turn, type Chunk, type Finish } from './craft'
import { sizes, tau, type Kind } from './types'

const brass = 0xe8a23c
const gold = 0xffcb56
const ivory = 0xfff1cb
const cranberry = 0xb30921
const pine = 0x15553d
const pearl = 0xecfbff
const ICE = 0xbdedff
const flat = turn(Math.PI / 2)
const origin = V()

function cap(obj: Craft, r: number, metal = gold, small = false) {
  obj.turned(
    'metal',
    metal,
    origin,
    [
      [0.05, r - 0.013],
      [0.044, r + 0.022],
      [0.037, r + 0.032],
      [0, r + 0.033],
    ],
    undefined,
    small ? 7 : 10,
  )
  obj.ring('metal', metal, V(0, r + 0.046, 0), 0.023, 0.0053, undefined, small ? 6 : 8, 3)
}

function bauble(o: Craft, kind: 'gold' | 'red' | 'silver' | 'crystal', small: boolean) {
  const r = sizes[kind].radius
  const paint = { gold: 0xffbc32, red: 0xd0081d, silver: 0xc4dae8, crystal: 0xe4faff }[kind]
  o.orb(kind === 'crystal' ? 'glass' : 'metal', paint, origin, r, undefined, small ? 12 : 18, small ? 8 : 12)
  cap(o, r, kind === 'silver' ? 0xd9e7f6 : gold, small)
  if (kind === 'silver') {
    for (const d of [-1, 1]) o.ring('metal', ivory, V(0, 0.079 * d, 0), 0.188, 0.0052, flat, 18, 3)
    if (!small)
      for (let i = 0; i < 8; i++) {
        const a = (i * tau) / 8
        o.bead('metal', ivory, V(0.203 * Math.sin(a), 0, 0.203 * Math.cos(a)), V(0.016, 0.032, 0.016))
      }
  }
  if (kind === 'crystal') {
    snowflake(o, 0.148, V(0, 0.009, 0), false, small)
    o.orb('matte', pearl, V(0, -0.156, 0), V(0.145, 0.058, 0.144))
    if (!small)
      for (let i = 0; i < 9; i++) {
        const a = (i * tau) / 9
        o.bead('matte', 0xffffff, V(0.122 * Math.sin(a), 0.078 * Math.sin(a * 2), 0.122 * Math.cos(a)), 0.012)
      }
    o.ring('metal', gold, origin, r, 0.006, undefined, 20, 4)
  }
}

function bow(o: Craft, small: boolean) {
  for (const k of [-1, 1]) {
    const loop = [
      V(0.019 * k, 0.012, 0.06),
      V(0.155 * k, 0.07, 0.106),
      V(0.302 * k, 0.098, 0.061),
      V(0.356 * k, 0.055, -0.024),
      V(0.29 * k, 0.018, -0.103),
      V(0.134 * k, 0.012, -0.085),
      V(0.017 * k, 0.006, -0.043),
    ]
    o.silk('satin', 0xd20d25, loop, 0.222, V(0, 1, -0.42), V(0.15 * k, 1, 0.42), 0xeaa555, small ? 8 : 14)
    const tail = [
      V(0.021 * k, -0.001, 0),
      V(0.121 * k, -0.112, -0.008),
      V(0.126 * k, -0.235, 0.029),
      V(0.195 * k, -0.31, 0.084),
      V(0.204 * k, -0.386 - 0.047 * k, 0.069),
    ]
    o.silk('satin', cranberry, tail, 0.138, V(k, 0.51, 0), V(k, -0.26, 0.42), 0xeebe64, small ? 5 : 9)
  }
  o.orb('satin', 0xcd061c, V(0, 0.012, 0.035), V(0.09, 0.096, 0.091), turn(0, 0.2, 0.15), 10, 7)
  o.silk(
    'satin',
    0xe71029,
    [V(-0.037, 0.074, 0.05), V(-0.006, 0.059, 0.12), V(0.011, -0.035, 0.125), V(0.052, -0.064, 0.05)],
    0.077,
    V(1, 0, 0),
  )
}

function holly(o: Craft, p: Vector3, scale = 1) {
  for (let k = 0; k < 3; k++) {
    const a = Math.PI * (k * 0.54 - 0.46)
    const q = turn(0.22, 0, -a)
    const pos = p.clone().add(V(0, 0.057, 0).applyQuaternion(q).multiplyScalar(scale))
    o.bead('matte', k === 1 ? 0x30723c : pine, pos, V(0.034, 0.076, 0.014).multiplyScalar(scale), q)
  }
  for (let j = 0; j < 3; j++) {
    const a = (j * tau) / 3
    const pos = p.clone().add(V(0.027 * Math.sin(a), 0.027 * Math.cos(a), 0.026).multiplyScalar(scale))
    o.bead('metal', 0xeb1e2a, pos, 0.026 * scale)
  }
}

function bells(o: Craft, small: boolean) {
  for (const k of [-1, 1]) {
    const rot = turn(-0.22, 0.09, -0.36 * k)
    const base = V(-0.085 * k, 0.012, 0.01 * k)
    o.turned(
      'metal',
      gold,
      base,
      [
        [0.124, -0.114],
        [0.126, -0.104],
        [0.107, -0.071],
        [0.094, -0.044],
        [0.087, 0.051],
        [0.072, 0.081],
        [0.048, 0.106],
        [0.023, 0.114],
        [0, 0.117],
      ],
      rot,
      small ? 10 : 16,
    )
    const foot = base.clone().add(V(0, -0.11, 0).applyQuaternion(rot))
    if (!small) {
      o.turned(
        'metal',
        0x7e471b,
        base,
        [
          [0.001, 0.053],
          [0.062, 0.032],
          [0.075, -0.044],
          [0.119, -0.112],
        ],
        rot,
        12,
      )
      o.pole('metal', brass, base, foot, 0.009)
    }
    o.ring('metal', brass, foot, 0.122, 0.009, rot.clone().multiply(flat), small ? 10 : 16, small ? 3 : 4)
    o.bead('metal', brass, foot, 0.036)
    const cap = base.clone().add(V(0, 0.117, 0).applyQuaternion(rot))
    o.ring('metal', gold, cap, 0.032, 0.009, rot, small ? 6 : 10, small ? 3 : 4)
  }
  holly(o, V(0, 0.14, 0.101), 1.16)
}

function gingerbread(o: Craft) {
  const path = [
    [0.024, 0.243],
    [0.061, 0.227],
    [0.09, 0.194],
    [0.096, 0.154],
    [0.084, 0.121],
    [0.067, 0.098],
    [0.101, 0.092],
    [0.164, 0.118],
    [0.199, 0.115],
    [0.217, 0.086],
    [0.206, 0.046],
    [0.158, 0.016],
    [0.094, 0.005],
    [0.084, -0.043],
    [0.152, -0.148],
    [0.157, -0.186],
    [0.131, -0.217],
    [0.092, -0.221],
    [0.068, -0.207],
    [0, -0.139],
  ]
  const border = [
    ...path,
    ...path
      .slice(0, -1)
      .reverse()
      .map(([x, y]) => [-x, y]),
  ]
  const outline = new Shape()
  border.forEach(([x, y], i) => (i ? outline.lineTo(x, y) : outline.moveTo(x, y)))
  outline.closePath()
  const cookie = new ExtrudeGeometry(outline, {
    depth: 0.054,
    bevelSize: 0.01,
    bevelThickness: 0.012,
    bevelSegments: 2,
    steps: 1,
  })
  o.layer('matte').push(cookie, 0xc27939, V(0, 0, -0.027))
  cookie.dispose()
  for (const k of [-1, 1]) {
    o.bead('matte', 0x2b1c12, V(0.041 * k, 0.184, 0.041), 0.014)
    o.tube(
      'matte',
      0xffefc2,
      [
        V(0.139 * k, 0.106, 0.039),
        V(0.157 * k, 0.086, 0.043),
        V(0.127 * k, 0.06, 0.043),
        V(0.146 * k, 0.02, 0.039),
      ],
      0.011,
      6,
    )
    o.tube(
      'matte',
      0xffefc2,
      [
        V(0.124 * k, -0.112, 0.039),
        V(0.103 * k, -0.144, 0.043),
        V(0.066 * k, -0.13, 0.043),
        V(0.045 * k, -0.172, 0.039),
      ],
      0.011,
      6,
    )
  }
  o.tube('matte', ivory, [V(-0.04, 0.143, 0.039), V(0, 0.117, 0.042), V(0.04, 0.143, 0.039)], 0.009, 7)
  for (let j = 0; j < 3; j++) o.bead('satin', j === 1 ? pine : cranberry, V(0, 0.034 - j * 0.058, 0.041), 0.018)
  o.bead('matte', cranberry, V(0.01, 0.079, 0.055), V(0.116, 0.024, 0.023), turn(0, 0, -0.025))
  o.bead('matte', cranberry, V(0.078, 0.024, 0.059), V(0.023, 0.082, 0.015), turn(0, 0, 0.39))
  o.ring('metal', brass, V(0, 0.264, 0), 0.019, 0.006, undefined, 8, 3)
}

function candyCane(o: Craft) {
  const path = new CatmullRomCurve3([
    V(-0.074, -0.251, 0),
    V(-0.074, 0.024, 0),
    V(-0.074, 0.124, 0),
    V(-0.054, 0.186, 0),
    V(0.004, 0.219, 0),
    V(0.071, 0.202, 0),
    V(0.105, 0.146, 0),
    V(0.109, 0.099, 0),
  ])
  const b = o.layer('satin')
  const N = 28,
    F = 12
  // The cross sections rotate progressively, giving a continuous peppermint spiral.
  for (let i = 0; i <= N; i++) {
    const t = i / N
    const center = path.getPointAt(t)
    const dir = path.getTangentAt(t)
    const left = V(dir.y, -dir.x, 0)
    for (let j = 0; j < F; j++) {
      for (let k = 0; k < 2; k++) {
        const a = ((j + k) * tau) / F + 5 * t * tau
        const n = left.clone().multiplyScalar(Math.cos(a))
        n.z = Math.sin(a)
        const pos = center.clone().addScaledVector(n, 0.038)
        b.at(pos, j < 5 || j === 8 ? 0xd40b21 : 0xfff4dd, n)
      }
      if (i) {
        const p = b.size - 2
        b.quad(p - F * 2, p, p + 1, p - F * 2 + 1)
      }
    }
  }
  o.bead('satin', 0xfff2d9, path.getPoint(0), V(0.038, 0.021, 0.038))
  o.bead('satin', 0xfff2d9, path.getPoint(1), V(0.038, 0.02, 0.038))
  holly(o, V(-0.063, 0.015, 0.048), 0.68)
}

function snowflake(o: Craft, r: number, p: Vector3, icy: boolean, small = false) {
  const light = icy ? 'ice' : 'metal'
  for (let i = 0; i < 6; i++) {
    const a = (i * tau) / 6
    const d = V(Math.sin(a), Math.cos(a), 0)
    const h = V(d.y, -d.x, 0)
    const end = p.clone().addScaledVector(d, r)
    o.pole(light, pearl, p, end, 0.068 * r, 0.032 * r, 5)
    o.bead(light, pearl, end, r * 0.054)
    for (const k of [-1, 1]) {
      for (let j = small ? 1 : 0; j < 2; j++) {
        const start = p.clone().addScaledVector(d, r * (0.23 + j * 0.29))
        const v = start
          .clone()
          .addScaledVector(d, r * 0.228)
          .addScaledVector(h, k * r * (0.21 - j * 0.028))
        o.pole(light, ICE, start, v, r * 0.046, r * 0.024, 4, true)
      }
    }
  }
  o.orb('metal', icy ? pearl : gold, p, V(r * 0.157, r * 0.157, r * 0.109))
}

function facet(o: Craft, f: Finish, a: Vector3, b: Vector3, c: Vector3, ca: Color, cb: Color, cc: Color) {
  const batch = o.layer(f)
  const n = b.clone().sub(a).cross(c.clone().sub(a)).normalize()
  const j = batch.size
  batch.at(a, ca, n)
  batch.at(b, cb, n)
  batch.at(c, cc, n)
  batch.tri(j, j + 1, j + 2)
}

function star(o: Craft, count: number, r: number, lit: boolean, icy = false) {
  const f = lit ? (icy ? 'ice' : 'luminous') : 'metal'
  const nodes: Vector3[] = []
  for (let j = 0; j < count * 2; j++) {
    const a = (j * Math.PI) / count
    const d = r * (j % 2 === 1 ? (count === 5 ? 0.447 : 0.392) : count === 8 && j % 4 === 2 ? 0.73 : 1)
    nodes.push(V(Math.sin(a) * d, Math.cos(a) * d, 0))
  }
  const center = lit ? (icy ? new Color(3.9, 5.5, 6.8) : new Color(5.1, 2.85, 0.44)) : new Color(0xffe5a9)
  const edge = lit ? (icy ? new Color(0.53, 1.18, 1.85) : new Color(1.76, 0.73, 0.042)) : new Color(0xffbc34)
  for (let j = 0; j < nodes.length; j++) {
    const a = nodes[j],
      b = nodes[(j + 1) % nodes.length]
    for (const s of [-1, 1]) {
      const t = V(0, 0, 0.29 * r * s)
      const u = s === 1 ? b : a,
        v = s === 1 ? a : b
      const weight = j % 2 === 0 ? 0.75 : 1.25
      facet(
        o,
        f,
        t,
        u,
        v,
        center.clone().multiplyScalar(weight),
        edge.clone().multiplyScalar(weight),
        edge.clone().multiplyScalar(weight),
      )
      if (lit) {
        const q = turn()
        const aa = u.clone().multiplyScalar(0.891).addScaledVector(t, 0.109)
        const bb = v.clone().multiplyScalar(0.891).addScaledVector(t, 0.109)
        o.pole('metal', icy ? 0xe9f9ff : 0xffcf58, aa, bb, 0.007, 0.007, 5)
        if (j % 2 === 0) o.bead('metal', icy ? pearl : gold, aa, 0.014, q)
      }
    }
    if (lit) {
      o.pole('metal', icy ? 0xbaccea : 0xe19a32, a, b, 0.018, 0.018, 7)
      o.bead('metal', icy ? 0xfdfdff : 0xffc453, a, 0.019)
    }
  }
  if (lit && count === 8) {
    o.ring('metal', gold, origin, r * 0.57, 0.016, undefined, 32, 6)
    for (let i = 0; i < 8; i++) {
      const a = ((i + 0.5) * tau) / 8
      o.bead('luminous', new Color(2.1, 0.94, 0.32), V(r * 0.57 * Math.sin(a), r * 0.57 * Math.cos(a), 0), 0.027)
    }
  }
  if (icy) snowflake(o, r * 0.87, origin, true)
  if (!lit) {
    o.ring('metal', brass, V(0, 0.244, 0), 0.021, 0.006, undefined, 8, 4)
  }
}

function reindeer(o: Craft) {
  const toast = 0xb57239
  // Two lobes, cream muzzle, satin scarf, felt ears and branching antlers.
  o.orb('matte', toast, V(0, 0.012, 0), V(0.167, 0.161, 0.124), undefined, 14, 10)
  o.orb('matte', toast, V(0, -0.154, -0.025), V(0.104, 0.092, 0.083), undefined, 9, 6)
  for (const k of [-1, 1]) {
    const earQ = turn(0.2, 0, -1.1 * k)
    o.orb('matte', toast, V(0.175 * k, 0.085, -0.002), V(0.053, 0.089, 0.031), earQ)
    o.bead('matte', 0xffce92, V(0.174 * k, 0.083, 0.017), V(0.029, 0.064, 0.018), earQ)
    o.orb('metal', 0x211511, V(0.068 * k, 0.043, 0.114), V(0.023, 0.028, 0.016))
    o.bead('matte', ivory, V(0.068 * k + 0.006, 0.053, 0.127), 0.008)
    o.tube(
      'matte',
      0x74442b,
      [V(0.083 * k, 0.106, 0), V(0.12 * k, 0.201, 0), V(0.18 * k, 0.224, 0.004), V(0.185 * k, 0.273, -0.01)],
      0.019,
      8,
      6,
    )
    o.pole('matte', 0x74442b, V(0.119 * k, 0.185, 0), V(0.091 * k, 0.272, 0.011), 0.018, 0.014, 6, true)
    o.bead('matte', 0x74442b, V(0.186 * k, 0.271, -0.01), 0.018)
    o.bead('matte', 0x74442b, V(0.09 * k, 0.269, 0.011), 0.014)
  }
  o.orb('matte', 0xf6cb92, V(0, -0.039, 0.105), V(0.108, 0.077, 0.059))
  o.orb('satin', 0xe81120, V(0, -0.017, 0.16), V(0.053, 0.046, 0.031))
  o.orb('matte', 0xb40b20, V(0, -0.113, 0.015), V(0.129, 0.047, 0.112), turn(0, 0, -0.12))
  o.bead('matte', 0xc51827, V(0.082, -0.178, 0.092), V(0.029, 0.091, 0.024), turn(0, 0, 0.61))
  o.bead('metal', gold, V(-0.026, -0.14, 0.119), 0.029)
}

export function parcel(
  o: Craft,
  w: number,
  h: number,
  d: number,
  wrap: number,
  ribbon: number,
  dotted = false,
  mini = false,
  stacked = false,
) {
  const l = mini ? 0.04 : Math.min(w, h, d) * 0.047
  const r = Math.min(w, d) * 0.151
  const top = h / 2
  o.box(
    dotted ? 'confetti' : 'matte',
    wrap,
    V(0, -0.017 * h, 0),
    V(w * 0.958, h * 0.949, d * 0.957),
    undefined,
    true,
  )
  o.box(dotted ? 'confetti' : 'matte', wrap, V(0, top - h * 0.074, 0), V(w, h * 0.15, d), undefined, !mini)
  o.box('satin', ribbon, V(0, 0, 0), V(r, h * 1.004, d * 1.003))
  o.box('satin', ribbon, V(0, 0.004, 0), V(w * 1.005, h * 1.003, r))
  if (stacked) return
  const s = Math.min(w, d)
  for (const k of [-1, 1]) {
    const pts = [
      V(0.018 * s * k, top + 0.024 * s, 0),
      V(0.14 * s * k, top + 0.161 * s, 0.038 * s),
      V(0.247 * s * k, top + 0.117 * s, 0.044 * s),
      V(0.196 * s * k, top + 0.052 * s, 0.012 * s),
      V(0.016 * s * k, top + 0.026 * s, 0),
    ]
    o.silk('satin', ribbon, pts, r * 0.74, V(0.1, 0.35, 1), V(0, -0.2, 1), undefined, 8)
    if (!mini) {
      o.silk(
        'satin',
        ribbon,
        [
          V(0, top + s * 0.026, 0),
          V(k * 0.12 * s, top + s * 0.052, -0.09 * s),
          V(0.241 * s * k, top + s * 0.022, -0.149 * s),
        ],
        r * 0.63,
        V(0.32, 0, k),
        V(0.5, 0, k),
        undefined,
        4,
      )
    }
  }
  o.bead('satin', ribbon, V(0, top + 0.056 * s, 0), V(r * 0.56, 0.058 * s, l * 0.9 + 0.02))
}

function bandSample(o: Craft, metal: boolean) {
  const points = []
  for (let j = 0; j <= 17; j++) {
    const t = j / 17
    const p = V(t * 1.42 - 0.71, 0.18 * Math.cos(t * tau) - t * 0.24, 0.14 * Math.sin(t * tau))
    points.push(p)
    if (!metal && j % 2 === 0) {
      o.orb(
        'luminous',
        new Color([0xff4b2e, 0xffcb55, 0x46dfd7, 0xf086fc][(j / 2) % 4]).multiplyScalar(2.8),
        p,
        0.074,
      )
    }
  }
  if (metal) o.silk('satin', gold, points, 0.2, V(0.2, 1, 0.5), V(0, 1, -0.5), 0xffeca1, 22)
  else o.tube('metal', brass, points, 0.019, 23)
}

export function makeOrnament(kind: Kind, small = false): Chunk[] {
  const o = new Craft()
  switch (kind) {
    case 'red':
    case 'gold':
    case 'silver':
    case 'crystal':
      bauble(o, kind, small)
      break
    case 'bow':
      bow(o, small)
      break
    case 'bell':
      bells(o, small)
      break
    case 'ginger':
      gingerbread(o)
      break
    case 'cane':
      candyCane(o)
      break
    case 'flake':
      snowflake(o, 0.226, origin, false, small)
      o.ring('metal', gold, V(0, 0.254, 0), 0.019, 0.006, undefined, 8, 4)
      break
    case 'star':
      star(o, 5, 0.225, false)
      break
    case 'deer':
      reindeer(o)
      break
    case 'gift':
      parcel(o, 0.317, 0.283, 0.293, cranberry, gold, false, true)
      break
    case 'lights':
      bandSample(o, false)
      break
    case 'ribbon':
      bandSample(o, true)
      break
    case 'topper':
      star(o, 5, 0.586, true)
      break
    case 'sunburst':
      star(o, 8, 0.606, true)
      break
    case 'iceStar':
      star(o, 6, 0.594, true, true)
      break
  }
  return o.finish()
}
