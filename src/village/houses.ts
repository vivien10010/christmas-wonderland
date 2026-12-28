import { C, Craft, PI, surface, type Point } from './craft'
import { garland, star, signboard, wreath } from './decor'
import type { VillageLife } from './life'

interface Chalet {
  x: number
  z: number
  yaw: number
  w: number
  d: number
  h: number
  rise: number
  wall: number
  beam: number
  roof: number
  shop?: string
  ginger?: boolean
  rear?: boolean
  chimney?: boolean
  dormer?: 1 | -1
  porch?: boolean
  shutters?: boolean
  shape?: 'cross' | 'hip' | 'round' | 'porch' | 'chapel'
}

function frame(a: Craft, x: number, y: number, z: number, w: number, h: number, trim: number, details = 1) {
  a.box('timber', C.blackwood, x, y, z + 0.014, w + 0.16, h + 0.16, 0.09)
  a.box('timber', trim, x, y, z + 0.047, w + 0.083, h + 0.083, 0.084)
  a.glass(x, y, z + 0.092, w, h, a.pick([0xffb051, 0xffc16b, 0xffac4b]), a.rand(1.63, 2.69), details ? 1 : 2)
  const lights = w > 0.84 ? 3 : 2
  for (let i = 1; i < lights; i++)
    a.box('timber', C.wood, x - w * 0.5 + (i * w) / lights, y, z + 0.102, 0.034, h, 0.034)
  for (const t of h > 0.91 ? [-0.167, 0.167] : [0.089])
    a.box('timber', C.wood, x, y + t * h, z + 0.102, w, 0.034, 0.034)
  a.box('timber', C.wood, x, y - h * 0.5 - 0.064, z + 0.076, w + 0.232, 0.077, 0.177)
  if (details) {
    a.snow(x, y - h * 0.5 - 0.013, z + 0.127, w + 0.28, 0.072, 0.156, 0)
    if (details >= 2) {
      for (const s of [-1, 1]) {
        const u = x + s * (w * 0.5 + 0.165)
        a.box('timber', C.holly, u, y, z + 0.052, 0.197, h + 0.128, 0.051)
        for (const v of [-1, 1]) a.box('brass', C.oldBrass, u, y + v * h * 0.34, z + 0.089, 0.21, 0.038, 0.027)
      }
    }
  }
}
function door(a: Craft, x: number, z: number, h: number, trim: number, wide = false) {
  const w = wide ? 0.855 : 0.725
  a.box('timber', C.blackwood, x, h * 0.5, z + 0.061, w + 0.19, h + 0.125, 0.145)
  a.box('timber', trim, x, h * 0.5, z + 0.094, w + 0.127, h + 0.065, 0.097)
  a.box('timber', C.holly, x, h * 0.5, z + 0.117, w, h, 0.084)
  a.glass(x, h * 0.685, z + 0.164, w * 0.705, h * 0.431, 0xffb354, 1.82)
  for (const t of [-0.25, 0.25]) {
    a.box('timber', C.spruce, x + t * w, h * 0.269, z + 0.166, w * 0.412, h * 0.29, 0.043)
    a.box('timber', C.holly, x + t * w, h * 0.269, z + 0.19, w * 0.317, h * 0.251, 0.021)
  }
  a.box('timber', C.wood, x, h * 0.685, z + 0.173, 0.036, h * 0.431, 0.031)
  a.box('timber', C.wood, x, h * 0.685, z + 0.173, w * 0.715, 0.037, 0.031)
  a.ball('brass', C.brass, x + w * 0.368, h * 0.462, z + 0.251, 0.049)
  a.box('timber', C.wood, x, 0.067, z + 0.246, w + 0.311, 0.134, 0.516)
  a.snow(x, 0.138, z + 0.434, w + 0.39, 0.092, 0.256, 0)
  wreath(a, x, h * 0.663, z + 0.231, 0.228)
}

