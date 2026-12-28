import { C, Craft, PI, TAU, surface, type Point } from './craft'

/** Bevelled, folded five-point star facing local +Z. */
const starMesh = (() => {
  const v: Point[] = [
      [0, 0, 0.32],
      [0, 0, -0.18],
    ],
    f: number[] = []
  for (let i = 0; i < 10; i++) {
    const a = (i * PI) / 5,
      r = i % 2 ? 0.473 : 1
    v.push([-r * Math.sin(a), r * Math.cos(a), 0])
    f.push(0, 2 + i, 2 + ((i + 1) % 10), 1, 2 + ((i + 1) % 10), 2 + i)
  }
  return surface(v, f).toNonIndexed()
})()
starMesh.computeVertexNormals()

// The shallow ridge across this blade catches the warm lamp on one side
// and the blue moon on the other. The serrated margin is geometry.
const blade = (() => {
  const points: Point[] = [],
    tri: number[] = []
  const widths = [0.015, 0.217, 0.148, 0.304, 0.189, 0.277, 0.143, 0.173, 0.004]
  for (let i = 0; i < widths.length; i++) {
    const y = i / (widths.length - 1),
      w = widths[i],
      h = 0.107 * Math.sin(y * PI)
    points.push([-w, y, h * 0.32], [0, y, h + 0.011], [w, y, h * 0.32])
    if (i > 0)
      for (const q of [0, 1]) {
        const k = (i - 1) * 3 + q
        tri.push(k, k + 1, k + 3, k + 1, k + 4, k + 3)
      }
  }
  return surface(points, tri)
})()
export function holly(a: Craft, x: number, y: number, z: number, len: number, roll: number, bright = false) {
  a.stage(x, y, z, roll, () => a.put('cloth', bright ? 0x32704b : 0x16543e, blade, 0, 0, 0, len, len, len))
}

