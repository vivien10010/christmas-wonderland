import { Craft, C, PI, TAU } from './craft'
import { bow, garland, parcel, signboard, star, wreath } from './decor'
import type { VillageLife } from './life'

function mug(a: Craft, life: VillageLife, x: number, y: number, z: number, hot = false) {
  const tone = a.pick([C.rose, C.butter, C.holly])
  a.column('enamel', tone, x, y + 0.09, z, 0.064, 0.172, 0.082, 10)
  a.column('cloth', 0x6f3925, x, y + 0.18, z, 0.066, 0.011, 0.066, 10)
  a.ring('enamel', tone, x + 0.081, y + 0.092, z, 0.046, 0.015, 0, 9)
  a.ring('brass', C.brass, x, y + 0.177, z, 0.078, 0.008, PI / 2, 12)
  for (const s of [-1, 1]) a.box('cloth', C.cream, x + s * 0.027, y + 0.193, z, 0.048, 0.035, 0.042, 0.54 * s)
  if (hot) life.plume(a.world(x, y + 0.188, z), 'cocoa')
}

function cookies(a: Craft, x: number, y: number, z: number) {
  a.column('timber', C.oak, x, y + 0.028, z, 0.217, 0.059, 0.244, 12)
  for (let i = 0; i < 6; i++) {
    const t = (i * TAU) / 6,
      u = x + Math.cos(t) * 0.128,
      v = z + Math.sin(t) * 0.128
    a.ball('cloth', C.honey, u, y + 0.091, v, 0.094, 0.053, 0.083, 1)
    a.box('cloth', C.cream, u, y + 0.141, v, 0.018, 0.01, 0.094, 0.143, 0, 0.23)
    a.box('cloth', C.cream, u, y + 0.141, v, 0.093, 0.011, 0.021, 0.052, 0, 0.23)
  }
}
function gingerPerson(a: Craft, x: number, y: number, z: number) {
  a.ball('cloth', C.honey, x, y + 0.189, z, 0.084, 0.136, 0.037, 1)
  a.ball('cloth', C.honey, x, y + 0.318, z, 0.081, 0.084, 0.047, 1)
  for (const s of [-1, 1]) {
    a.ball('cloth', C.honey, x + s * 0.053, y + 0.058, z, 0.045, 0.096, 0.031, 1, s * 0.346)
    a.ball('cloth', C.honey, x + s * 0.081, y + 0.216, z, 0.091, 0.038, 0.031, 1, s * 0.234)
    a.light(x + s * 0.03, y + 0.334, z + 0.046, 0.008, C.butter, 1.52)
    a.ball('cloth', C.ruby, x, y + 0.19 + s * 0.032, z + 0.038, 0.013, 0.013, 0.013, 0)
  }
}
function cocoaTap(a: Craft, x: number, y: number, z: number) {
  a.column('brass', C.oldBrass, x, y + 0.056, z, 0.167, 0.11, 0.131, 12)
  a.column('brass', 0xd9874f, x, y + 0.275, z, 0.174, 0.362, 0.197, 12)
  a.column('brass', C.brass, x, y + 0.472, z, 0.202, 0.059, 0.116, 12)
  a.ball('brass', C.brass, x, y + 0.513, z, 0.041)
  a.beam('brass', C.brass, [x, y + 0.164, z + 0.144], [x, y + 0.164, z + 0.264], 0.026, 0.026, 6)
  a.beam('brass', C.brass, [x, y + 0.164, z + 0.24], [x, y + 0.114, z + 0.248], 0.022, 0.022, 6)
}
function kiosk(
  a: Craft,
  life: VillageLife,
  x: number,
  z: number,
  yaw: number,
  type: 'cocoa' | 'treats' | 'garlands',
) {
  a.block(
    x,
    0,
    z,
    yaw,
    () => {
      a.phase = a.rand(0.04, 0.95)
      const w = type === 'treats' ? 2.139 : 2.281,
        d = 1.242
      const ox = w * 0.5,
        oz = d * 0.5
      const trim = type === 'treats' ? C.holly : C.rose
      a.stamp(0, 0, w * 1.976, d * 2.718, 0.689)
      a.pool(0, 0.933, 3.882, 2.737, 0.521)
      a.box('timber', C.wood, 0, 0.099, 0, w + 0.123, 0.209, d + 0.139)
      for (let i = 0; i < 8; i++) {
        const h = i === 7 ? 0.139 : 0.103
        a.box('timber', i % 2 ? C.cedar : C.oak, 0, 0.181 + i * 0.108, 0.5, w - 0.056, h, 0.127)
      }
      a.box('timber', C.wood, 0, 0.576, 0.548, w - 0.141, 0.663, 0.051)
      for (let i = 0; i < 9; i++)
        a.box('timber', i % 2 ? C.oak : C.cedar, ((i - 4) * w) / 9, 0.545, 0.583, w / 9 - 0.009, 0.645, 0.044)
      a.box('timber', C.blackwood, 0, 0.921, 0.486, w + 0.135, 0.082, 0.554)
      a.box('timber', C.honey, 0, 0.964, 0.48, w + 0.162, 0.042, 0.574)
      a.snow(0, 0.983, 0.742, w + 0.176, 0.071, 0.123, 0)
      a.box('timber', C.wood, 0, 1.078, -oz + 0.045, w - 0.096, 1.91, 0.112)
      // Passengers descending behind the gift stall see the service windows
      // and their Christmas wreath at eye level.
      a.block(0, 0, -oz - 0.016, PI, () => {
        for (const side of [-1, 1]) {
          const u = side * w * 0.263
          a.box('timber', C.oak, side * (ox - 0.073), 1.081, 0.012, 0.117, 1.914, 0.096)
          a.box('timber', C.blackwood, u, 1.283, 0.053, 0.623, 0.847, 0.084)
          a.box('timber', C.honey, u, 1.282, 0.094, 0.534, 0.772, 0.061)
          a.glass(u, 1.277, 0.132, 0.459, 0.691, 0xffb058, 1.842)
          a.box('timber', C.wood, u, 1.282, 0.142, 0.032, 0.702, 0.028)
          a.box('timber', C.wood, u, 1.321, 0.142, 0.471, 0.031, 0.027)
          a.box('timber', C.cedar, u, 0.842, 0.12, 0.693, 0.085, 0.201)
          a.snow(u, 0.905, 0.172, 0.733, 0.073, 0.152, 0)
          a.pool(u, 0.212, 1.821, 1.522, 0.275)
          a.beam('timber', C.oak, [side * (ox - 0.131), 0.262, 0.06], [side * 0.048, 0.691, 0.06], 0.092, 0.078)
          a.ball('snow', C.snow, side * (ox - 0.14), 0.087, 0.041, 0.328, 0.141, 0.259)
        }
        a.box('timber', C.oak, 0, 0.717, 0.051, w - 0.058, 0.085, 0.081)
        a.box('timber', C.cedar, 0, 0.252, 0.051, w, 0.116, 0.077)
        a.box('timber', C.oak, 0, 1.86, 0.061, w, 0.106, 0.078)
        wreath(a, 0, 1.409, 0.151, 0.254)
        garland(a, 0, 0.698, 0.121, w - 0.137, 0.187, 11)
      })
      for (let j = 0; j < 2; j++) {
        const y = 1.117 + j * 0.429
        a.box('timber', C.oak, 0, y, -oz + 0.174, w - 0.076, 0.068, 0.243)
        for (let i = 0; i < 7; i++) {
          const u = (i - 3) * w * 0.116,
            h = a.rand(0.108, 0.216)
          const tone = a.pick([C.ruby, C.cream, C.holly, C.honey, C.copper, C.rose])
          a.column('enamel', tone, u, y + h * 0.5 + 0.041, -oz + 0.193, 0.07, h, 0.065, 7)
          a.column('brass', C.brass, u, y + h + 0.063, -oz + 0.193, 0.067, 0.036, 0.071, 7)
          a.box('cloth', C.butter, u, y + 0.129, -oz + 0.251, 0.076, 0.072, 0.016)
        }
      }
      for (const s of [-1, 1]) {
        a.box('timber', C.cedar, s * (ox - 0.042), 0.54, -0.043, 0.108, 0.796, d - 0.038)
        a.box('timber', C.wood, s * (ox - 0.042), 0.961, 0.041, 0.144, 0.073, d + 0.062)
        a.block(s * ox, 0, 0, s * PI * 0.5, () => {
          a.box('timber', C.oak, 0, 0.231, 0.02, d, 0.073, 0.076)
          for (const j of [-1, 1]) {
            a.box('timber', C.wood, j * (oz - 0.061), 0.572, 0.041, 0.089, 0.798, 0.085)
            a.beam('timber', C.oak, [j * 0.446, 0.269, 0.069], [-j * 0.446, 0.899, 0.069], 0.062, 0.065)
          }
          star(a, 0, 0.589, 0.128, 0.127)
        })
        for (const j of [-1, 1]) {
          const u = s * (ox - 0.086),
            v = j * (oz - 0.065)
          a.box('timber', C.blackwood, u, 1.198, v, 0.121, 2.421, 0.121)
          a.box('timber', C.honey, u, 1.998, v, 0.163, 0.121, 0.163)
          a.beam('timber', C.wood, [u, 1.773, v], [u - s * 0.332, 2.183, v], 0.077, 0.077)
          if (j > 0) for (let l = 0; l < 5; l++) a.light(u, 1.109 + l * 0.168, v + 0.072, 0.029, C.sun, 3)
        }
        a.snow(s * ox, 0.084, 0.4, 0.362, 0.238, 0.906, 0)
      }
      // The fabric runs over the ridge, with scalloped hems below the drifts.
      const stripes = 11,
        width = (w + 0.409) / stripes
      for (const s of [-1, 1]) {
        a.block(
          0,
          2.372,
          s * 0.428,
          0,
          () => {
            for (let j = 0; j < stripes; j++) {
              const u = (j - (stripes - 1) / 2) * width
              const tone = j % 2 ? C.cream : trim
              a.box('cloth', tone, u, 0, 0, width + 0.001, 0.112, 1.013)
              a.box('cloth', tone, u, -0.083, s * 0.463, width, 0.18, 0.063)
              a.ball('cloth', tone, u, -0.167, s * 0.461, width * 0.496, 0.092, 0.042, 1)
            }
            a.snow(0, 0.102, -s * 0.092, w + 0.509, 0.164, 0.923, 1)
          },
          s * 0.427,
        )
        garland(a, 0, 2.035, s * 0.843, w + 0.208, 0.147, 14, false)
      }
      signboard(a, 0, 2.367, 0.777, 1.497, 0.337, type)
      for (const s of [-1, 1]) {
        a.beam('brass', C.oldBrass, [s * 0.59, 2.317, 0.745], [s * 0.59, 2.709, -0.011], 0.023, 0.023, 6)
        bow(a, s * (ox - 0.049), 1.934, 0.872, 0.132)
      }
      garland(a, 0, 0.897, 0.717, w - 0.067, 0.153, 13)
      wreath(a, 0, 0.527, 0.709, 0.229)
      if (type === 'cocoa') {
        cocoaTap(a, -0.739, 0.993, 0.388)
        for (let i = 0; i < 3; i++) mug(a, life, -0.314 + 0.268 * i, 0.994, 0.494, i !== 1)
        cookies(a, 0.658, 0.993, 0.476)
        signboard(a, -0.69, 0.536, 0.678, 0.621, 0.162, 'menu', false)
      } else if (type === 'treats') {
        cookies(a, -0.673, 0.991, 0.48)
        cookies(a, 0.648, 0.991, 0.492)
        for (const s of [-1, 1]) gingerPerson(a, s * 0.211, 1.013, 0.502)
      } else {
        for (let i = 0; i < 5; i++)
          parcel(a, (i - 2) * 0.379, 0.993, 0.419, 0.284, a.rand(0.213, 0.363), 0.319, a.rand(-0.19, 0.19))
        for (const s of [-1, 1]) star(a, s * 0.544, 1.643, 0.631, 0.147)
      }
    },
    0,
    0,
    type === 'treats' ? 0.947 : 1,
  )
}

export function market(a: Craft, life: VillageLife) {
  kiosk(a, life, -5.161, 1.551, -0.114, 'cocoa')
  kiosk(a, life, -9.142, 3.666, 0.212, 'treats')
  kiosk(a, life, 5.936, -2.321, -0.242, 'garlands')
}
