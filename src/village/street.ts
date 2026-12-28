import type { Group } from 'three'
import type { VillageLife } from './life'
import { Craft, C, PI, TAU, surface, type Point } from './craft'
import { bow, fence, holly, parcel, signboard, star } from './decor'

function lantern(a: Craft, x: number, z: number, scale = 1, yaw = 0, festoon = true) {
  a.block(
    x,
    0,
    z,
    yaw,
    () => {
      a.phase = a.rand(0.01, 0.978)
      a.pool(0, 0, 3.957, 3.661, 1.09, 0.034, 0xffb34f)
      a.pool(0.025, 0.027, 2.137, 2.115, 0.73, 0.038, 0xffbd58)
      a.stamp(0, 0, 1.096, 1.083, 0.721, 0.044)
      // Turned cast iron base and gilt collars.
      a.column('enamel', C.rail, 0, 0.079, 0, 0.241, 0.192, 0.236, 10)
      a.column('brass', C.oldBrass, 0, 0.182, 0, 0.222, 0.042, 0.221, 10)
      a.column('enamel', C.rail, 0, 0.267, 0, 0.211, 0.141, 0.131, 12)
      a.column('enamel', C.rail, 0, 0.541, 0, 0.128, 0.444, 0.089, 12)
      a.column('brass', C.oldBrass, 0, 0.753, 0, 0.118, 0.066, 0.11, 12)
      a.column('enamel', C.rail, 0, 1.391, 0, 0.074, 1.241, 0.048, 12)
      a.column('enamel', C.rail, 0, 1.944, 0, 0.077, 0.222, 0.133, 12)
      for (const y of [0.875, 1.649, 1.866, 1.983])
        a.column('brass', C.brass, 0, y, 0, y > 1.86 ? 0.117 : 0.08, 0.038, y > 1.86 ? 0.127 : 0.082, 12)
      // Eight sloping panes set into brass mullions, below a scalloped snowy cap.
      a.column('enamel', C.rail, 0, 2.081, 0, 0.113, 0.151, 0.251, 8)
      a.column('brass', C.brass, 0, 2.153, 0, 0.271, 0.046, 0.271, 8)
      a.column('illuminated', 0xffbf63, 0, 2.454, 0, 0.204, 0.572, 0.289, 8, 0, 0, 2.915)
      for (let i = 0; i < 8; i++) {
        const t = (TAU * i) / 8 + PI / 8,
          cx = Math.cos(t),
          sx = Math.sin(t)
        a.beam('enamel', C.rail, [cx * 0.207, 2.159, sx * 0.207], [cx * 0.302, 2.741, sx * 0.302], 0.014, 0.014, 6)
        a.ball('brass', C.brass, cx * 0.307, 2.779, sx * 0.307, 0.028, 0.048, 0.028, 0)
      }
      a.column('enamel', C.rail, 0, 2.731, 0, 0.319, 0.068, 0.321, 8)
      a.column('brass', C.brass, 0, 2.786, 0, 0.343, 0.053, 0.344, 8)
      a.column('enamel', C.rail, 0, 2.906, 0, 0.351, 0.213, 0.106, 8)
      a.column('snow', C.snow, 0, 2.962, 0, 0.369, 0.199, 0.113, 8)
      a.ball('snow', C.snow, 0, 3.031, 0, 0.146, 0.087, 0.153, 1)
      a.column('brass', C.brass, 0, 3.128, 0, 0.045, 0.143, 0.032, 8)
      a.ball('brass', C.brass, 0, 3.191, 0, 0.058, 0.084, 0.058, 1)
      // Outward curls below the lamp frame.
      for (const s of [-1, 1]) {
        const p: Point[] = []
        for (let i = 0; i <= 12; i++) {
          const t = -PI / 2 + i * 0.351
          p.push([s * (0.167 + 0.099 * Math.cos(t)), 1.988 + 0.111 * Math.sin(t), 0])
        }
        a.wire('enamel', C.rail, p, 0.017)
        a.beam('enamel', C.rail, [0.38 * s, 1.919, 0], [0.061 * s, 1.872, 0], 0.029, 0.029, 6)
        a.ball('brass', C.brass, 0.38 * s, 1.919, 0, 0.042, 0.053, 0.042, 1)
        if (festoon) {
          a.beam('brass', C.brass, [s * 0.344, 1.894, 0], [s * 0.344, 1.734, 0], 0.007, 0.007, 5)
          a.ball('enamel', C.ruby, s * 0.344, 1.667, 0, 0.09, 0.106, 0.09)
        }
      }
      if (festoon) {
        for (let i = 0; i < 9; i++) {
          const t = (i / 8) * PI * 1.65
          a.block(0, 1.391 + i * 0.054, 0, t, () => {
            a.ball('cloth', i % 2 ? C.spruce : C.holly, 0, 0, 0.092, 0.086, 0.104, 0.076, 1)
            holly(a, 0, 0.081, 0.142, 0.194, PI + 0.662, !!(i % 2))
            holly(a, 0, 0.073, 0.141, 0.218, PI - 0.561, !(i % 2))
            if (i % 3 === 0) a.ball('enamel', C.ruby, 0.016, 0.035, 0.169, 0.034)
          })
        }
        bow(a, 0, 1.765, 0.122, 0.198)
      }
      a.ball('snow', C.snow, -0.136, 0.084, 0.066, 0.347, 0.136, 0.25)
    },
    0,
    0,
    scale,
  )
}