function gable(a: Craft, w: number, d: number, top: number, rise: number, tone: number, shape?: Chalet['shape']) {
  for (const s of [-1, 1]) {
    a.block(0, top, d * 0.5 * s, s < 0 ? PI : 0, () => {
      // The boards follow the taper of the gable all the way to the ridge.
      const rows = Math.ceil(rise / 0.2)
      for (let i = 0; i < rows; i++) {
        const h = rise / rows
        a.box('timber', tone, 0, h * (i + 0.5), -0.048, w * (1 - i / rows), h - 0.006, 0.09)
      }
      a.box('timber', C.blackwood, 0, 0.028, 0.025, w + 0.062, 0.122, 0.098)
      a.box('timber', C.wood, 0, rise * 0.464, 0.025, 0.096, rise * 0.967, 0.088)
      for (const side of [-1, 1])
        a.beam('timber', C.wood, [side * 0.44 * w, 0, 0.021], [0, rise * 0.729, 0.021], 0.082, 0.093)
      if (shape === 'round') {
        const r = Math.min(0.409, rise * 0.205)
        a.column('timber', C.blackwood, 0, rise * 0.373, 0.074, r * 1.19, 0.141, r * 1.19, 24, PI / 2)
        a.column('illuminated', C.glow, 0, rise * 0.373, 0.144, r, 0.054, r, 24, PI / 2)
        a.ring('brass', C.brass, 0, rise * 0.373, 0.178, r, 0.032, 0, 22)
        for (const i of [0, PI * 0.5]) a.box('timber', C.wood, 0, rise * 0.373, 0.195, r * 1.95, 0.038, 0.04, i)
      } else if (shape === 'porch' || shape === 'chapel') {
        const r = rise * 0.091,
          y = rise * 0.321
        const panes = shape === 'porch' ? 2 : 3
        for (let i = 0; i < panes; i++) {
          const u = (i - (panes - 1) * 0.5) * r * 2.424,
            v = i === 1 && panes === 3 ? 0.207 : 0
          frame(a, u, y + v, 0.072, r * 1.561, r * 2.676, C.ivory, 0)
          a.column(
            'illuminated',
            C.glow,
            u,
            y + r * 1.333 + v,
            0.161,
            r * 0.799,
            0.027,
            r * 0.795,
            16,
            PI * 0.5,
            0,
            1.98,
          )
          a.ring('timber', C.ivory, u, y + r * 1.313 + v, 0.183, r * 0.881, 0.033, 0, 12, 0, PI)
        }
        if (shape === 'porch') {
          balcony(a, 0, y - r * 1.481, 0.229, w * 0.54)
          for (const k of [-1, 1])
            a.beam('timber', C.ivory, [k * 0.41 * w, 0.14, 0.137], [0, rise * 0.813, 0.137], 0.067, 0.068)
        } else star(a, 0, rise * 0.711, 0.217, 0.13, false)
      } else {
        frame(a, 0, rise * 0.341, 0.079, Math.min(0.587, rise * 0.408), rise * 0.362, C.honey, 0)
        for (const k of [-1, 1]) {
          const u = k * 0.261 * w
          a.box('timber', C.honey, u, rise * 0.222, 0.103, 0.068, rise * 0.437, 0.039)
        }
      }
    })
  }
  // Solid interior behind the narrow board gaps.
  const geo = surface(
    [
      [-0.5, 0, 0],
      [0.5, 0, 0],
      [0, 1, 0],
    ],
    [0, 1, 2],
  )
  a.put('timber', C.blackwood, geo, 0, top, d * 0.5 - 0.118, w, rise, 1)
  a.put('timber', C.blackwood, geo, 0, top, -d * 0.5 + 0.118, -w, rise, 1)
  geo.dispose()
}

function windowBox(a: Craft, x: number, y: number, z: number, w: number) {
  a.box('timber', C.cedar, x, y, z, w, 0.133, 0.238)
  a.box('timber', C.honey, x, y + 0.046, z + 0.051, w + 0.063, 0.052, 0.202)
  const n = Math.max(5, Math.ceil(w / 0.105))
  for (let i = 0; i < n; i++) {
    const u = x + w * ((i + 0.5) / n - 0.5),
      h = y + a.rand(0.108, 0.17)
    a.ball('cloth', i % 2 ? C.holly : C.spruce, u, h, z + 0.015, 0.106, 0.082, 0.142, 0, a.rand(-0.48, 0.48))
    if (i % 3 === 1) a.ball('enamel', C.ruby, u, h + 0.016, z + 0.136, 0.043, 0.043, 0.041, 0)
    if (i % 4 === 2) a.ball('snow', C.snow, u, h + 0.063, z + 0.036, 0.151, 0.064, 0.103, 1)
  }
}
function balcony(a: Craft, x: number, y: number, z: number, w: number) {
  a.block(x, y, z, 0, () => {
    a.box('timber', C.blackwood, 0, -0.093, 0.174, w + 0.096, 0.109, 0.563)
    for (const s of [-1, 1]) {
      a.beam('timber', C.wood, [s * w * 0.409, -0.427, -0.023], [s * w * 0.409, -0.076, 0.403], 0.082, 0.085)
      a.box('timber', C.honey, s * w * 0.469, 0.166, 0.379, 0.092, 0.519, 0.094)
      a.box('timber', C.oak, s * w * 0.469, 0.379, 0.172, 0.082, 0.081, 0.473)
    }
    for (let j = 0; j < 8; j++) a.box('timber', C.honey, (j - 3.5) * w * 0.103, 0.151, 0.382, 0.054, 0.399, 0.059)
    a.box('timber', C.cedar, 0, 0.377, 0.386, w, 0.079, 0.103)
    a.snow(0, 0.439, 0.373, w + 0.037, 0.083, 0.136, 0)
    garland(a, 0, 0.396, 0.477, w - 0.043, 0.182, 10)
    wreath(a, 0, 0.194, 0.489, 0.168)
  })
}

