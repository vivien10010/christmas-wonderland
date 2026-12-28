import { smooth } from '../core/math'
import { Color, Float32BufferAttribute, Group } from 'three'
import { Craft, C, PI, TAU, surface, type Point } from './craft'
import type { VillageLife } from './life'

type Station = [x: number, elevation: number, vertical: number, width: number]
type Fur = [back: number, flank: number, bib: number]

/** Cross sections interpolated along the spine, in local forward (+X) space.
 * A gradient down the flanks picks out the pale throat and winter undercoat. */
function pelt(a: Craft, sections: Station[], dyes: Fur, slices = 16) {
  const points: Point[] = [],
    triangles: number[] = [],
    colors: number[] = []
  const [dark, mid, cream] = dyes.map((c) => new Color(c))
  const tone = new Color()
  const count = (sections.length - 1) * 3
  const cubic = (a: number, b: number, c: number, d: number, t: number) =>
    b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * b - a - 3 * c + d)))
  for (let i = 0; i <= count; i++) {
    const j = Math.min(sections.length - 2, Math.floor(i / 3)),
      t = i / 3 - j
    const [x, y, ry, rz] = sections[j].map((v, k) =>
      cubic(
        sections[Math.max(0, j - 1)][k],
        v,
        sections[j + 1][k],
        sections[Math.min(j + 2, sections.length - 1)][k],
        t,
      ),
    )
    for (let k = 0; k < slices; k++) {
      const angle = (TAU * k) / slices,
        u = Math.cos(angle),
        v = Math.sin(angle)
      points.push([x, y + Math.max(0.0001, ry) * u, Math.max(0.0001, rz) * v])
      tone
        .copy(mid)
        .lerp(dark, Math.max(0, u) * 0.83)
        .lerp(cream, Math.max(0, Math.min(1, (-u - 0.48) * 2.31)))
      colors.push(tone.r, tone.g, tone.b)
      if (i) {
        const b = (i - 1) * slices,
          p = b + k,
          q = b + ((k + 1) % slices)
        triangles.push(p, q, p + slices, q, q + slices, p + slices)
      }
    }
  }
  const g = surface(points, triangles)
  g.setAttribute('color', new Float32BufferAttribute(colors, 3))
  a.put('cloth', 0xffffff, g, 0, 0, 0)
  g.dispose()
}
function legs(a: Craft, coat: number) {
  for (const side of [-1, 1])
    for (const fore of [-1, 1]) {
      const front = fore === 1
      const x = front ? 0.306 : -0.357,
        z = side * (front ? 0.119 : 0.128)
      const pace = side * (front ? 0.072 : -0.096),
        kneeX = x + (front ? -0.054 : 0.091) + pace * 0.306
      const hockX = x + (front ? 0.018 : -0.106) + pace * 0.61
      const tipX = x + (front ? 0.022 : -0.054) + pace
      a.ball('cloth', coat, x, 0.694, z, front ? 0.116 : 0.142, 0.224, 0.091, 2, front ? -0.112 : 0.288)
      a.beam('cloth', coat, [x, 0.727, z], [kneeX, 0.491, z], front ? 0.102 : 0.129, 0.089, 10, 0.678)
      a.ball('cloth', coat, kneeX, 0.486, z, 0.071, 0.083, 0.068, 1)
      a.beam('cloth', coat, [kneeX, 0.491, z], [hockX, 0.282, z], 0.069, 0.067, 10, 0.589)
      a.ball('cloth', 0x6f412a, hockX, 0.278, z, 0.049, 0.052, 0.046)
      a.beam('cloth', 0x6c3f2d, [hockX, 0.279, z], [tipX, 0.1, z], 0.042, 0.04, 9, 0.678)
      a.ball('cloth', 0x563326, tipX, 0.109, z, 0.043, 0.039, 0.042)
      a.beam('cloth', 0x492829, [tipX, 0.119, z], [tipX + 0.028, 0.059, z], 0.036, 0.034, 8, 1.29)
      a.ball('enamel', C.coal, tipX + 0.033, 0.044, z, 0.065, 0.056, 0.05)
      a.stamp(tipX + 0.026, z, 0.273, 0.221, 0.884, 0.043)
      a.ball('snow', C.snowBlue, tipX - 0.028, 0.028, z, 0.084, 0.034, 0.087, 1)
    }
}
function antlers(a: Craft, side: number) {
  const branch = (steps: Point[], start: number, end: number) => {
    for (let i = 1; i < steps.length; i++) {
      const f = (i - 1) / (steps.length - 1),
        r = start * (1 - f) + end * f
      const tint = i === steps.length - 1 ? 0xc08b51 : 0x986038
      a.beam(
        'cloth',
        tint,
        steps[i - 1],
        steps[i],
        r,
        r,
        7,
        Math.max(0.102, 1 - (start - end) / ((steps.length - 1) * r)),
      )
      if (i < steps.length - 1) a.ball('cloth', tint, ...steps[i], r * 0.903, r * 0.917, r * 0.903, 1)
    }
  }
  const s = side
  const main: Point[] = [
    [-0.022, 0.096, s * 0.061],
    [-0.029, 0.187, s * 0.094],
    [-0.087, 0.273, s * 0.171],
    [-0.143, 0.325, s * 0.244],
    [-0.166, 0.386, s * 0.286],
    [-0.127, 0.475, s * 0.324],
  ]
  branch(main, 0.033, 0.006)
  branch([main[1], [0.036, 0.242, s * 0.119], [0.076, 0.309, s * 0.131]], 0.023, 0.005)
  branch([main[2], [-0.071, 0.372, s * 0.178], [-0.025, 0.434, s * 0.16]], 0.022, 0.005)
  branch([main[3], [-0.196, 0.389, s * 0.221], [-0.215, 0.431, s * 0.201]], 0.018, 0.004)
  branch([main[4], [-0.092, 0.408, s * 0.251], [-0.049, 0.441, s * 0.229]], 0.017, 0.004)
  a.ball('cloth', 0xb27f50, -0.027, 0.133, s * 0.074, 0.044, 0.042, 0.043)
}