function bench(a: Craft, x: number, z: number, yaw: number) {
  a.block(x, 0, z, yaw, () => {
    a.stamp(0, 0.023, 2.744, 1.221, 0.637)
    for (const s of [-1, 1]) {
      const u = s * 0.673
      for (const j of [-1, 1]) {
        a.beam('enamel', C.rail, [u, 0.427, j * 0.131], [u, 0.021, j * 0.242], 0.043, 0.043, 8)
        a.ball('enamel', C.rail, u, 0.041, j * 0.242, 0.077, 0.037, 0.072, 1)
      }
      a.beam('enamel', C.rail, [u, 0.362, -0.162], [u, 0.981, -0.348], 0.034, 0.034, 7)
      a.box('enamel', C.rail, u, 0.369, 0, 0.081, 0.067, 0.571)
      a.block(u, 0, 0, PI / 2, () => {
        a.ring('enamel', C.rail, 0, 0.525, 0, 0.169, 0.025, 0, 13, 0, PI * 1.47)
        a.box('timber', C.oak, 0, 0.704, 0, 0.432, 0.051, 0.096)
        a.snow(0, 0.742, 0, 0.486, 0.056, 0.136, 0)
      })
    }
    for (let i = 0; i < 4; i++) a.box('timber', C.oak, 0, 0.436, -0.184 + i * 0.119, 1.701, 0.067, 0.111)
    for (let i = 0; i < 3; i++) {
      a.box(
        'timber',
        i % 2 ? C.cedar : C.oak,
        0,
        0.557 + i * 0.146,
        -0.204 - i * 0.045,
        1.693,
        0.128,
        0.061,
        0,
        -0.234,
      )
      for (const s of [-1, 1])
        a.ball('brass', C.oldBrass, s * 0.674, 0.557 + i * 0.146, -0.164 - i * 0.045, 0.02, 0.02, 0.016, 0)
    }
    a.snow(0, 0.969, -0.333, 1.773, 0.137, 0.191, 1)
    a.snow(-0.321, 0.489, -0.07, 1.047, 0.122, 0.394, 0)
    a.snow(0.501, 0.475, -0.073, 0.635, 0.078, 0.251, 0)
    parcel(a, 0.475, 0.493, 0.069, 0.269, 0.251, 0.281, 0.182)
    a.ball('snow', C.snow, -0.738, 0.077, -0.085, 0.307, 0.126, 0.33)
  })
}