/** Planked roof under a continuous rolled blanket of snow. The fascia,
 * underside braces, hanging bulbs and icicles are separate geometry. */
function pitchedRoof(a: Craft, life: VillageLife, c: Chalet) {
  const { w, d, h, rise, roof, ginger, rear } = c
  const reach = w * 0.5 + 0.238,
    peak = h + rise,
    pitch = Math.atan2(rise, w * 0.5)
  const drop = reach * Math.tan(pitch),
    len = reach / Math.cos(pitch)
  const thick = rear ? 0.168 : 0.237
  for (const s of [-1, 1]) {
    a.stage(s * reach * 0.5, peak - drop * 0.5, 0, -s * pitch, () => {
      a.box('timber', roof, 0, 0, 0, len + 0.062, 0.192, d + 0.495)
      for (const t of [-1, 1]) {
        a.box('timber', C.blackwood, 0, -0.074, t * (d * 0.5 + 0.239), len + 0.128, 0.242, 0.131)
        a.box('timber', ginger ? C.ivory : c.beam, 0, -0.036, t * (d * 0.5 + 0.274), len + 0.12, 0.155, 0.124)
        a.box('timber', ginger ? C.ruby : C.honey, 0, -0.022, t * (d * 0.5 + 0.345), len + 0.156, 0.037, 0.031)
        if (t > 0 || !rear) {
          const count = Math.ceil(len / 0.226)
          for (let i = 0; i < count; i++) {
            const x = ((i + 0.5) / count - 0.5) * len
            a.light(x, -0.088, t * (d * 0.5 + 0.361), 0.038, ginger && i % 3 === 0 ? 0xff6542 : C.sun, 3.72)
            if (ginger && t > 0)
              a.ball('cloth', C.cream, x, -0.145, d * 0.5 + 0.327, (len / count) * 0.567, 0.114, 0.074, 1)
          }
        }
      }
      a.snow(0, 0.104 + thick * 0.38, 0, len + 0.192, thick * 1.3, d + 0.729, rear ? 1 : 2)
    })
    const x = s * reach,
      low = peak - drop
    for (let r = 0; r <= 4; r++) {
      const z = (r / 4 - 0.5) * (d - 0.105)
      a.box('timber', C.wood, x - s * 0.128, low - 0.125, z, 0.355, 0.146, 0.108)
    }
    for (let i = 0; i < (rear ? 4 : 16); i++) {
      const z = a.rand(-d * 0.5 - 0.2, d * 0.5 + 0.2)
      const hIcicle = a.rand(0.11, 0.427)
      a.column(
        'ice',
        C.ice,
        x + s * 0.053,
        low - hIcicle * 0.5 - 0.072,
        z,
        0.0028,
        hIcicle,
        a.rand(0.021, 0.047),
        6,
      )
    }
    if (!rear) life.plume(a.world(x + s * 0.143, low + 0.094, d * 0.5 * 0.82), 'drift')
  }
  a.snow(0, peak + 0.206, 0, 0.523, 0.263, d + 0.69, 1)
  if (c.dormer) dormer(a, c.dormer, w, d, h, rise, roof, c.wall)
}
function dormer(a: Craft, s: number, w: number, d: number, h: number, rise: number, roof: number, wall: number) {
  const y = h + rise * 0.376,
    width = Math.min(1.06, d * 0.39)
  a.block(s * w * 0.349, y, -0.187 * d, (s * PI) / 2, () => {
    a.box('timber', wall, 0, 0.313, -0.21, width, 0.689, 0.72)
    frame(a, 0, 0.352, 0.15, width * 0.535, 0.438, C.ivory, 0)
    for (const side of [-1, 1]) {
      a.stage(side * width * 0.287, 0.808, -0.165, -side * 0.612, () => {
        a.box('timber', roof, 0, 0, 0, width * 0.778, 0.123, 1.064)
        a.snow(0, 0.091, 0, width * 0.84, 0.147, 1.125, 0)
      })
    }
    const panel = surface(
      [
        [-width * 0.5, 0.633, 0.149],
        [width * 0.5, 0.633, 0.149],
        [0, 1.03, 0.149],
      ],
      [0, 1, 2],
    )
    a.put('timber', wall, panel, 0, 0, 0)
    panel.dispose()
  })
}
function stack(a: Craft, life: VillageLife, c: Chalet) {
  const x = -c.w * 0.301,
    z = c.d * 0.213,
    top = c.h + c.rise - 0.126
  const height = c.rise * 0.628
  a.box('timber', 0x843d33, x, top - height * 0.5, z, 0.402, height, 0.402)
  for (let r = 0; r < Math.floor(height / 0.146); r++) {
    const y = top - r * 0.146
    a.box('cloth', 0xad866d, x, y, z, 0.412, 0.015, 0.412)
    a.box('cloth', 0x9b715d, x + (r % 2 ? -0.068 : 0.095), y - 0.073, z + 0.201, 0.015, 0.146, 0.009)
  }
  a.box('timber', C.wood, x, top - 0.079, z, 0.532, 0.164, 0.532)
  a.snow(x, top + 0.023, z, 0.584, 0.135, 0.57, 1)
  a.column('enamel', C.coal, x, top + 0.091, z, 0.133, 0.154, 0.132, 12)
  life.plume(a.world(x, top + 0.129, z), 'chimney')
}

