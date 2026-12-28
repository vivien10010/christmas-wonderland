import { Group, Matrix4 } from 'three'
import { clockwork } from '../core/clockwork'
import { pool } from '../core/accents'
import {
  Casting,
  coat,
  type Coating,
  Detail,
  lamp,
  mold,
  out,
  paint as c,
  random,
  sides,
  TAU,
  up,
  v,
} from './atelier'
import { Marquee } from './fx'
import { Railway, STATION, RAIL } from './railway'
import { bow, lettering, parcel, star, wreath } from './trim'

/** All station dimensions are relative to the rails. The front door faces local −Z. */
export function station(parent: Group, path: Railway, finish: Coating, detail: Detail) {
  const root = mold(parent, 'North Pole Halt')
  root.applyMatrix4(path.frame(STATION))
  const m = new Casting(),
    fine = new Casting()
  const bulbs = new Marquee(),
    rand = random(87)
  const red = coat(0x91342c, 0.72, 0.035),
    pine = coat(0x154839, 0.63, 0.1)
  const plaster = coat(0xffdfae, 0.72, 0.03),
    stone = coat(0x6a6569, 0.81, 0.03)
  const glass = lamp(0xffb861, 1.34)
  const front = v(0, 0, -1)
  const roof = (w: number, d: number, rise: number) => {
    const slope = Math.atan2(rise, w),
      length = Math.hypot(w, rise)
    for (const sign of sides) {
      const angle = -slope * sign
      m.box(c.dark, sign * w * 0.5, rise * 0.5, 0, length + 0.103, 0.135, d, angle)
      m.box(pine, sign * w * 0.5, rise * 0.5 + 0.075, 0, length + 0.123, 0.117, d + 0.033, angle)
      m.beveled(c.snow, sign * w * 0.5, rise * 0.5 + 0.195, 0, length + 0.174, 0.221, d + 0.143, 0.1, angle)
      m.rod(c.snow, v(w * sign, 0.18, -d * 0.5), v(w * sign, 0.18, d * 0.5), 0.135, 10)
      for (const side of sides) {
        m.box(c.oak, sign * w * 0.5, rise * 0.5, side * (d * 0.5 + 0.041), length + 0.109, 0.13, 0.09, angle)
        m.box(
          plaster,
          sign * w * 0.5,
          rise * 0.5 - 0.045,
          side * (d * 0.5 + 0.093),
          length + 0.078,
          0.045,
          0.023,
          angle,
        )
      }
    }
    m.rod(c.snow, v(0, rise + 0.18, -d * 0.5), v(0, rise + 0.18, d * 0.5), 0.137, 10, 0.137, true)
  }
  // Snow-covered masonry platform; the rail-side edge bows gently with the curve.
  m.beveled(stone, 0, -0.048, 2.49, 7.31, 0.431, 3.35, 0.035)
  m.box(c.oak, 0, 0.165, 2.49, 7.36, 0.104, 3.367)
  m.beveled(c.snow, 0, 0.229, 2.476, 7.38, 0.061, 3.394, 0.03)
  m.box(c.wood, 0, 0.257, 1.593, 5.611, 0.035, 1.17)
  for (let i = 0; i < 28; i++)
    fine.box(i % 2 ? c.oak : c.wood, -2.694 + i * 0.199, 0.275, 1.591, 0.188, 0.032, 1.156)
  for (let i = 0; i < 19; i++) {
    fine.box(i % 2 ? coat(0x7e7473) : stone, -3.43 + i * 0.381, 0.036, 0.815, 0.369, 0.197, 0.061)
    m.box(c.gold, -3.45 + i * 0.384, 0.177, 0.783, 0.226, 0.038, 0.036)
  }

  // Painted tongue-and-groove siding and half timbering.
  m.box(red, 0, 1.19, 3.015, 4.733, 1.861, 2.03)
  m.box(c.dark, 0, 0.426, 3.015, 4.831, 0.314, 2.081)
  for (const side of sides) {
    const z = 3.015 + side * 1.028
    for (let i = -11; i <= 11; i++) {
      const x = i * 0.204
      m.box(i % 2 ? coat(0xa03e31) : red, x, 1.327, z, 0.197, 1.493, 0.037)
      if (i % 4 === 0) m.box(c.dark, x, 1.23, z + 0.046 * side, 0.08, 1.912, 0.097)
    }
    m.box(c.oak, 0, 1.936, z, 4.844, 0.155, 0.155)
    m.box(plaster, 0, 0.565, z + 0.041 * side, 4.759, 0.075, 0.08)
    for (const sign of sides) {
      const x = sign * 1.414
      m.box(c.oak, x, 1.236, z + 0.05 * side, 1.061, 1.161, 0.129)
      m.beveled(glass, x, 1.25, z + 0.115 * side, 0.907, 0.943, 0.083, 0.035)
      m.box(plaster, x, 1.29, z + 0.166 * side, 0.957, 0.046, 0.045)
      for (const d of sides) m.box(c.wood, x + d * 0.167, 1.264, z + 0.168 * side, 0.039, 0.97, 0.039)
      m.box(pine, x, 0.745, z + 0.123 * side, 1.146, 0.081, 0.246)
      m.beveled(c.snow, x, 0.793, z + 0.193 * side, 1.119, 0.065, 0.133, 0.026)
      m.box(plaster, 2.342 * sign, 1.199, z, 0.122, 1.868, 0.153)
    }
    m.box(plaster, 0, 1.054, z + side * 0.079, 0.986, 1.649, 0.111)
    m.box(pine, 0, 1.032, z + side * 0.126, 0.873, 1.573, 0.104)
    m.box(c.gold, 0, 1.357, z + side * 0.178, 0.582, 0.737, 0.035)
    m.box(glass, 0, 1.357, z + side * 0.207, 0.509, 0.671, 0.025)
    m.box(pine, 0, 1.393, z + side * 0.224, 0.534, 0.032, 0.026)
    m.box(c.oak, 0, 0.625, z + side * 0.196, 0.654, 0.431, 0.039)
    m.disc(c.brass, v(-0.311, 0.967, z + side * 0.206), out, 0.045, 0.11, 9)
    m.box(red, side * 2.363, 2.057, 3.01, 0.065, 0.237, 2.062)
    m.face(
      c.oak,
      v(2.371 * side, 2.037, 3.01 + side),
      v(2.371 * side, 2.037, 3.01 - side),
      v(2.371 * side, 3.082, 3.01),
    )
    m.box(c.oak, side * 2.362, 1.231, 3.01, 0.139, 1.165, 1.06)
    m.box(glass, side * 2.44, 1.248, 3.01, 0.032, 0.962, 0.892)
    m.box(plaster, side * 2.471, 1.283, 3.01, 0.061, 0.044, 1.019)
    m.box(c.wood, side * 2.475, 1.264, 3.01, 0.042, 0.978, 0.054)
    // The gable ends face the passing locomotive. Recess the glazing into
    // carved surrounds and tuck a little spruce into each window box.
    const end = new Matrix4().makeRotationY(Math.PI * 0.5 * side).setPosition(2.468 * side, 0, 3.01)
    fine.at(end, () => {
      for (let j = -6; j <= 6; j++) {
        const y = 1.316 + j * 0.119
        for (const sign of sides)
          fine.box(j % 2 ? red : coat(0x9f412f), 0.757 * sign, y, -0.091, 0.45, 0.112, 0.073)
      }
      for (const sign of sides) {
        fine.box(plaster, 0.486 * sign, 1.275, 0.026, 0.056, 1.025, 0.074)
        fine.box(pine, 0.581 * sign, 1.273, -0.028, 0.096, 1.133, 0.059)
        for (let i = -3; i <= 3; i++)
          fine.box(c.sage, 0.581 * sign, 1.274 + 0.127 * i, 0.011, 0.106, 0.083, 0.027, 0, -0.18)
        fine.box(c.wood, 0.231 * sign, 1.29, 0.028, 0.023, 0.954, 0.048)
        fine.box(c.oak, sign * 0.844, 1.628, -0.082, 0.13, 0.752, 0.107)
      }
      fine.box(c.oak, 0, 1.849, 0, 1.357, 0.105, 0.164)
      fine.box(plaster, 0, 1.792, 0.039, 1.125, 0.066, 0.092)
      fine.beveled(c.snow, 0, 1.91, 0.021, 1.343, 0.092, 0.187, 0.042)
      fine.box(c.fir, 0, 0.766, 0.071, 1.21, 0.166, 0.229)
      fine.box(c.brass, 0, 0.81, 0.19, 1.23, 0.027, 0.021)
      for (let i = -5; i <= 5; i++) {
        fine.ellipse(
          i % 2 ? c.fir : c.sage,
          i * 0.108,
          0.869,
          0.108,
          0.115,
          0.098 + rand() * 0.052,
          0.102,
          7,
          4,
          rand() - 0.5,
        )
        fine.ellipse(
          i % 2 ? c.berry : c.scarlet,
          i * 0.108 + 0.026,
          0.912 + rand() * 0.025,
          0.201,
          0.034,
          0.033,
          0.034,
          7,
          3,
        )
        if (i % 2) fine.ellipse(c.snow, i * 0.109 - 0.031, 0.953, 0.118, 0.109, 0.047, 0.081, 8, 4)
      }
      // Date medallion and the gilded verge of the station loft.
      fine.box(plaster, 0, 2.108, -0.062, 2.205, 0.057, 0.159)
      for (const edge of sides) {
        fine.box(pine, 0.632 * edge, 2.315, -0.074, 0.097, 0.648, 0.091, -edge * 0.66)
        fine.box(c.brass, 0.578 * edge, 2.518, -0.027, 1.32, 0.051, 0.043, -edge * 0.734)
        fine.box(c.oak, 0.293 * edge, 2.384, -0.046, 0.079, 0.511, 0.087)
      }
      fine.disc(c.gold, v(0, 2.456, 0.023), out, 0.268, 0.063, 24)
      fine.disc(c.garnet, v(0, 2.456, 0.06), out, 0.239, 0.034, 24)
      lettering(fine, '25', v(0, 2.448, 0.095), out, 0.276, 0.211, 0.028, lamp(0xffda8c, 0.68))
      star(fine, v(0, 2.841, 0.049), out, 0.119)
    })
    for (let k = -10; k <= 10; k++) {
      const z = 3.01 + 0.118 * k
      bulbs.bulb(v(2.736 * side, 3.203 - 0.108 * Math.abs(k), z), 0.022, k / 21, 0.58, 0.77)
      if (k % 3 !== 0)
        fine.rod(
          c.frost,
          v(side * 2.697, 3.222 - 0.108 * Math.abs(k), z),
          v(side * 2.697, 3.117 - rand() * 0.184 - 0.108 * Math.abs(k), z + 0.027 * rand()),
          0.022,
          6,
          0.003,
        )
    }
  }
  m.at(new Matrix4().makeRotationY(Math.PI / 2).setPosition(0, 1.944, 3.012), () => roof(1.423, 5.372, 1.294))
  m.box(c.oak, 1.612, 2.96, 3.303, 0.356, 1.052, 0.363)
  m.box(c.dark, 1.612, 3.477, 3.303, 0.442, 0.135, 0.427)
  m.beveled(c.snow, 1.612, 3.573, 3.303, 0.467, 0.117, 0.46, 0.039)
  m.disc(c.soot, v(1.612, 3.638, 3.303), up, 0.131, 0.155, 12)
  for (let k = 0; k < 4; k++) fine.box(c.dark, 1.612, 3.02 + 0.097 * k, 3.303, 0.367, 0.017, 0.373)
  fine.disc(c.brass, v(1.612, 3.709, 3.303), up, 0.155, 0.049, 12)
  const flue = root.localToWorld(v(1.612, 3.74, 3.303))

  // A continuous snow blanket with soft wind-sculpted pockets at the eaves.
  for (let k = 0; k < 27; k++) {
    const x = -2.59 + k * 0.196
    if (Math.abs(x) < 1.09) continue
    fine.ellipse(c.snow, x, 2.155, 1.552, 0.16 + 0.16 * rand(), 0.06 + 0.041 * rand(), 0.131 + 0.061 * rand(), 9, 4)
    if (k % 4) fine.rod(c.frost, v(x, 2.055, 1.481), v(x - 0.006, 1.91 - rand() * 0.097, 1.474), 0.024, 7, 0.002)
  }
  // Projecting clock gable, waiting canopy, brackets and cast station board.
  m.box(pine, 0, 2.025, 1.568, 5.287, 0.137, 1.274)
  m.beveled(c.snow, 0, 2.144, 1.574, 5.354, 0.161, 1.343, 0.074)
  m.box(c.oak, 0, 1.988, 0.935, 5.332, 0.179, 0.143)
  m.box(plaster, 0, 1.912, 0.897, 5.303, 0.041, 0.076)
  for (const side of sides) {
    const x = 2.406 * side
    m.box(c.dark, x, 1.125, 1.134, 0.132, 1.748, 0.143)
    m.box(plaster, x, 0.455, 1.134, 0.193, 0.375, 0.201)
    m.box(pine, x, 0.647, 1.134, 0.212, 0.073, 0.215)
    m.box(c.wood, x - 0.279 * side, 1.715, 1.134, 0.748, 0.079, 0.092, -0.772 * side)
    m.box(c.oak, x, 1.704, 1.422, 0.079, 0.099, 0.798, 0, -0.68)
    m.box(c.ivory, x, 1.683, 1.134, 0.163, 0.095, 0.16)
    m.box(red, x, 1.131, 0.997, 0.041, 0.756, 0.041)
    m.disc(c.amber, v(x, 1.271, 0.959), out, 0.083, 0.087, 10)
    bow(fine, x, 1.513, 0.98, 0.176)
  }
  m.box(red, 0, 2.381, 1.604, 1.724, 0.756, 1.739)
  m.face(c.oak, v(0.856, 2.706, 0.733), v(-0.856, 2.706, 0.733), v(0, 3.448, 0.733))
  m.at(new Matrix4().makeTranslation(0, 2.568, 1.619), () => roof(1.006, 2.125, 0.934))
  m.disc(c.iron, v(0, 2.779, 0.691), out, 0.333, 0.091, 32)
  m.disc(c.gold, v(0, 2.779, 0.627), out, 0.301, 0.07, 30)
  m.disc(lamp(0xffcd82, 0.898), v(0, 2.779, 0.586), out, 0.266, 0.033, 48)
  for (let k = 0; k < 12; k++) {
    const t = (TAU * k) / 12
    m.box(c.soot, 0.226 * Math.cos(t), 2.779 + 0.226 * Math.sin(t), 0.557, 0.045, 0.019, 0.017, t)
  }
  const pivot = v(0, 2.779, 0.548)
  fine.hoop(c.dark, v(0, 2.779, 0.563), out, 0.257, 0.011, 40)
  for (let k = 0; k < 60; k++) {
    if (k % 5 === 0) continue
    const t = (TAU * k) / 60
    fine.box(c.dark, 0.231 * Math.cos(t), 2.779 + 0.231 * Math.sin(t), 0.558, 0.016, 0.006, 0.011, t)
  }
  const placement = new Matrix4()
    .makeRotationY(Math.PI)
    .scale(v(0.44, 0.44, 0.44))
    .setPosition(pivot)
  const { needles, tick } = clockwork([{ frame: placement, r: 0.519 }])
  needles.name = 'Station clock • escapement'
  root.add(needles)
  m.disc(c.brass, v(0, 2.779, 0.523), out, 0.022, 0.049, 12)
  m.beveled(c.brass, 0, 2.193, 0.761, 2.164, 0.461, 0.139, 0.044)
  m.box(c.garnet, 0, 2.193, 0.68, 2.067, 0.378, 0.035)
  lettering(m, 'NORTH POLE', v(0, 2.192, 0.643), front, 1.811, 0.221, 0.023, lamp(0xffdb8e, 0.81))
  for (const side of sides) {
    const at = (j: number) => v(side * (0.066 + j * 0.206), 1.931 - 0.195 * Math.sin((Math.PI * j) / 12), 0.833)
    for (let j = 0; j < 12; j++) {
      m.rod(c.pine, at(j), at(j + 1), 0.051, 7)
      bulbs.bulb(at(j).add(v(0, -0.056, -0.031)), 0.028, j / 24, 0.521 + j * 0.014, 0.86)
    }
    for (let i = 0; i < 11; i++) {
      bulbs.bulb(v(side * (0.03 + i * 0.1), 3.443 - 0.093 * i, 0.495), 0.025, i / 33, 0.433 + 0.011 * i, 0.84)
      const x = side * (1.24 + i * 0.136)
      fine.rod(c.frost, v(x, 2.064, 0.915), v(x, 1.948 - rand() * 0.147, 0.915), 0.025, 6, 0.002)
    }
    m.disc(c.iron, v(3.19 * side, 0.954, 1.23), up, 0.046, 1.451, 9)
    m.disc(c.brass, v(3.19 * side, 1.556, 1.23), up, 0.129, 0.087, 8)
    m.disc(lamp(0xffc572, 2.142), v(3.19 * side, 1.737, 1.23), up, 0.101, 0.296, 8, 0.135)
    m.disc(c.fir, v(3.19 * side, 1.93, 1.23), up, 0.181, 0.116, 8, 0.041)
    m.ellipse(c.snow, 3.19 * side, 1.97, 1.23, 0.141, 0.067, 0.137, 8, 4)
    const postX = 3.19 * side
    fine.disc(c.iron, v(postX, 0.4, 1.23), up, 0.108, 0.274, 10, 0.062)
    for (const y of [0.3, 0.57, 1.17, 1.43])
      fine.disc(c.gold, v(postX, y, 1.23), up, y < 0.4 ? 0.126 : 0.069, 0.029, 12)
    fine.disc(c.iron, v(postX, 1.896, 1.23), up, 0.164, 0.039, 8)
    fine.disc(c.brass, v(postX, 1.926, 1.23), up, 0.179, 0.023, 8)
    fine.disc(c.brass, v(postX, 2.044, 1.23), up, 0.027, 0.112, 7)
    fine.ellipse(c.gold, postX, 2.096, 1.23, 0.043, 0.046, 0.043, 8, 4)
    for (let n = 0; n < 6; n++) {
      const t = (n * TAU) / 6
      fine.rod(
        c.iron,
        v(postX + 0.109 * Math.cos(t), 1.586, 1.23 + 0.109 * Math.sin(t)),
        v(postX + 0.139 * Math.cos(t), 1.886, 1.23 + 0.139 * Math.sin(t)),
        0.013,
        5,
      )
    }
    for (let j = 0; j < 11; j++)
      fine.ellipse(
        j % 2 ? c.sage : c.pine,
        postX + 0.055 * Math.cos(j * 1.38),
        1.206 + j * 0.031,
        1.23 + 0.055 * Math.sin(j * 1.38),
        0.051,
        0.065,
        0.052,
        6,
        3,
        j * 0.19,
      )
    bow(fine, postX, 1.466, 1.137, 0.129)
    bulbs.bulb(v(postX, 1.723, 1.102), 0.061, 0.03, 0.55, 0.59)
    // Cast-iron station furniture. The slats look out into the pines.
    const seat = new Matrix4().makeRotationY(Math.PI * 0.5 * side).setPosition(2.995 * side, 0, 2.91)
    m.at(seat, () => {
      for (let k = -1; k <= 1; k++) {
        m.box(k ? c.oak : c.wood, 0, 0.568, k * 0.126, 1.29, 0.061, 0.116)
        m.box(k ? c.wood : c.oak, 0, 0.782 + k * 0.113, -0.195, 1.29, 0.103, 0.05)
      }
      for (const leg of sides) {
        m.box(c.iron, 0.503 * leg, 0.416, 0, 0.063, 0.32, 0.289)
        m.box(c.iron, 0.503 * leg, 0.718, -0.2, 0.058, 0.497, 0.08)
      }
      m.beveled(c.snow, 0, 0.956, -0.189, 1.312, 0.058, 0.105, 0.026)
    })
    fine.at(seat, () => {
      for (const leg of sides) {
        const x = leg * 0.535
        fine.rod(c.iron, v(x, 0.756, -0.18), v(x, 0.715, 0.132), 0.021, 8)
        fine.rod(c.iron, v(x, 0.719, 0.109), v(x, 0.586, 0.084), 0.02, 8)
        fine.disc(c.brass, v(x, 0.711, 0.136), out, 0.034, 0.065, 9)
        for (let k = -1; k <= 1; k++) fine.disc(c.brass, v(x, 0.782 + k * 0.113, -0.162), out, 0.013, 0.014, 6)
      }
      fine.ellipse(c.snow, -0.248, 0.595, 0.032, 0.311, 0.036, 0.148, 9, 4)
      fine.ellipse(c.snow, -0.364, 0.593, 0.057, 0.26, 0.041, 0.123, 9, 4)
    })
    const leather = coat(side === 1 ? 0x8f4026 : 0x475d4f, 0.62, 0.06)
    fine.at(new Matrix4().makeRotationY(side * 1.06).setPosition(3.014 * side, 0.26, 3.774), () => {
      fine.beveled(leather, 0, 0.196, 0, 0.583, 0.385, 0.271, 0.035)
      fine.box(c.dark, 0, 0.282, 0, 0.592, 0.026, 0.285)
      for (const end of sides) {
        fine.box(c.oak, 0.169 * end, 0.194, 0, 0.065, 0.396, 0.283)
        fine.box(c.gold, 0.17 * end, 0.241, 0.154, 0.083, 0.071, 0.022)
        fine.box(c.dark, 0.17 * end, 0.239, 0.169, 0.044, 0.036, 0.008)
        fine.box(c.brass, 0.081 * end, 0.407, 0, 0.036, 0.062, 0.052)
        for (const y of [0.054, 0.336]) fine.box(c.brass, 0.248 * end, y, 0.124, 0.081, 0.076, 0.037)
      }
      fine.box(c.dark, 0, 0.438, 0, 0.19, 0.042, 0.048)
      fine.box(plaster, 0.065, 0.316, 0.159, 0.078, 0.119, 0.012, -0.41)
    })
    parcel(fine, 2.92 * side, 0.257, 1.847, 0.361, 0.34, 0.44, side + 2, 0.14)
    parcel(fine, 3.337 * side, 0.257, 1.84, 0.316, 0.479, 0.377, side + 4, -0.22)
  }
  wreath(fine, v(0, 1.419, 1.713), front, 0.235)
  m.mesh(root, finish, 'Ticket office, bell clock, timber canopy', true)
  detail.track(
    fine.mesh(root, finish, 'Platform planks, icicles and passenger luggage'),
    path.at(STATION, 1.3, 1.4),
    34,
  )
  bulbs.attach(root, 'Station garlands')
  pool(root, 0, 1.323, 9, 6, 0x17253c, 0.56, false, 0.031 - RAIL)
  const glow = pool(root, 0, 0.388, 7.89, 3.66, 0xffac50, 0.391, true, 0.156 - RAIL)
  return { bulbs, glow, flue, tick }
}