function postbox(a: Craft, x: number, z: number, yaw: number) {
  a.block(x, 0, z, yaw, () => {
    a.stamp(0, 0, 1.197, 1.128, 0.678)
    a.column('enamel', C.rail, 0, 0.105, 0, 0.262, 0.244, 0.25, 20)
    a.column('enamel', C.rose, 0, 0.67, 0, 0.224, 0.932, 0.226, 24)
    for (const y of [0.254, 0.969, 1.078]) a.column('brass', C.brass, 0, y, 0, 0.236, 0.037, 0.236, 20)
    a.column('enamel', C.ruby, 0, 1.149, 0, 0.271, 0.127, 0.278, 20)
    a.column('enamel', C.rose, 0, 1.246, 0, 0.304, 0.096, 0.148, 20)
    a.ball('snow', C.snow, 0, 1.291, 0, 0.311, 0.131, 0.306, 2)
    a.box('brass', C.brass, 0, 0.897, 0.227, 0.332, 0.13, 0.052)
    a.box('enamel', C.coal, 0, 0.894, 0.253, 0.294, 0.068, 0.034)
    a.box('enamel', C.ruby, 0, 0.984, 0.254, 0.389, 0.044, 0.168, 0, 0.252)
    a.snow(0, 1.012, 0.237, 0.377, 0.063, 0.131, 0)
    a.sign(0, 0.704, 0.232, 0.264, 0.091, 'mail')
    star(a, 0, 0.51, 0.224, 0.101)
    a.box('cloth', C.cream, 0.043, 0.872, 0.307, 0.201, 0.021, 0.192, 0.019, 0.206, 0.197)
    a.ball('snow', C.snow, 0.167, 0.063, 0.06, 0.251, 0.127, 0.264)
  })
}

function arrows(a: Craft, x: number, z: number, yaw: number) {
  a.block(x, 0, z, yaw, () => {
    a.stamp(0, 0, 0.878, 0.846, 0.629)
    a.box('timber', C.wood, 0, 0.951, 0, 0.135, 1.998, 0.131)
    a.ball('snow', C.snow, 0, 1.968, 0, 0.096, 0.067, 0.094)
    for (const [i, id] of ['lake', 'station', 'north'].entries()) {
      const s = i === 1 ? -1 : 1,
        y = 0.924 + i * 0.374
      a.stage(0, y, 0, i === 0 ? 0.041 : -0.052, () => {
        const u = s * 0.14
        signboard(a, u, 0, 0.111, 1.014, 0.222, id)
        const tip = surface(
          [
            [0.51, -0.151, 0.168],
            [0.753, 0, 0.168],
            [0.51, 0.151, 0.168],
          ],
          [0, 1, 2],
        )
        a.put('timber', id === 'north' ? C.rose : i === 1 ? C.holly : C.oak, tip, u, 0, 0, s, 1, 1)
        tip.dispose()
        a.box('timber', C.wood, u + s * 0.547, 0, 0.117, 0.182, 0.18, 0.098, PI / 4)
        a.ball('brass', C.oldBrass, u - s * 0.438, 0, 0.194, 0.031, 0.031, 0.016, 0)
      })
    }
    a.ball('snow', C.snow, 0, 0.068, 0, 0.321, 0.127, 0.299)
  })
}