function canopy(a: Craft, w: number, y: number, z: number, scarlet: boolean) {
  const n = 11,
    span = w / n
  a.block(
    0,
    y,
    z + 0.343,
    0,
    () => {
      for (let i = 0; i < n; i++) {
        const tone = i % 2 === 0 ? (scarlet ? C.ruby : C.holly) : C.ivory
        const x = (i + 0.5 - n * 0.5) * span
        a.box('cloth', tone, x, 0, 0, span + 0.001, 0.053, 0.761)
        a.box('cloth', tone, x, -0.066, 0.36, span, 0.177, 0.044)
        a.ball('cloth', tone, x, -0.149, 0.365, span * 0.497, 0.069, 0.028, 1)
      }
      a.snow(0, 0.064, -0.189, w + 0.084, 0.11, 0.479, 1)
    },
    0.272,
  )
  for (const s of [-1, 1]) {
    const x = s * (w * 0.5 - 0.101)
    a.beam('brass', C.oldBrass, [x, y - 0.525, z + 0.035], [x, y - 0.174, z + 0.691], 0.021, 0.021, 6)
  }
}
function cabin(a: Craft, life: VillageLife, c: Chalet) {
  const { x, z, yaw, w, d, h, rise, wall, beam, shop, rear, ginger } = c
  a.block(x, 0, z, yaw, () => {
    a.phase = a.rand(0.047, 0.99)
    a.stamp(0, 0, w * 2.07, d * 1.91, 0.72)
    a.box('cloth', 0x665458, 0, 0.124, 0, w + 0.181, 0.379, d + 0.181)
    a.box('timber', C.blackwood, 0, h * 0.5, 0, w - 0.021, h, d - 0.024)
    const rows = Math.ceil(h / 0.203)
    for (let j = 0; j < rows; j++) {
      a.box(
        'timber',
        wall,
        0,
        (h / rows) * (j + 0.5),
        0,
        w + (j % 2 ? 0.015 : 0),
        h / rows - 0.008,
        d + (j % 2 ? 0 : 0.015),
      )
    }
    for (const s of [-1, 1])
      for (const t of [-1, 1]) {
        a.box('timber', beam, w * 0.493 * s, h * 0.5, d * 0.493 * t, 0.156, h + 0.047, 0.156)
        if (ginger) {
          for (let j = 0; j < 10; j++) {
            a.box(
              'enamel',
              j % 2 ? C.cream : C.ruby,
              w * 0.498 * s,
              ((j + 0.5) * h) / 10,
              d * 0.498 * t,
              0.17,
              h / 10,
              0.17,
            )
          }
        }
        a.ball('snow', C.snowBlue, w * 0.501 * s, 0.034, d * 0.493 * t, 0.501, 0.121, 0.315)
      }
    for (const s of [-1, 1]) {
      // Side street elevations and rear façades can be inspected from the wheel.
      a.block(s * w * 0.5, 0, 0, (s * PI) / 2, () => {
        const count = d > 2.3 ? 2 : 1
        for (let i = 0; i < count; i++) {
          const px = (i + 0.5 - count * 0.5) * d * 0.442
          frame(a, px, 1.372, 0, 0.619, 0.814, beam, rear ? 0 : 1)
          a.pool(px, 0.417, 1.49, 1.88, 0.249)
          if (h > 3.24) frame(a, px, h - 0.774, 0, 0.497, 0.538, C.ivory, 0)
          else if (!rear && (s === 1 || shop === 'gifts')) windowBox(a, px, 0.848, 0.147, 0.727)
        }
        if (h > 3.24) {
          a.box('timber', C.cream, 0, 2.316, 0.052, d, 0.073, 0.072)
          a.box('timber', C.cream, 0, 2.909, 0.048, 0.096, 1.253, 0.071)
          for (const q of [-1, 1])
            a.beam('timber', C.cream, [0, 2.371, 0.063], [q * 0.096 * d, 3.397, 0.063], 0.056, 0.056)
        }
        if (!rear) {
          a.box('timber', C.wood, 0, h - 0.293, 0.048, d, 0.109, 0.068)
          garland(a, 0, h - 0.314, 0.116, d, 0.212, 12, s === 1 && shop !== 'coffee')
          if (s === -1 && c.shape !== 'cross') wreath(a, 0, h - 0.534, 0.173, 0.216)
        }
      })
      a.block(0, 0, s * d * 0.5, s === 1 ? 0 : PI, () => {
        if (shop && s > 0) {
          const tw = Math.min(0.765, (w - 1.397) * 0.415)
          for (const side of [-1, 1]) {
            frame(a, side * w * 0.311, 1.242, 0, tw, 1.01, ginger ? C.cream : beam, c.shutters ? 2 : 1)
            a.pool(w * 0.31 * side, 0.632, 2.254, 2.081, 0.324)
            if (!ginger) windowBox(a, side * w * 0.311, 0.632, 0.167, tw + 0.172)
          }
          door(a, 0, 0, 1.861, beam)
          signboard(a, 0, Math.min(h - 0.198, 2.496), 0.219, 1.468, 0.346, shop, false)
          if (c.porch) canopy(a, w - 0.272, 2.119, 0, shop !== 'lodge')
          if (!c.porch) garland(a, 0, 2.174, 0.196, w - 0.193, 0.128, 15)
          if (shop === 'coffee' || shop === 'gifts')
            for (const side of [-1, 1]) {
              wreath(a, side * w * 0.374, 2.452, 0.187, 0.216)
            }
          if (ginger)
            for (const side of [-1, 1]) {
              a.ball('enamel', C.ruby, side * w * 0.373, 2.428, 0.152, 0.153, 0.153, 0.117, 1)
              a.ball('enamel', C.cream, side * w * 0.373, 2.428, 0.232, 0.104, 0.104, 0.058, 1)
            }
          a.pool(0, 0.943, 3.16, 2.761, 0.371)
        } else {
          const entry = (s < 0 || rear) && w > 2.67
          const center = entry ? w * 0.308 : w * 0.243,
            width = entry ? w * 0.181 : w * 0.209
          for (const q of [-1, 1]) frame(a, q * center, 1.273, 0, width, 0.834, beam, rear ? 0 : 1)
          a.pool(0, 0.743, 3.21, 2.49, 0.341)
          if (s > 0 && !rear) wreath(a, 0, 1.514, 0.128, 0.31)
          if (s < 0 || rear) {
            if (w > 2.67) door(a, 0, 0, 1.879, C.oak)
            else wreath(a, 0, 1.443, 0.128, 0.248)
            if (!rear || s === 1) {
              for (const q of [-1, 1]) windowBox(a, q * center, 0.768, 0.152, width + 0.129)
              garland(a, 0, 2.179, 0.161, w - 0.069, 0.123, 15, false)
            }
          }
          if (h > 3.23 && c.shape !== 'cross') {
            a.box('timber', C.honey, 0, 2.468, 0.085, w, 0.123, 0.096)
            for (const q of [-1, 1]) {
              frame(a, q * w * 0.217, 2.874, 0.076, 0.526, 0.492, C.ivory, 0)
              a.beam('timber', C.honey, [q * w * 0.459, 2.442, 0.086], [q * w * 0.321, 3.416, 0.086], 0.084, 0.061)
            }
          }
        }
        if (!rear && s > 0) {
          for (const k of [-1, 1]) {
            const u = k * (w * 0.5 - 0.193)
            a.box('timber', beam, u, 2.09, 0.073, 0.098, 1.141, 0.114)
          }
        }
      })
    }
    if (c.shape === 'cross') crossRoof(a, life, c)
    else if (c.shape === 'hip') hippedRoof(a, c)
    else {
      gable(a, w, d, h, rise, wall, c.shape)
      pitchedRoof(a, life, c)
    }
    if (c.chimney) stack(a, life, c)
    if (ginger || c.shape === 'porch') star(a, 0, h + rise * 0.764, d * 0.5 + 0.259, 0.143, false)
  })
}

