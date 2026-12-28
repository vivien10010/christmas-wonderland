import { Craft, C, PI, TAU, surface, type Point } from './craft'
import { garland } from './decor'

const centerX = 7.2,
  centerZ = 2
const shore = (angle: number, radius: number, y: number): Point => {
  const l =
    1 + 0.046 * Math.cos(angle * 3 + 0.33) + 0.031 * Math.sin(angle * 5) + 0.023 * Math.cos(angle * 9 - 0.41)
  return [3.197 * radius * l * Math.cos(angle), y, 2.17 * radius * l * Math.sin(angle)]
}
function ice(a: Craft) {
  const n = 104
  const verts: Point[] = [[0, 0.068, 0]],
    tri: number[] = []
  for (let i = 0; i < n; i++) {
    const t = (i / n) * TAU
    verts.push(shore(t, 1.057, 0.064 + 0.001 * Math.sin(4 * t)))
    tri.push(0, 1 + ((i + 1) % n), 1 + i)
  }
  const disk = surface(verts, tri)
  a.put('floe', 0x779fbb, disk, 0, 0, 0)
  disk.dispose()

  const rim: Point[] = [],
    f: number[] = []
  const profile = [
    [0.923, 0.042],
    [0.945, 0.099],
    [0.988, 0.162],
    [1.035, 0.189],
    [1.091, 0.126],
    [1.183, -0.045],
  ]
  for (let j = 0; j < profile.length; j++) {
    const [radius, y] = profile[j]
    for (let i = 0; i < n; i++) {
      const t = (i / n) * TAU
      const h = y * (1 + 0.22 * Math.cos(7 * t) + 0.11 * Math.sin(19 * t)) + a.rand(-0.013, 0.013)
      rim.push(shore(t, radius, h))
      if (j > 0) {
        const k = (j - 1) * n + i,
          next = (j - 1) * n + ((i + 1) % n)
        f.push(k, next, k + n, next, next + n, k + n)
      }
    }
  }
  const bank = surface(rim, f)
  a.put('snow', C.snow, bank, 0, 0, 0)
  bank.dispose()
  for (let i = 0; i < 21; i++) {
    const t = a.rand(0, TAU),
      [x, y, z] = shore(t, 1.077, 0.103)
    a.ball(
      'snow',
      i % 4 ? C.snow : C.snowBlue,
      x,
      y,
      z,
      a.rand(0.241, 0.472),
      a.rand(0.093, 0.166),
      a.rand(0.206, 0.363),
      1,
    )
  }
  // The thin arcs are pairs of blade marks. Heights differ by millimetres to avoid coplanar shimmer.
  for (let j = 0; j < 10; j++) {
    const x = a.rand(-1.454, 1.473),
      z = a.rand(-0.722, 0.615)
    const r = a.rand(0.37, 0.895),
      start = a.rand(0, TAU),
      len = a.rand(1.449, 4.534)
    for (let side = 0; side < (j % 3 === 0 ? 2 : 1); side++) {
      const strip: Point[] = [],
        face: number[] = []
      for (let i = 0; i <= 18; i++) {
        const t = start + (len * i) / 18,
          w = 0.00021 + 0.008 * Math.sin((i / 18) * PI)
        for (const sign of [-1, 1]) {
          const reach = r + side * 0.072 + w * sign
          strip.push([x + reach * Math.cos(t), 0.071 + j * 0.0002, z + reach * Math.sin(t)])
        }
        if (i) {
          const k = (i - 1) * 2
          face.push(k, k + 2, k + 1, k + 2, k + 3, k + 1)
        }
      }
      const gouge = surface(strip, face)
      a.put('ice', 0xb0d1e8, gouge, 0, 0, 0)
      gouge.dispose()
    }
  }
  for (let i = 0; i < 66; i++) {
    const t = a.rand(0, TAU),
      [x, y, z] = shore(t, a.rand(0.681, 0.948), 0.073)
    a.ball('snow', 0xcbe2f2, x, y, z, 0.033, 0.006, 0.017, -1)
  }
}
function bridge(a: Craft) {
  const len = 5.422,
    x0 = -len * 0.5,
    width = 0.982
  const arch = (x: number) => 0.103 + 0.438 * Math.max(0, 1 - (x / (len * 0.5)) ** 2)
  const count = 28
  a.block(0, 0, -1.858, 0.028, () => {
    for (let i = 0; i < count; i++) {
      const x = x0 + (len / count) * (i + 0.5),
        y = arch(x),
        angle = Math.atan(-x * 0.116)
      a.box('timber', i % 3 ? C.oak : C.cedar, x, y, 0, len / count - 0.007, 0.117, width + 0.161, angle)
      for (const s of [-1, 1]) {
        a.ball('brass', C.oldBrass, x, y + 0.069, s * 0.374, 0.014, 0.008, 0.014, -1)
        a.box(
          'timber',
          C.blackwood,
          x,
          y - 0.091,
          s * (width * 0.5 - 0.103),
          len / count + 0.012,
          0.168,
          0.125,
          angle,
        )
        a.ball('snow', C.snow, x, y + 0.072, s * width * 0.506, 0.153, 0.041, 0.079, 0)
      }
    }
    for (const s of [-1, 1]) {
      const z = width * 0.467 * s
      const posts = 6
      for (let i = 0; i <= posts; i++) {
        const u = x0 + (len * i) / posts,
          y = arch(u)
        a.box('timber', C.rose, u, y + 0.277, z, 0.121, 0.785, 0.123)
        a.box('brass', C.oldBrass, u, y + 0.621, z, 0.163, 0.051, 0.164)
        a.ball('snow', C.snow, u, y + 0.691, z, 0.101, 0.077, 0.107, 1)
        if (i === 0) continue
        const px = x0 + (len * (i - 1)) / posts,
          py = arch(px)
        const span = Math.hypot(u - px, y - py),
          angle = Math.atan2(y - py, u - px)
        a.stage((px + u) * 0.5, (y + py) * 0.5, z, angle, () => {
          a.box('timber', C.rose, 0, 0.568, 0, span + 0.072, 0.09, 0.084)
          a.box('timber', C.wood, 0, 0.227, 0, span + 0.049, 0.061, 0.068)
          a.snow(0, 0.628, 0, span + 0.022, 0.088, 0.134, 0)
          for (const t of [-1, 1]) a.box('timber', C.wood, t * 0.149, 0.397, 0, 0.051, 0.35, 0.061)
          garland(a, 0, 0.539, 0.075 * s, span, 0.193, 5, false)
        })
        if (s > 0 && i < 6) a.pool(u, 0.715, 0.716, 1.234, 0.105, 0.082)
      }
    }
    for (const s of [-1, 1]) {
      a.box('timber', C.blackwood, s * 1.76, 0.146, 0, 0.249, 0.389, 0.919)
      a.stamp(s * 1.76, 0, 0.936, 1.68, 0.58, 0.075)
      a.ball('snow', C.snow, s * 2.644, 0.047, 0, 0.621, 0.144, 0.721)
    }
    a.stamp(0, 0, 6.469, 2.359, 0.519, 0.076)
  })
}

export function lake(a: Craft) {
  a.block(centerX, 0, centerZ, 0, () => {
    a.phase = 0.693
    ice(a)
    bridge(a)
  })
}
