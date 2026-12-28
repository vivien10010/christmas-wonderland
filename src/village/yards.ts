import { approach } from './approach'
import { terrain } from '../world/terrain'
import { Group } from 'three'
import { Craft, C, PI, TAU, type Point } from './craft'
import type { VillageLife } from './life'
import { holly, star } from './decor'

function firewood(a: Craft, x: number, z: number, yaw: number) {
  a.block(x, 0, z, yaw, () => {
    a.stamp(0, 0, 1.848, 0.93, 0.523)
    a.box('timber', C.wood, 0, 0.101, 0, 1.119, 0.113, 0.405)
    for (const s of [-1, 1]) a.box('timber', C.cedar, 0.504 * s, 0.364, 0, 0.073, 0.603, 0.369)
    for (let j = 0; j < 4; j++) {
      const n = 7 - (j % 2)
      for (let i = 0; i < n; i++) {
        const u = (i - (n - 1) * 0.5) * 0.131,
          y = 0.219 + j * 0.118,
          d = a.rand(0.172, 0.243)
        const r = a.rand(0.055, 0.068)
        a.column('timber', C.blackwood, u, y, 0, r, 0.374, r, 7, PI / 2)
        a.column('timber', i % 2 ? C.oak : C.honey, u, y, d - 0.03, r * 0.813, 0.072, r * 0.821, 7, PI / 2)
      }
    }
    a.snow(0.023, 0.691, 0, 1.194, 0.162, 0.49, 1)
  })
}
function boxwood(a: Craft, x: number, z: number, h: number, container = false) {
  a.block(
    x,
    0,
    z,
    a.rand(-PI, PI),
    () => {
      const y = container ? 0.411 : 0.114
      a.stamp(0, 0, 1.228, 1.151, 0.542)
      if (container) {
        a.column('timber', C.oak, 0, 0.223, 0, 0.201, 0.452, 0.274, 12)
        for (const t of [0.102, 0.352])
          a.column('brass', C.oldBrass, 0, t, 0, 0.21 + 0.164 * t, 0.051, 0.22 + 0.164 * t, 12)
        a.ball('snow', C.snow, 0, y, 0, 0.296, 0.074, 0.29, 1)
      }
      for (let i = 0; i < 12; i++) {
        const t = i * 2.4,
          u = Math.sin(t),
          v = Math.cos(t)
        const radius = i < 7 ? 0.223 : 0.118
        const h = i < 7 ? a.rand(0.042, 0.167) : a.rand(0.171, 0.236)
        a.ball(
          'cloth',
          i % 2 ? C.holly : C.spruce,
          u * radius,
          y + h,
          v * radius,
          0.171,
          0.219,
          0.155,
          i < 7 ? 1 : 0,
          u * -0.581,
          v * 0.571,
        )
        if (i < 7)
          a.block(0, y + h, 0, t, () => holly(a, 0, -0.026, 0.364, 0.202, i % 2 ? -0.439 : 0.547, !!(i % 2)))
        if (i % 3 === 0 || i === 11)
          a.ball('snow', C.snow, u * radius, y + h + 0.159, v * radius, 0.188, 0.091, 0.159, 1)
        if (i % 3 === 1) {
          a.ball('enamel', C.ruby, u * (radius + 0.1), y + h + 0.119, v * (radius + 0.1), 0.039, 0.043, 0.038, 0)
          a.ball('enamel', C.ruby, u * (radius + 0.121), y + h + 0.181, v * (radius + 0.1), 0.033, 0.037, 0.034, 0)
        }
      }
    },
    0,
    0,
    h,
  )
}
function skis(a: Craft, x: number, z: number, yaw: number) {
  a.block(
    x,
    0.063,
    z,
    yaw,
    () => {
      for (const s of [-1, 1]) {
        a.stage(s * 0.119, 0.696, 0, 0.173 * s, () => {
          a.box('timber', C.oak, 0, 0, 0, 0.109, 1.39, 0.051)
          a.box('enamel', s > 0 ? C.ruby : C.holly, 0, 0.234, 0.027, 0.084, 0.914, 0.013)
          a.box('brass', C.oldBrass, 0, -0.135, 0.05, 0.121, 0.063, 0.073)
          a.box('brass', C.oldBrass, 0, -0.261, 0.05, 0.113, 0.06, 0.069)
          a.ball('timber', C.oak, 0, 0.716, 0.014, 0.056, 0.082, 0.037, 1, 0, 0.226)
          a.box('cloth', C.cream, 0, 0.552, 0.036, 0.081, 0.06, 0.011, 0.133)
        })
      }
      a.stamp(0, 0, 0.943, 0.517, 0.422, -0.036)
      a.ball('snow', C.snow, 0.061, 0, 0.039, 0.355, 0.095, 0.17)
    },
    -0.104,
  )
}
function festoonLane(a: Craft) {
  // Garlands span the lane from the east bakery wall to the back row of cottages.
  const p: Point[] = []
  for (let i = 0; i <= 21; i++) {
    const t = i / 21
    const x = -4.227 + 2.245 * t,
      y = 2.547 - 0.452 * Math.sin(PI * t),
      z = -4.814 - 1.491 * t
    p.push([x, y, z])
    if (i % 7 === 3) {
      a.beam('brass', C.oldBrass, [x, y, z], [x, y - 0.197, z], 0.008, 0.008, 5)
      star(a, x, y - 0.261, z, 0.106, false)
    } else a.light(x, y - 0.011, z, 0.029, C.sun, 3.179)
  }
  a.wire('timber', C.blackwood, p, 0.012, 5)
  for (const [x, y, z] of [p[0], p[p.length - 1]]) {
    a.column('timber', C.wood, x, y * 0.491, z, 0.062, y + 0.131, 0.058, 10)
    a.ball('brass', C.brass, x, y + 0.105, z, 0.079)
    a.ball('snow', C.snow, x, 0.051, z, 0.181, 0.09, 0.199)
  }
}
function brazier(a: Craft, root: Group, life: VillageLife) {
  const x = -1.23,
    z = -4.412
  a.block(x, 0, z, 0, () => {
    a.phase = 0.299
    a.pool(0, 0, 3.622, 3.254, 0.712, 0.033, 0xff8127)
    a.stamp(0, 0, 1.345, 1.13, 0.698, 0.042)
    for (let i = 0; i < 4; i++) {
      const t = PI * 0.5 * i + PI * 0.25,
        u = Math.cos(t),
        v = Math.sin(t)
      a.beam('enamel', C.rail, [u * 0.34, 0.028, v * 0.34], [u * 0.208, 0.329, v * 0.208], 0.037, 0.037, 6)
    }
    a.column('enamel', C.rail, 0, 0.339, 0, 0.243, 0.228, 0.443, 18)
    a.ring('brass', C.oldBrass, 0, 0.454, 0, 0.442, 0.024, PI * 0.5, 24)
    a.column('illuminated', 0xff8927, 0, 0.452, 0, 0.379, 0.033, 0.376, 18, 0, 0, 1.446)
    for (let i = 0; i < 5; i++) {
      const t = (TAU * i) / 5
      a.beam(
        'timber',
        0x432627,
        [0.33 * Math.sin(t), 0.467, 0.33 * Math.cos(t)],
        [0.094 * Math.cos(t), 0.573, -0.094 * Math.sin(t)],
        0.058,
        0.061,
        7,
      )
    }
    life.plume(a.world(0, 0.614, 0), 'chimney')
  })
  const hearth = new Group()
  hearth.position.set(x, 0.463, z)
  hearth.name = 'Village fire bowl'
  root.add(hearth)
  const f = new Craft(a.finish, 110)
  f.phase = 0.299
  for (let i = 0; i < 4; i++) {
    const t = i * PI * 0.5
    f.column('illuminated', i % 2 ? 0xff9b28 : 0xff621e, 0, 0.146, 0, 0.087, 0.308, 0.006, 9, 0.117, -0.14, 2.763)
    f.column('illuminated', 0xffbe62, 0.041, 0.087, 0.026, 0.06, 0.203, 0.005, 8, -0.121, 0.063, 3.915)
    const flame = f.bake(hearth, 'Hearth flame')
    flame.position.set(0.132 * Math.cos(t), 0, 0.132 * Math.sin(t))
    life.animate.push((frame) => {
      const p = frame.time * 5.111 + t
      flame.scale.y = 0.82 + 0.289 * Math.sin(p) + 0.164 * Math.cos(1.717 * p)
      flame.rotation.z = 0.19 * Math.sin(p * 0.782) + 0.17
      flame.rotation.x = 0.112 * Math.cos(p * 1.191)
    })
  }
}
/** Secondary courtyards and wayside details. */
export function yards(a: Craft, root: Group, life: VillageLife) {
  firewood(a, -14.527, -0.362, 3.869)
  firewood(a, -13.651, -3.819, -1.353)
  firewood(a, -1.339, -9.16, 3.229)
  firewood(a, 14.114, -0.224, 1.079)
  for (const [x, z, h] of [
    [-12.556, 2.602, 0.871],
    [-7.194, 1.939, 0.924],
    [-6.911, -1.877, 0.766],
    [10.785, 1.054, 1.063],
    [13.109, 1.809, 0.914],
    [-3.079, -6.155, 0.889],
    [1.636, -5.881, 0.877],
  ])
    boxwood(a, x, z, h, true)
  for (const [x, z, h] of [
    [-12.232, 3.641, 1.198],
    [-12.64, 3.358, 0.711],
    [-8.399, -2.662, 0.961],
    [-7.635, 4.901, 0.828],
    [9.591, 3.967, 0.798],
    [10.129, 3.626, 0.615],
    [10.938, 2.736, 0.794],
    [3.924, 0.902, 0.767],
    [4.118, 1.167, 0.569],
    [4.033, -4.025, 0.832],
    [-3.19, -8.968, 0.856],
    [2.811, -9.298, 0.786],
    [0.431, -9.135, 0.784],
  ])
    boxwood(a, x, z, h)
  skis(a, 11.119, 0.856, -0.491)
  skis(a, -7.369, 1.643, 0.061)
  festoonLane(a)
  brazier(a, root, life)
  approach(a)
  for (const [x, z, h] of [
    [-6.81, 15.97, 1.24],
    [-7.52, 15.61, 0.79],
    [5.25, 15.92, 1.07],
    [6.03, 15.7, 0.76],
    [6.48, 15.38, 1.0],
  ]) {
    a.block(x, terrain(x, z) - 0.05, z, 0, () => boxwood(a, 0, 0, h))
  }
}