function doe(
  a: Craft,
  root: Group,
  life: VillageLife,
  x: number,
  z: number,
  yaw: number,
  scale: number,
  stag: boolean,
) {
  const coat = stag ? 0xa8683e : 0xbd7e48,
    mantle = stag ? 0x74462f : 0x955737
  const winter: Fur = [mantle, coat, 0xf0d4a7]
  const anchor = new Group()
  anchor.name = stag ? 'Stag • neck rig' : 'Fawn • neck rig'
  a.block(
    x,
    0,
    z,
    yaw,
    () => {
      a.stamp(0, 0, 1.797, 1.018, 0.536)
      pelt(
        a,
        [
          [-0.542, 0.794, 0.003, 0.003],
          [-0.503, 0.79, 0.132, 0.119],
          [-0.38, 0.785, 0.218, 0.198],
          [-0.185, 0.777, 0.201, 0.184],
          [0.045, 0.762, 0.211, 0.179],
          [0.28, 0.798, 0.233, 0.186],
          [0.394, 0.824, 0.199, 0.158],
          [0.472, 0.839, 0.111, 0.094],
          [0.51, 0.843, 0.005, 0.004],
        ],
        winter,
      )
      legs(a, coat)
      a.ball('cloth', 0xe1cca4, -0.508, 0.833, 0, 0.081, 0.118, 0.115, 1, -0.41)
      a.ball('cloth', mantle, -0.553, 0.889, 0, 0.062, 0.119, 0.077, 1, -0.523)
      if (!stag) {
        const flecks = [
          [-0.313, 0.348, 0.032],
          [-0.302, 0.798, 0.021],
          [-0.241, 0.224, 0.022],
          [-0.203, 0.653, 0.032],
          [-0.126, 0.42, 0.026],
          [-0.08, 0.804, 0.019],
          [-0.038, 0.189, 0.019],
          [0.019, 0.56, 0.028],
          [0.061, 0.943, 0.021],
          [0.098, 0.281, 0.024],
          [0.143, 0.651, 0.027],
          [0.201, 0.43, 0.021],
        ]
        for (const [u, angle, r] of flecks)
          for (const side of [-1, 1]) {
            a.ball(
              'cloth',
              0xffe8be,
              u,
              0.777 + 0.197 * Math.sin(angle),
              side * 0.184 * Math.cos(angle),
              r,
              r * 0.722,
              0.019,
              0,
            )
          }
      }
      a.pose().decompose(anchor.position, anchor.quaternion, anchor.scale)
    },
    0,
    0,
    scale,
  )
  root.add(anchor)
  const parts = new Craft(a.finish, stag ? 178 : 691)
  pelt(
    parts,
    [
      [-0.117, 0, 0.099, 0.097],
      [0.022, 0.001, 0.188, 0.157],
      [0.183, 0.021, 0.153, 0.129],
      [0.334, 0.018, 0.115, 0.104],
      [0.454, 0.009, 0.109, 0.099],
      [0.536, 0, 0.089, 0.08],
    ],
    [mantle, coat, 0xf4dfba],
  )
  parts.column('cloth', C.rose, 0.36, 0.014, 0, 0.132, 0.084, 0.126, 16, 0, -PI / 2)
  parts.column('brass', C.brass, 0.334, 0.014, 0, 0.135, 0.014, 0.135, 16, 0, -PI / 2)
  parts.ball('brass', C.brass, 0.338, -0.142, 0, 0.046, 0.059, 0.046)
  const neck = parts.bake(anchor, 'Chest and neck')
  neck.position.set(0.307, 0.812, 0)
  pelt(
    parts,
    [
      [-0.143, 0.02, 0.016, 0.016],
      [-0.09, 0.018, 0.122, 0.109],
      [0.014, 0.023, 0.143, 0.137],
      [0.106, 0.008, 0.122, 0.108],
      [0.189, -0.032, 0.078, 0.085],
      [0.254, -0.046, 0.071, 0.08],
      [0.288, -0.052, 0.036, 0.056],
    ],
    [mantle, coat, 0xf7e6c9],
  )
  parts.ball('enamel', 0x251d1e, 0.283, -0.031, 0, 0.047, 0.053, 0.074, 2, -0.196)
  for (const side of [-1, 1]) {
    parts.ball('cloth', 0x704733, 0.294, -0.04, side * 0.052, 0.021, 0.011, 0.019)
    parts.ball('cloth', 0xa77952, 0.093, 0.046, side * 0.112, 0.054, 0.049, 0.031, 1, -0.079)
    parts.ball('enamel', 0x221715, 0.102, 0.052, side * 0.127, 0.044, 0.043, 0.032, 2, -0.153)
    parts.ball('cloth', 0xfff4d4, 0.118, 0.067, side * 0.154, 0.011, 0.011, 0.006)
    parts.ball('cloth', mantle, -0.091, 0.118, side * 0.169, 0.062, 0.061, 0.143, 2, 0.24, -side * 0.421)
    parts.ball('cloth', 0xf1c594, -0.052, 0.122, side * 0.178, 0.035, 0.038, 0.109, 1, 0.154, -side * 0.421)
    if (stag) antlers(parts, side)
  }
  const head = parts.bake(neck, 'Muzzle, eyes and ears')
  head.position.set(0.508, 0.006, 0)
  if (!stag) head.scale.setScalar(1.093)
  neck.traverse((node) => {
    node.castShadow = false
  })
  const phase = stag ? 0.121 : 4.389
  life.animate.push((f) => {
    const t = f.time + phase
    // A longer feeding motion with short irregular rests, plus a small gaze and breath.
    const grazing = Math.max(0, Math.sin(t * (stag ? 0.451 : 0.617) - 1.114))
    const age = f.time - life.touched.deer - (stag ? 0.13 : 0)
    const listening = smooth(0, 0.51, age) * (1 - smooth(1.67, 2.83, age))
    const dip = grazing * grazing * (3 - 2 * grazing) * (1 - listening)
    neck.rotation.z = 1.036 - 1.861 * dip + 0.023 * Math.sin(t * 2.057) + 0.081 * Math.sin(t * 0.691)
    neck.rotation.y = 0.114 * Math.sin(0.812 * t + phase)
    head.rotation.order = 'ZYX'
    head.rotation.z = -neck.rotation.z - 0.117 - 1.105 * dip + 0.046 * Math.sin(t * 1.139)
    head.rotation.y = (stag ? 0.351 : -0.41) + 0.181 * Math.sin(t * 0.829 + 0.267)
    head.rotation.x = 0.076 * Math.cos(t * 1.542 + phase) + 0.24 * listening * (stag ? 1 : -1)
    head.rotation.y += listening * (stag ? 0.41 : -0.38)
    head.rotation.z += 0.135 * listening
  })
}

export function reindeer(a: Craft, root: Group, life: VillageLife) {
  doe(a, root, life, 8.175, 5.378, -2.718, 1.014, true)
  doe(a, root, life, 6.574, 5.918, -0.631, 0.747, false)
}