function clockFace(a: Craft, life: VillageLife, x: number, y: number, z: number, r: number) {
  a.column('timber', C.blackwood, x, y, z, r * 1.205, 0.172, r * 1.196, 36, PI * 0.5)
  a.column('enamel', C.rail, x, y, z + 0.081, r * 1.14, 0.092, r * 1.088, 36, PI * 0.5)
  a.ring('brass', C.brass, x, y, z + 0.128, r * 1.028, r * 0.069, 0, 36)
  a.sign(x, y, z + 0.151, r * 2.123, r * 2.123, 'clock')
  a.block(x, y, z + 0.174, 0, () => life.dial(a.pose(), r))
  a.ball('brass', C.brass, x, y, z + 0.213, 0.077, 0.077, 0.048)
  for (let i = 0; i < 12; i++) {
    const u = x + 1.154 * r * Math.sin((i * PI) / 6),
      v = y + 1.154 * r * Math.cos((i * PI) / 6)
    a.light(u, v, z + 0.111, 0.024, C.sun, 2.45)
  }
}
function tower(a: Craft, life: VillageLife) {
  a.block(-9.45, 0, -4.35, 0.246, () => {
    a.phase = 0.088
    a.stamp(0, 0, 4.97, 4.97, 0.84)
    // Square bell house, dressed timber corners and panelled galleries.
    a.box('timber', C.wood, 0, 3.255, 0, 2.138, 6.604, 2.138)
    for (const [y, size, h, tone] of [
      [0.29, 2.322, 0.581, C.slate],
      [2.835, 2.331, 0.259, C.blackwood],
      [4.812, 2.319, 0.226, C.wood],
      [6.806, 2.411, 0.199, C.blackwood],
    ]) {
      a.box('timber', tone, 0, y, 0, size, h, size)
      a.box('brass', C.oldBrass, 0, y + 0.46 * h, 0, size + 0.054, 0.041, size + 0.054)
      a.snow(0, y + 0.715 * h, 0, size + 0.142, 0.139, size + 0.142, 1)
    }
    for (let i = 0; i < 4; i++) {
      a.block(0, 0, 0, i * PI * 0.5, () => {
        a.box('timber', 0xa4573a, 0, 3.511, 1.069, 1.859, 6.172, 0.073)
        for (const s of [-1, 1]) {
          a.box('timber', C.blackwood, s * 0.988, 3.39, 1.07, 0.147, 6.611, 0.173)
          a.box('timber', C.ivory, s * 0.94, 5.852, 1.153, 0.082, 1.912, 0.073)
          a.beam('timber', C.cream, [s * 0.925, 4.945, 1.165], [s * 0.524, 5.327, 1.165], 0.091, 0.075)
          a.beam('timber', C.cream, [s * 0.925, 6.732, 1.165], [s * 0.551, 6.327, 1.165], 0.091, 0.075)
          frame(a, s * 0.476, 3.872, 1.105, 0.519, 0.945, C.honey, 0)
          a.ring('timber', C.ivory, s * 0.476, 4.338, 1.196, 0.283, 0.044, 0, 16, 0, PI)
          a.column('illuminated', 0xffc163, s * 0.476, 4.338, 1.123, 0.255, 0.071, 0.255, 18, PI * 0.5)
        }
        clockFace(a, life, 0, 5.816, 1.127, 0.697)
        if (i === 0) door(a, 0, 1.092, 2.181, C.ivory, true)
        else frame(a, 0, 1.476, 1.101, 0.902, 1.182, C.honey, 0)
        garland(a, 0, 4.899, 1.27, 2.21, 0.168, 12, false)
        garland(a, 0, 6.861, 1.293, 2.46, 0.141, 14, false)
        a.pool(0, 1.919, 2.745, 2.604, 0.335)
      })
    }
    // Shallow concave copper spire with contrasting exposed ribs and snow skirts.
    const section = [
      [6.913, 1.387, 0x28585b],
      [7.137, 1.137, 0x2d6363],
      [7.419, 0.691, 0x36716f],
      [8.014, 0.395, 0x347176],
      [9.031, 0.078, 0x2f6568],
    ]
    for (let i = 1; i < section.length; i++) {
      const [y0, r0] = section[i - 1],
        [y1, r1, tone] = section[i]
      a.block(0, 0, 0, PI * 0.25, () => {
        a.column('enamel', tone, 0, (y0 + y1) * 0.5, 0, r0 * Math.SQRT2, y1 - y0, r1 * Math.SQRT2, 4)
      })
      for (const sx of [-1, 1])
        for (const sz of [-1, 1]) {
          a.beam('brass', C.oldBrass, [sx * r0, y0, sz * r0], [sx * r1, y1, sz * r1], 0.031, 0.031, 6)
        }
      if (i === 1 || i === 3) {
        a.block(0, 0, 0, PI * 0.25, () => {
          a.column('snow', C.snow, 0, y0 + 0.037, 0, (r0 + 0.046) * Math.SQRT2, 0.085, (r0 - 0.015) * Math.SQRT2, 4)
        })
      }
    }
    for (let k = 0; k < 4; k++) {
      a.block(0, 0, 0, k * PI * 0.5, () => {
        a.snow(0, 7.031, 1.295, 2.751, 0.148, 0.305, 1)
        for (let i = 0; i < 11; i++) {
          const h = a.rand(0.082, 0.304)
          a.column('ice', C.ice, a.rand(-1.28, 1.28), 6.924 - h * 0.5, 1.341, 0.003, h, 0.029, 5)
        }
        a.snow(0.014, 7.528, 0.64, 1.371, 0.129, 0.257, 0)
        a.light(0.011, 8.131, 0.364, 0.061, 0xffdd8b, 3)
      })
    }
    a.column('brass', C.brass, 0, 9.212, 0, 0.043, 0.622, 0.017)
    a.ball('brass', C.brass, 0, 9.046, 0, 0.133, 0.151, 0.133, 2)
    a.ball('brass', C.brass, 0, 9.328, 0, 0.067)
    star(a, 0, 9.503, 0, 0.156, false)
  })
}