/** Snowman with wool scarf, coal freckles, a velvet top hat and mittened twig arms. */
function snowman(a: Craft, root: Group, life: VillageLife) {
  a.block(-5.348, 0, 4.869, 0.246, () => {
    a.stamp(0, 0.04, 1.862, 1.201, 0.649)
    a.ball('snow', C.snowBlue, 0, 0.091, 0, 0.703, 0.168, 0.563, 2)
    a.ball('snow', C.snow, 0, 0.431, 0, 0.511, 0.488, 0.474, 2)
    a.ball('snow', C.snow, -0.014, 1.014, 0, 0.394, 0.402, 0.377, 2)
    for (let i = 0; i < 3; i++) {
      const y = 0.784 + i * 0.184,
        z = 0.378 * Math.sqrt(1 - ((y - 1.014) / 0.404) ** 2)
      a.ball('enamel', C.coal, a.rand(-0.027, 0.027), y, z + 0.012, 0.044, 0.046, 0.033, 1)
    }
    for (const s of [-1, 1]) {
      const end = s > 0 ? 1.55 : 1.254
      a.beam('timber', C.wood, [s * 0.287, 1.03, 0.011], [s * 0.591, 1.218, -0.038], 0.032, 0.032, 7, 0.864)
      a.beam('timber', C.wood, [s * 0.588, 1.209, -0.038], [s * 0.781, end, 0.054], 0.029, 0.029, 6, 0.686)
      a.beam('timber', C.wood, [s * 0.493, 1.15, -0.015], [s * 0.531, 1.338, -0.096], 0.019, 0.019, 6, 0.635)
      a.stage(s * 0.783, end, 0.063, -s * 0.336, () => {
        a.ball('cloth', C.rose, 0, 0.017, 0, 0.103, 0.132, 0.074, 1)
        a.ball('cloth', C.ruby, -s * 0.095, 0.012, 0.026, 0.061, 0.07, 0.048, 1)
        a.column('cloth', C.butter, 0, -0.082, 0, 0.092, 0.081, 0.096, 10)
      })
    }
    a.ring('cloth', C.rose, 0, 1.279, 0, 0.258, 0.101, PI * 0.5, 22)
    a.ring('cloth', C.ruby, 0, 1.305, 0, 0.283, 0.067, PI * 0.5, 22)
    a.ring('cloth', C.cream, 0, 1.253, 0, 0.344, 0.012, PI * 0.5, 22)
    for (const [x, len, rot] of [
      [-0.105, 0.435, -0.18],
      [-0.238, 0.527, -0.271],
    ]) {
      a.stage(x, 1.263, x > -0.2 ? 0.367 : 0.292, rot, () => {
        a.box('cloth', C.rose, 0, -len * 0.47, 0, 0.127, len, 0.062)
        for (let i = 0; i < 3; i++)
          a.box('cloth', i === 1 ? C.spruce : C.butter, 0, -len + i * 0.054 + 0.056, 0.006, 0.129, 0.024, 0.065)
        for (let i = 0; i < 4; i++)
          a.box('cloth', C.ruby, (i - 1.5) * 0.031, -len - 0.008, 0, 0.014, 0.088, 0.042, a.rand(-0.146, 0.146))
      })
    }
    a.stage(-0.018, 1.546, 0, -0.069, () => {
      a.ball('snow', C.snow, 0, 0, 0, 0.326, 0.314, 0.314, 2)
      for (const s of [-1, 1]) {
        a.ball('enamel', C.coal, s * 0.113, 0.048, 0.284, 0.04, 0.048, 0.036, 1)
        a.ball('cloth', 0xffffff, s * 0.113 - 0.007, 0.061, 0.314, 0.011, 0.012, 0.009, 0)
        a.ball('cloth', 0xfcb6a1, s * 0.185, -0.042, 0.249, 0.057, 0.031, 0.015)
      }
      for (let i = 0; i < 7; i++) {
        const x = (i - 3) * 0.042,
          y = -0.135 + 0.047 * ((i - 3) / 3) ** 2
        a.ball('enamel', C.coal, x, y, Math.sqrt(0.314 * 0.314 - x * x - y * y) + 0.003, 0.016, 0.017, 0.015, 1)
      }
      a.beam('enamel', 0xed7021, [0, -0.008, 0.301], [0.07, -0.041, 0.578], 0.064, 0.066, 12, 0.051)
      a.stage(0.021, 0.273, 0, -0.157, () => {
        const hat = new Craft(a.finish, 117)
        hat.column('cloth', C.coal, 0, 0.026, 0, 0.366, 0.066, 0.364, 24)
        hat.column('cloth', C.ink, 0, 0.214, 0, 0.231, 0.389, 0.249, 24)
        hat.column('cloth', C.ruby, 0, 0.111, 0, 0.247, 0.101, 0.248, 24)
        hat.column('brass', C.brass, 0, 0.162, 0, 0.249, 0.014, 0.249, 24)
        hat.ball('snow', C.snow, 0.011, 0.413, 0, 0.263, 0.061, 0.257, 2)
        for (const s of [-1, 1])
          hat.ball('cloth', C.holly, -0.195 + s * 0.047, 0.143, 0.177, 0.042, 0.106, 0.026, 1, s * 0.947)
        for (let i = 0; i < 3; i++)
          hat.ball('enamel', C.ruby, -0.226 + i * 0.039, 0.116 + (i % 2) * 0.037, 0.215, 0.034, 0.036, 0.031, 1)
        const group = hat.bake(root, 'Snowman · top hat with holly')
        a.pose().decompose(group.position, group.quaternion, group.scale)
        const y = group.position.y,
          rest = group.quaternion.clone()
        group.traverse((o) => {
          o.castShadow = false
        })
        life.animate.push((f) => {
          const age = f.time - life.touched.snowman
          const t = Math.max(0, Math.min(1, age / 0.77))
          const hop = t * (1 - t) * 4
          const settle = Math.max(0, Math.min(1, (age - 0.77) / 0.21))
          group.position.y = y + 0.39 * hop + 0.041 * Math.sin(PI * settle)
          group.quaternion.copy(rest)
          group.rotateZ(-0.391 * hop)
          group.rotateX(0.179 * hop)
        })
      })
    })
  })
}