export function star(a: Craft, x: number, y: number, z: number, r: number, gold = true) {
  a.put(
    gold ? 'brass' : 'illuminated',
    gold ? C.brass : C.sun,
    starMesh,
    x,
    y,
    z,
    r,
    r,
    r,
    undefined,
    gold ? 1.25 : 2.8,
  )
}
export function bow(a: Craft, x: number, y: number, z: number, size: number, color = C.ruby) {
  a.block(
    x,
    y,
    z,
    0,
    () => {
      for (const s of [-1, 1]) {
        a.ball('cloth', color, 0.45 * s, 0.08, 0, 0.53, 0.36, 0.165, 1, s * 0.24)
        a.ball('cloth', 0x9c142b, 0.45 * s, 0.036, 0.066, 0.36, 0.143, 0.139, 0, s * 0.19)
        a.box('cloth', color, 0.255 * s, -0.43, -0.065, 0.24, 1.02, 0.07, s * 0.41)
      }
      a.ball('cloth', color, 0, 0, 0.134, 0.221, 0.218, 0.18, 1)
    },
    0,
    0,
    size,
  )
}
export function wreath(a: Craft, x: number, y: number, z: number, r: number) {
  a.ring('cloth', C.holly, x, y, z, r * 0.78, r * 0.187, 0, 16)
  for (let i = 0; i < 18; i++) {
    const t = (TAU * i) / 18,
      u = x + Math.cos(t) * r * 0.785,
      v = y + Math.sin(t) * r * 0.785
    a.ball('cloth', i % 2 ? C.holly : C.spruce, u, v, z + 0.1 * r, 0.22 * r, 0.32 * r, 0.15 * r, 0, t - 0.41)
    if (i % 3 === 1) a.ball('enamel', C.ruby, u, v, z + 0.24 * r, 0.12 * r, 0.12 * r, 0.12 * r, 0)
    if (i % 3 === 0) a.light(u, v, z + 0.222 * r, 0.077 * r, C.sun, 2.75)
  }
  bow(a, x, y + r * 0.67, z + r * 0.24, r * 0.55)
}
export function garland(
  a: Craft,
  x: number,
  y: number,
  z: number,
  width: number,
  sag = 0.19,
  count = 12,
  leaves = true,
) {
  const pts: Point[] = []
  for (let i = 0; i <= count; i++) {
    const t = i / count,
      u = x + width * (t - 0.5),
      v = y - sag * Math.sin(t * PI)
    pts.push([u, v, z])
    if (leaves)
      a.ball(
        'cloth',
        i % 2 ? C.holly : C.spruce,
        u,
        v,
        z,
        (width / count) * 0.91,
        0.083,
        0.074,
        0,
        -0.43 * Math.cos(t * PI),
      )
    if (i === 0 || i === count) continue
    if (leaves && i % 3 === 0) a.ball('enamel', C.ruby, u, v - 0.013, z + 0.072, 0.05, 0.047, 0.047, 0)
    else
      a.light(
        u,
        v - (leaves ? 0.061 : 0.043),
        z + (leaves ? 0.063 : 0),
        leaves ? 0.037 : 0.034,
        i % 3 ? 0xffca75 : 0xffebae,
        4,
      )
  }
  a.wire('cloth', leaves ? C.holly : C.blackwood, pts, leaves ? 0.041 : 0.012, 5)
}
export function parcel(a: Craft, x: number, y: number, z: number, w: number, h: number, d: number, angle = 0) {
  const [paper, ribbon] = a.pick([
    [C.rose, C.brass],
    [C.holly, C.butter],
    [C.honey, C.ruby],
    [C.cream, C.rose],
    [0x2f596d, C.brass],
  ])
  a.block(x, y, z, angle, () => {
    a.box('cloth', paper, 0, h * 0.5, 0, w, h, d)
    a.box('cloth', paper, 0, h * 0.912, 0, w + 0.016, h * 0.2, d + 0.016)
    a.box('enamel', ribbon, 0, h * 0.5, 0, w * 0.17, h + 0.025, d + 0.023)
    a.box('enamel', ribbon, 0, h * 0.5, 0, w + 0.023, h + 0.024, d * 0.17)
    for (const s of [-1, 1])
      a.ball('enamel', ribbon, s * w * 0.119, h + 0.041, 0, w * 0.15, h * 0.096, d * 0.069, 0, s * 0.37)
  })
}
export function signboard(
  a: Craft,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  letter: string,
  snow = true,
) {
  a.box('timber', C.blackwood, x, y, z, w + 0.079, h + 0.074, 0.115)
  a.box('brass', C.oldBrass, x, y, z + 0.047, w + 0.042, h + 0.042, 0.043)
  a.sign(x, y, z + 0.073, w, h, letter)
  if (snow) a.snow(x, y + h * 0.5 + 0.049, z, w + 0.121, 0.096, 0.177, 0)
}
/** A curved double-paling fence run, following an arbitrary XZ path. */
export function fence(a: Craft, path: [number, number][], height = 0.62, glow = false) {
  for (let i = 0; i < path.length; i++) {
    const [x, z] = path[i]
    a.box('timber', C.wood, x, height * 0.47, z, 0.123, height + 0.04, 0.123)
    a.box('timber', C.cedar, x, height - 0.04, z, 0.161, 0.086, 0.161)
    a.ball('snow', C.snow, x, height + 0.018, z, 0.106, 0.066, 0.106)
    if (i === 0) continue
    const [px, pz] = path[i - 1],
      w = Math.hypot(x - px, z - pz)
    a.block((x + px) / 2, 0, (z + pz) / 2, Math.atan2(pz - z, x - px), () => {
      for (const y of [0.21 * height, 0.77 * height]) a.box('timber', C.oak, 0, y, 0, w - 0.08, 0.085, 0.076)
      a.snow(0, height * 0.77 + 0.054, 0, w - 0.024, 0.075, 0.13, 0)
      for (const s of [-1, 1])
        a.box('timber', C.wood, w * 0.19 * s, height * 0.45, 0.048, 0.074, height * 0.75, 0.044)
      if (glow) garland(a, 0, height * 0.8, 0.091, w, 0.148, 5, false)
      a.stamp(0, 0, w * 1.35, 0.67, 0.27)
    })
  }
}