/** Coordinates follow the same ellipse as the railway. Buildings sit back from the
 * two market aisles and leave the lake and town-square sight lines unobstructed. */
export function houses(a: Craft, life: VillageLife) {
  tower(a, life)
  const town: Chalet[] = [
    {
      x: -11.976,
      z: -4.035,
      yaw: 0.201,
      w: 2.703,
      d: 2.554,
      h: 3.557,
      rise: 2.275,
      wall: 0x85432a,
      beam: C.cream,
      roof: C.slate,
      shape: 'chapel',
    },
    {
      x: -5.657,
      z: -3.649,
      yaw: 0.079,
      w: 3.126,
      d: 2.683,
      h: 2.721,
      rise: 2.377,
      wall: 0xaa5930,
      beam: C.ivory,
      roof: 0x935237,
      ginger: true,
      shop: 'ginger',
      chimney: true,
      dormer: 1,
      shape: 'round',
    },
    {
      x: -8.471,
      z: 0.052,
      yaw: 0.062,
      w: 3.213,
      d: 2.613,
      h: 3.728,
      rise: 1.119,
      wall: 0x9c352f,
      beam: 0xefd7b4,
      roof: C.copper,
      shop: 'coffee',
      chimney: true,
      porch: true,
      shape: 'cross',
    },
    {
      x: -12.858,
      z: 0.327,
      yaw: 0.728,
      w: 3.049,
      d: 2.521,
      h: 2.908,
      rise: 1.691,
      wall: 0x38564b,
      beam: C.honey,
      roof: 0x723a31,
      shop: 'gifts',
      shutters: true,
      chimney: true,
      shape: 'hip',
    },
    {
      x: 12.447,
      z: -0.272,
      yaw: -0.491,
      w: 3.256,
      d: 2.767,
      h: 2.983,
      rise: 2.473,
      wall: 0x913f36,
      beam: C.ivory,
      roof: C.copper,
      shop: 'lodge',
      chimney: true,
      porch: true,
      dormer: -1,
      shape: 'porch',
    },
    {
      x: -4.044,
      z: -7.763,
      yaw: -0.152,
      w: 2.679,
      d: 2.147,
      h: 2.674,
      rise: 1.391,
      wall: C.holly,
      beam: C.honey,
      roof: C.wood,
      rear: true,
      shape: 'hip',
    },
    {
      x: -0.345,
      z: -7.519,
      yaw: 0.087,
      w: 3.242,
      d: 2.479,
      h: 3.069,
      rise: 2.026,
      wall: 0x874a34,
      beam: C.ivory,
      roof: C.slate,
      rear: true,
      chimney: true,
      shape: 'cross',
    },
    {
      x: 3.016,
      z: -7.865,
      yaw: -0.143,
      w: 2.381,
      d: 2.013,
      h: 2.181,
      rise: 1.537,
      wall: 0x93312e,
      beam: C.honey,
      roof: C.wood,
      rear: true,
      shape: 'round',
    },
  ]
  for (const c of town) cabin(a, life, c)
}