function sled(a: Craft) {
  a.block(-6.639, 0, 5.91, 0.719, () => {
    a.stamp(0, 0, 1.419, 2.477, 0.67)
    for (const s of [-1, 1]) {
      const x = 0.286 * s
      const path: Point[] = [
        [x, 0.061, -0.653],
        [x, 0.061, 0.463],
        [x, 0.095, 0.625],
        [x, 0.158, 0.722],
        [x, 0.294, 0.723],
        [x, 0.366, 0.618],
        [x, 0.272, 0.53],
      ]
      a.wire('enamel', C.ruby, path, 0.033, 7)
      for (const q of [-1, 1]) a.box('timber', C.cedar, x, 0.156, q * 0.392, 0.061, 0.201, 0.067)
      a.box('timber', C.wood, 0, 0.236, s * 0.392, 0.703, 0.083, 0.089)
    }
    for (let i = 0; i < 5; i++) a.box('timber', C.oak, (i - 2) * 0.137, 0.302, 0, 0.128, 0.041, 1.167)
    parcel(a, -0.078, 0.324, -0.237, 0.449, 0.329, 0.421, 0.072)
    parcel(a, 0.027, 0.663, -0.235, 0.276, 0.272, 0.282, -0.183)
    parcel(a, 0.085, 0.324, 0.238, 0.344, 0.284, 0.361, -0.138)
  })
}

export const streetLampSites = [
  [-3.501, 4.317, 0.925, 0.119],
  [-11.017, 3.432, 0.767, 0.343],
  [3.527, 3.559, 0.921, -0.172],
  [11.245, 3.262, 0.831, -0.414],
  [4.253, -1.341, 0.819, -0.191],
  [-7.122, -5.869, 0.893, 0.197],
] as const

export function street(a: Craft, root: Group, life: VillageLife) {
  for (const [x, z, scale, yaw] of streetLampSites) lantern(a, x, z, scale, yaw)
  snowman(a, root, life)
  postbox(a, -4.193, 5.361, 0.231)
  arrows(a, -6.892, 4.764, 0.294)
  bench(a, 5.184, 5.004, -0.417)
  bench(a, -2.726, -4.991, 0.791)
  bench(a, 0.396, -4.868, -0.94)
  sled(a)
  fence(
    a,
    [
      [9.176, 4.784],
      [10.002, 4.183],
      [10.751, 3.375],
      [11.416, 2.418],
    ],
    0.582,
    true,
  )
  fence(
    a,
    [
      [-8.382, 5.957],
      [-9.534, 5.471],
      [-10.51, 4.977],
      [-11.298, 4.343],
    ],
    0.608,
    true,
  )
  fence(
    a,
    [
      [-2.061, -5.981],
      [-0.531, -6.029],
      [0.755, -5.842],
      [2.031, -5.531],
    ],
    0.672,
  )
}
