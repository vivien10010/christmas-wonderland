import { terrain } from '../world/terrain'
import { Craft, C, PI } from './craft'
import { bow, garland, holly } from './decor'

/** The sleigh road enters through a pair of low, hand-hewn snow fences.
 * Every timber span follows the slope between the two adjacent post feet. */
function entranceLamp(a: Craft) {
  a.column('brass', C.oldBrass, 0, 0.706, 0, 0.179, 0.052, 0.157, 8)
  a.column('enamel', C.rail, 0, 0.77, 0, 0.124, 0.081, 0.104, 8)
  a.column('brass', C.brass, 0, 0.831, 0, 0.139, 0.042, 0.177, 8)
  a.column('illuminated', 0xffbb54, 0, 1.014, 0, 0.136, 0.34, 0.167, 8, 0, 0, 2.19)
  for (let j = 0; j < 8; j++) {
    const angle = ((j + 0.5) * PI) / 4,
      x = Math.cos(angle),
      z = Math.sin(angle)
    a.beam('enamel', C.rail, [x * 0.144, 0.845, z * 0.144], [x * 0.175, 1.17, z * 0.175], 0.014, 0.012, 6)
  }
  a.column('brass', C.oldBrass, 0, 1.19, 0, 0.205, 0.052, 0.211, 8)
  a.column('enamel', C.spruce, 0, 1.272, 0, 0.22, 0.141, 0.045, 8)
  a.ball('snow', C.snow, 0, 1.295, 0.011, 0.227, 0.095, 0.222)
  a.column('brass', C.brass, 0, 1.369, 0, 0.038, 0.108, 0.019, 8)
  a.ball('brass', C.brass, 0, 1.443, 0, 0.042, 0.047, 0.042)
  a.pool(0, 0, 2.1, 2.15, 0.77, 0.065, 0xffa45b)
}
export function approach(a: Craft) {
  for (const side of [-1, 1]) {
    const trail = [5.48, 6.49, 7.5, 8.51, 9.52, 10.46, 11.31].map((u, i) => {
      const x = u * side - 0.725,
        z = [15.49, 15.21, 14.79, 14.18, 13.42, 12.54, 11.48][i]
      return { x, y: terrain(x, z) - 0.038, z }
    })
    for (const [i, { x, y, z }] of trail.entries()) {
      const scale = i === 0 ? 0.915 : i === 3 ? 0.82 : 0.88
      const post = i === 0 || i === 3
      a.block(
        x,
        y,
        z,
        side * 0.34,
        () => {
          a.phase = 0.18 + i * 0.064
          a.box('timber', C.blackwood, 0, 0.247, 0, 0.21, 0.84, 0.21)
          a.box('timber', C.cedar, 0, 0.603, 0, 0.272, 0.105, 0.272)
          a.box('brass', C.oldBrass, 0, 0.564, 0, 0.267, 0.027, 0.267)
          if (post) entranceLamp(a)
          else a.ball('snow', C.snow, 0, 0.684, 0, 0.18, 0.073, 0.176)
          if (i < 5) {
            holly(a, -0.021, 0.521, 0.123, 0.185, -0.61, true)
            holly(a, 0.029, 0.495, 0.124, 0.19, 0.51, true)
            bow(a, 0, 0.461, 0.16, 0.15)
          }
        },
        0,
        0,
        scale,
      )
      if (i === 0) continue
      const other = trail[i - 1],
        dx = x - other.x,
        dz = z - other.z,
        dy = y - other.y
      const len = Math.hypot(dx, dz, dy)
      const yaw = Math.atan2(-side * dz, side * dx)
      a.block(
        x - dx * 0.5,
        y - dy * 0.5,
        z - dz * 0.5,
        yaw,
        () => {
          a.phase = 0.23 + i * 0.093
          a.box('timber', C.oak, 0, 0.17, 0, len - 0.1, 0.111, 0.124)
          a.box('timber', C.cedar, 0, 0.439, 0, len - 0.1, 0.101, 0.137)
          a.snow(0, 0.525, 0, len - 0.114, 0.138, 0.172, 1)
          garland(a, 0, 0.454, 0.106, len - 0.074, 0.146, 8, true)
        },
        0,
        Math.asin((side * dy) / len),
      )
    }
  }
}