/** Front-facing timber dormer, with its own little ridge and recessed panes. */
function attic(a: Craft, x: number, y: number, z: number, w: number, h: number, tone: number, red = false) {
  a.block(x, y, z, 0, () => {
    a.box('timber', tone, 0, h * 0.438, -0.391, w, h * 0.918, 1.077)
    const gablePanel = surface(
      [
        [-w * 0.51, h * 0.881, 0.149],
        [w * 0.51, h * 0.881, 0.149],
        [0, h * 0.94 + w * 0.386, 0.149],
      ],
      [0, 1, 2],
    )
    a.put('timber', tone, gablePanel, 0, 0, 0)
    gablePanel.dispose()
    for (const s of [-1, 1]) {
      a.box('timber', C.ivory, s * w * 0.449, h * 0.462, 0.139, 0.066, h * 0.938, 0.077)
      a.stage(s * w * 0.285, h * 0.939 + w * 0.159, -0.292, -s * 0.624, () => {
        a.box('timber', red ? C.rose : C.holly, 0, 0, 0, w * 0.769, 0.108, 1.307)
        a.box('timber', C.ivory, 0, -0.029, 0.664, w * 0.804, 0.093, 0.091)
        a.snow(0, 0.102, -0.015, w * 0.831, 0.153, 1.45, 1)
      })
    }
    if (w > 1.131) {
      for (const s of [-1, 1]) frame(a, s * w * 0.196, h * 0.467, 0.157, w * 0.287, h * 0.646, C.honey, 0)
      windowBox(a, 0, -0.027, 0.231, w * 0.862)
    } else {
      frame(a, 0, h * 0.459, 0.157, w * 0.573, h * 0.648, C.ivory, 0)
      a.snow(0, 0.019, 0.213, w * 0.887, 0.087, 0.23, 0)
    }
  })
}

/** A broad street-facing slope with a pair of snowy attic gables and
 * half-timbered upper storey differentiates the café from the chapel. */
function crossRoof(a: Craft, life: VillageLife, c: Chalet) {
  const { w, d, h, rise, wall, rear } = c
  a.block(0, 0, 0, PI / 2, () => {
    gable(a, d, w, h, rise, wall)
    pitchedRoof(a, life, { ...c, w: d, d: w })
  })
  if (!rear) {
    for (const s of [-1, 1]) {
      attic(a, s * w * 0.227, h + 0.182, d * 0.5 + 0.099, 0.892, 0.793, wall)
      a.block(0, 0, s * d * 0.5, s < 0 ? PI : 0, () => {
        for (const i of [-1, 1]) {
          frame(a, i * w * 0.237, 3.102, 0.051, 0.531, 0.475, C.ivory, 0)
          if (s > 0) windowBox(a, i * w * 0.237, 2.784, 0.155, 0.826)
          a.box('timber', C.ivory, i * w * 0.407, 3.086, 0.065, 0.061, 0.89, 0.046)
          a.beam('timber', C.ivory, [i * w * 0.108, 2.774, 0.085], [0, 3.494, 0.085], 0.052, 0.057)
        }
        a.box('timber', C.ivory, 0, 3.093, 0.067, 0.075, 0.843, 0.058)
        a.box('timber', C.ivory, 0, 2.691, 0.044, w, 0.071, 0.074)
        garland(a, 0, h - 0.152, 0.419, w + 0.398, 0.122, 17, false)
      })
    }
  }
}

/** Swept hipped roof for the toy shop. The eaves flare into a shallower
 * shoulder before tapering to a gilded, snow-capped ridge. */
function hippedRoof(a: Craft, c: Chalet) {
  const { w, d, h, rise, roof } = c
  const rx = w * 0.5 + 0.286,
    rz = d * 0.5 + 0.292
  const rows = [
    [rx, rz, h - 0.108],
    [rx + 0.026, rz + 0.021, h + 0.089],
    [rx - 0.394, rz - 0.39, h + rise * 0.21],
    [rx * 0.548, rz * 0.481, h + rise * 0.726],
    [rx * 0.214, 0.04, h + rise],
  ]
  const corners = [
    [-1, 1],
    [1, 1],
    [1, -1],
    [-1, -1],
  ]
  for (let i = 0; i < 4; i++) {
    const [sx, sz] = corners[i],
      [tx, tz] = corners[(i + 1) % 4]
    const trace: Point[] = []
    for (let r = 1; r < rows.length; r++) {
      const [u, v, y] = rows[r],
        [l, k, b] = rows[r - 1]
      const face: Point[] = [
        [sx * l, b, sz * k],
        [tx * l, b, tz * k],
        [sx * u, y, sz * v],
        [tx * u, y, tz * v],
      ]
      const g = surface(face, [0, 1, 2, 2, 1, 3])
      a.put(r === 1 ? 'timber' : 'snow', r === 1 ? roof : C.snow, g, 0, 0, 0)
      g.dispose()
      trace.push([sx * u, y + 0.012, sz * v])
    }
    a.wire('snow', C.snow, trace, 0.043)
    const front = i % 2 === 0
    a.block(0, h - 0.084, 0, (i * PI) / 2, () => {
      const span = front ? rx : rz,
        out = front ? rz : rx
      a.box('timber', C.blackwood, 0, -0.011, out - 0.048, span * 2, 0.175, 0.137)
      a.box('timber', C.honey, 0, -0.084, out + 0.018, span * 2 + 0.041, 0.041, 0.032)
      a.snow(0, 0.137, out - 0.061, span * 2 + 0.161, 0.179, 0.316, 1)
      garland(a, 0, 0.022, out + 0.064, span * 2 - 0.067, 0.079, 14, false)
    })
  }
  a.snow(0, h + rise, 0, rx * 0.551, 0.19, 0.316, 1)
  if (!c.rear) {
    attic(a, 0, h + 0.239, d * 0.5 - 0.079, 1.403, 0.956, c.wall, true)
    a.column('brass', C.brass, 0, h + rise + 0.151, 0, 0.038, 0.382, 0.032)
    a.ball('brass', C.brass, 0, h + rise + 0.351, 0, 0.094)
  }
}
