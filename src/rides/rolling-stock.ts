import { Casting, coat, forward, lamp, out, paint as c, random, sides, TAU, up, v } from './atelier'
import { bow, lettering, parcel, star, traveller, wreath } from './trim'

export type Car = 'engine' | 'tender' | 'saloon' | 'parcels' | 'observation'
export interface Vehicle {
  name: Car
  center: number
  half: number
  bogies: number[]
  roof: number
}
export const CONSIST: Vehicle[] = [
  { name: 'engine', center: 0, half: 1.272, bogies: [-0.856, -0.279, 0.298, 0.934], roof: 1.81 },
  { name: 'tender', center: -2.332, half: 0.71, bogies: [-0.45, 0.45], roof: 1.17 },
  { name: 'saloon', center: -4.442, half: 1.06, bogies: [-0.76, 0.76], roof: 1.68 },
  { name: 'parcels', center: -6.715, half: 0.87, bogies: [-0.581, 0.581], roof: 1.48 },
  { name: 'observation', center: -8.988, half: 1.06, bogies: [-0.76, 0.76], roof: 1.68 },
]
export const MAIN_R = 0.268,
  SMALL_R = 0.176
export const HEADLAMP = v(1.26, 1.34, 0),
  STACK = v(0.784, 1.748, 0),
  WHISTLE = v(-0.214, 1.54, -0.173)

/** Crown and eaves use separate smooth profiles so the snow lip can sag irregularly. */
function roof(m: Casting, x: number, y: number, w: number, l: number, finish = c.fir, arch = 0.105) {
  const cap = (u: number, q: number, level: number) => {
    const z = (u * 2 - 1) * w
    const ripple = 0.009 * Math.sin(u * 15 + q * 9) + 0.005 * Math.sin(q * 26 + u * 14)
    return v(x + (q * 2 - 1) * l, y + arch * (1 - (z / w) ** 2) + level + (level > 0 ? ripple : 0), z)
  }
  m.shell(c.snow, 14, 8, (u, q) => cap(u, q, 0.078))
  m.shell(finish, 10, 1, (u, q) => cap(1 - u, q, -0.073))
  for (const side of sides) {
    const u = (1 + side) / 2
    const z0 = side * w
    m.box(finish, x, y - 0.027, z0, 2 * l, 0.084, 0.058)
    m.box(c.gold, x, y - 0.068, z0, 0.002 + 2 * l, 0.022, 0.069)
    m.beveled(c.snow, x, y + 0.031, z0, 2 * l + 0.022, 0.098, 0.092, 0.037)
    for (let j = 0; j < 10; j++) {
      const a = side === 1 ? (j + 1) / 10 : j / 10,
        b = side === 1 ? j / 10 : (j + 1) / 10
      m.face(c.snow, cap(a, u, 0), cap(b, u, 0), cap(b, u, 0.078), cap(a, u, 0.078))
      m.face(finish, cap(a, u, -0.073), cap(b, u, -0.073), cap(b, u, 0), cap(a, u, 0))
    }
  }
}

function commonUnderframe(m: Casting, fine: Casting, car: Vehicle) {
  const l = car.half,
    steam = car.name === 'engine'
  const h = steam ? 0.553 : 0.405
  const frame = steam ? c.berry : c.fir
  m.box(c.iron, 0, h - 0.12, 0, l * 1.93, 0.192, 0.521)
  m.box(frame, 0, h - 0.018, 0, 2 * l, 0.123, 1.028)
  m.box(c.brass, 0, h + 0.045, 0, 2 * l + 0.008, 0.023, 1.046)
  for (const side of sides) {
    m.box(c.scarlet, l * side, h - 0.051, 0, 0.072, 0.167, 1.087)
    for (const d of sides) {
      const z = 0.528 * side
      if (!steam) {
        const axle = car.bogies[d > 0 ? 1 : 0]
        m.box(c.iron, axle, 0.281, 0.473 * side, 0.247, 0.147, 0.046)
        fine.box(c.steel, axle, 0.251, 0.506 * side, 0.105, 0.093, 0.025)
        for (let i = 0; i < 3; i++) fine.box(c.iron, axle, 0.346 - 0.028 * i, z, 0.432 - i * 0.062, 0.018, 0.025)
      }
      if (!steam || d < 0) {
        m.disc(c.iron, v((l + 0.083) * d, h - 0.04, 0.332 * side), forward, 0.051, 0.146, 8)
        m.disc(c.black, v((l + 0.146) * d, h - 0.04, 0.332 * side), forward, 0.084, 0.027, 10)
      }
    }
    m.box(c.gold, 0, h - 0.062, 0.524 * side, 1.908 * l, 0.015, 0.012)
    for (let j = 0; j < 10; j++) {
      const x = ((j / 9) * 2 - 1) * l * 0.91
      fine.disc(c.brass, v(x, h - 0.019, 0.522 * side), out, 0.011, 0.018, 6)
    }
  }
}

function engine(m: Casting, fine: Casting, glass: Casting) {
  // Coal-black barrel, cast smokebox and polished boiler hoops.
  const y = 0.91
  m.disc(coat(0x283137, 0.319, 0.59), v(0.274, y, 0), forward, 0.377, 1.686, 32)
  m.disc(c.soot, v(0.928, y, 0), forward, 0.393, 0.436, 32)
  for (const x of [-0.262, 0.103, 0.435, 0.724, 1.121]) {
    const r = x > 0.69 ? 0.402 : 0.393
    m.disc(c.brass, v(x, y, 0), forward, r, 0.054, 28)
    m.disc(c.gold, v(x, y, 0), forward, r + 0.004, 0.029, 28)
  }
  m.disc(c.iron, v(1.165, y, 0), forward, 0.342, 0.063, 28, 0.328)
  m.hoop(c.gold, v(1.197, y, 0), forward, 0.304, 0.017, 24, 6)
  m.ellipse(c.soot, 1.194, y, 0, 0.053, 0.284, 0.284, 18, 9)
  m.disc(c.gold, v(1.25, y, 0), forward, 0.112, 0.044, 18)
  m.disc(c.scarlet, v(1.277, y, 0), forward, 0.084, 0.025, 14)
  wreath(m, v(1.268, y, 0), forward, 0.232)
  star(m, v(1.296, y, 0), forward, 0.079)
  for (let i = 0; i < 16; i++) {
    const t = (i * TAU) / 16
    fine.disc(c.tin, v(1.165, y + Math.sin(t) * 0.359, Math.cos(t) * 0.359), forward, 0.014, 0.039, 6)
  }
  // A flared diamond stack and bronze top bead.
  const x = 0.784
  m.disc(c.iron, v(x, 1.266, 0), up, 0.174, 0.096, 21, 0.119)
  m.disc(c.soot, v(x, 1.373, 0), up, 0.112, 0.215, 20, 0.096)
  m.disc(c.gold, v(x, 1.447, 0), up, 0.12, 0.029, 20)
  m.disc(c.iron, v(x, 1.527, 0), up, 0.098, 0.152, 21, 0.202)
  m.disc(c.soot, v(x, 1.632, 0), up, 0.206, 0.091, 21, 0.19)
  m.disc(c.gold, v(x, 1.674, 0), up, 0.213, 0.045, 23)
  m.disc(c.black, v(x, 1.704, 0), up, 0.187, 0.023, 22)
  m.hoop(c.iron, v(x, 1.714, 0), up, 0.17, 0.026, 22, 6)
  m.ellipse(c.frost, x + 0.093, 1.724, 0.1, 0.06, 0.019, 0.035, 8, 3)
  // Steam dome, bell and whistle tube.
  m.disc(c.gold, v(0.091, 1.267, 0), up, 0.191, 0.077, 20, 0.147)
  m.disc(c.berry, v(0.091, 1.36, 0), up, 0.15, 0.155, 21)
  m.ellipse(c.brass, 0.091, 1.439, 0, 0.153, 0.101, 0.153, 18, 6)
  m.ellipse(c.snow, 0.064, 1.517, 0.002, 0.115, 0.038, 0.101, 10, 4)
  m.disc(c.gold, v(0.436, 1.367, 0), up, 0.093, 0.124, 16, 0.057)
  m.ellipse(c.gold, 0.436, 1.43, 0, 0.059, 0.039, 0.059, 10)
  m.disc(c.bright, v(0.436, 1.309, 0), up, 0.107, 0.021, 14)
  m.disc(c.brass, v(-0.214, 1.393, -0.173), up, 0.041, 0.286, 9)
  m.disc(c.bright, v(-0.214, 1.513, -0.173), up, 0.057, 0.049, 12)
  // Rounded cab with deep reveals around glowing glass and an enamel number plate.
  m.beveled(c.scarlet, -0.84, 0.837, 0, 0.902, 0.54, 1.057, 0.045)
  m.box(c.garnet, -0.847, 1.302, 0, 0.903, 0.479, 0.715)
  m.box(c.fir, -0.843, 1.509, 0, 0.947, 0.132, 1.076)
  m.box(c.gold, -0.84, 1.062, 0, 0.92, 0.041, 1.082)
  m.box(c.pine, -0.84, 0.642, 0, 0.924, 0.115, 1.072)
  for (const s of sides) {
    // Recess the warm wall behind the driver, leaving enough depth for the cab
    // contents to exhibit parallax under the reflective outer glass.
    const interior = lamp(0xffb15c, 1.86)
    m.box(interior, -0.834, 1.285, 0.372 * s, 0.793, 0.394, 0.024)
    for (const x of [-1.234, -0.436]) {
      m.box(c.scarlet, x, 1.289, 0.455 * s, 0.114, 0.456, 0.186)
      m.box(c.brass, x, 1.279, 0.553 * s, 0.034, 0.382, 0.017)
    }
    m.box(c.brass, -0.834, 1.45, 0.532 * s, 0.747, 0.044, 0.038)
    m.box(c.dark, -0.834, 1.103, 0.433 * s, 0.781, 0.047, 0.182)
    glass.box(c.ivory, -0.834, 1.272, 0.548 * s, 0.709, 0.344, 0.006)
    fine.box(c.iron, -0.531, 1.154, 0.462 * s, 0.081, 0.055, 0.089)
    fine.rod(c.brass, v(-0.57, 1.145, 0.471 * s), v(-0.582, 1.22, 0.471 * s), 0.008, 6)
    fine.ellipse(c.scarlet, -0.582, 1.22, 0.471 * s, 0.018, 0.019, 0.018, 6, 4)
    traveller(fine, v(-0.687, 1.111, 0.463 * s), s, 0, 1.07)
    m.box(c.garnet, -0.858, 1.283, 0.563 * s, 0.036, 0.374, 0.026)
    m.box(c.berry, -0.833, 1.395, 0.563 * s, 0.689, 0.029, 0.024)
    m.box(c.gold, -0.833, 1.089, 0.558 * s, 0.771, 0.026, 0.049)
    m.box(c.brass, -0.838, 0.842, 0.537 * s, 0.646, 0.279, 0.031)
    m.box(c.pine, -0.838, 0.842, 0.553 * s, 0.61, 0.247, 0.021)
    lettering(m, '25', v(-0.838, 0.844, 0.572 * s), v(0, 0, s), 0.25, 0.171, 0.025)
    fine.disc(c.bright, v(-1.095, 0.846, s * 0.571), out, 0.022, 0.019, 7)
    fine.disc(c.bright, v(-0.583, 0.846, s * 0.571), out, 0.022, 0.019, 7)
    m.box(c.berry, -0.401, 1.249, 0.409 * s, 0.058, 0.471, 0.233)
    m.box(c.berry, -1.296, 1.248, 0.409 * s, 0.055, 0.471, 0.233)
    for (const h of [1.117, 1.415]) {
      fine.box(c.scarlet, -0.834, h, 0.527 * s, 0.712, 0.029, 0.029)
    }
    m.box(c.gold, -0.383, 1.282, s * 0.305, 0.038, 0.38, 0.271)
    m.box(c.amber, -0.359, 1.281, s * 0.305, 0.019, 0.331, 0.222)
    m.box(c.dark, -1.31, 1.216, s * 0.258, 0.04, 0.521, 0.422)
    m.box(interior, -1.341, 1.27, s * 0.258, 0.025, 0.317, 0.327)
    // Outside steam line, valve chest, guide bars and cab steps.
    m.rod(c.gold, v(-0.431, 1.026, s * 0.388), v(1.052, 1.026, s * 0.388), 0.021, 7)
    m.rod(c.brass, v(-0.403, 0.736, s * 0.383), v(0.797, 0.736, s * 0.383), 0.031, 9)
    m.rod(c.brass, v(0.796, 0.736, s * 0.383), v(0.891, 0.444, s * 0.429), 0.026, 8)
    for (const xx of [-0.211, 0.155, 0.512, 0.891]) {
      fine.rod(c.brass, v(xx, 0.84, s * 0.376), v(xx, 0.698, s * 0.421), 0.013, 7)
      fine.disc(c.gold, v(xx, 0.694, s * 0.423), out, 0.029, 0.037, 8)
    }
    m.box(c.garnet, 0.251, 0.614, 0.446 * s, 1.592, 0.028, 0.119)
    m.box(c.gold, 0.251, 0.636, 0.48 * s, 1.591, 0.018, 0.029)
    m.rod(c.brass, v(0.956, 1.092, 0.193 * s), v(1.137, 1.33, 0.091 * s), 0.024, 7)
    for (const xx of [-0.196, 0.219, 0.672, 0.918]) {
      fine.disc(c.brass, v(xx, 1.026, s * 0.375), out, 0.026, 0.085, 7)
      fine.disc(c.bright, v(xx, 1.026, s * 0.421), out, 0.021, 0.018, 6)
    }
    m.disc(c.berry, v(0.867, 0.294, s * 0.493), forward, 0.118, 0.344, 14)
    m.disc(c.gold, v(0.698, 0.294, s * 0.493), forward, 0.124, 0.037, 13)
    m.disc(c.brass, v(1.038, 0.294, s * 0.493), forward, 0.122, 0.038, 13)
    for (const h of [0.208, 0.381]) m.rod(c.tin, v(0.297, h, s * 0.543), v(0.805, h, s * 0.543), 0.016, 6)
    for (const h of [0.281, 0.407]) m.box(c.iron, -1.203, h, s * 0.482, 0.202, 0.038, 0.225)
    m.box(c.gold, -1.271, 0.763, s * 0.547, 0.019, 0.472, 0.023)
  }
  roof(m, -0.846, 1.6, 0.606, 0.566)
  m.hoop(c.brass, v(1.177, 1.34, 0), forward, 0.145, 0.025, 21, 6)
  m.disc(c.iron, v(1.149, 1.34, 0), forward, 0.153, 0.185, 22)
  m.disc(c.gold, v(1.228, 1.34, 0), forward, 0.157, 0.043, 22)
  m.disc(c.cream, v(1.254, 1.34, 0), forward, 0.127, 0.029, 21)
  m.ellipse(c.snow, 1.129, 1.483, 0, 0.099, 0.031, 0.121, 10, 4)
  // Pilot deck, marker lights and fan-shaped cowcatcher.
  m.box(c.scarlet, 1.241, 0.503, 0, 0.15, 0.165, 1.123)
  m.box(c.gold, 1.319, 0.552, 0, 0.021, 0.028, 1.117)
  for (const s of sides) {
    m.disc(c.black, v(1.339, 0.493, s * 0.342), forward, 0.074, 0.095, 11)
    m.disc(c.berry, v(1.251, 0.66, s * 0.47), up, 0.068, 0.164, 9)
    m.disc(c.light, v(1.311, 0.67, s * 0.47), forward, 0.044, 0.029, 10)
    m.rod(c.berry, v(1.16, 0.364, s * 0.49), v(1.4, 0.096, s * 0.568), 0.045, 6)
    m.rod(c.scarlet, v(1.405, 0.109, s * 0.557), v(1.54, 0.109, 0), 0.046, 7)
  }
  for (let i = -5; i <= 5; i++) {
    const pos = i / 5
    m.rod(
      i % 2 ? c.gold : c.scarlet,
      v(1.305, 0.434, 0.466 * pos),
      v(1.54 - 0.132 * Math.abs(pos), 0.101, 0.535 * pos),
      0.023,
      6,
    )
  }
}

function tender(m: Casting, fine: Casting) {
  m.beveled(c.pine, 0, 0.675, 0, 1.391, 0.485, 1.038, 0.031)
  m.box(c.gold, 0, 0.909, 0, 1.417, 0.035, 1.071)
  m.box(c.iron, 0, 0.934, 0, 1.352, 0.05, 0.984)
  for (const side of sides) {
    m.box(c.brass, 0, 0.675, side * 0.523, 1.217, 0.35, 0.02)
    m.box(c.fir, 0, 0.675, side * 0.535, 1.162, 0.297, 0.015)
    m.box(c.scarlet, 0, 0.501, side * 0.547, 1.16, 0.03, 0.019)
    lettering(m, 'NOEL', v(0, 0.7, side * 0.548), v(0, 0, side), 0.634, 0.146, 0.018)
    for (const d of sides) {
      m.box(c.berry, 0.642 * d, 0.681, 0.53 * side, 0.044, 0.447, 0.044)
      for (let i = 0; i < 5; i++)
        fine.disc(c.gold, v(0.64 * d, 0.513 + 0.083 * i, 0.565 * side), out, 0.012, 0.025, 6)
    }
  }
  const rng = random(53)
  for (let i = 0; i < 7; i++)
    for (let j = 0; j < 4; j++) {
      const x = i * 0.174 - 0.522,
        z = (j - 1.5) * 0.216
      m.ellipse(
        i % 3 ? c.soot : c.iron,
        x,
        0.913 + rng() * 0.064 + 0.075 * (1 - Math.abs(x)),
        z,
        0.15,
        0.098,
        0.157,
        6,
        3,
        rng() * 0.52,
      )
      if (rng() > 0.68) fine.ellipse(c.frost, x, 1.081, z, 0.134, 0.03, 0.118, 6, 3)
    }
}

function passenger(m: Casting, fine: Casting, glass: Casting, last: boolean) {
  const body = last ? c.pine : c.berry
  const dark = last ? c.fir : c.garnet
  m.beveled(body, 0, 0.675, 0, 1.921, 0.47, 1.027, 0.036)
  m.box(c.ivory, 0, 1.128, 0, 1.917, 0.474, 0.7)
  m.box(c.gold, 0, 0.891, 0, 1.961, 0.046, 1.066)
  m.box(dark, 0, 1.372, 0, 1.968, 0.137, 1.067)
  m.box(c.brass, 0, 1.314, 0, 1.972, 0.024, 1.072)
  m.box(c.scarlet, 0, 0.499, 0, 1.94, 0.075, 1.058)
  for (const side of sides) {
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.358
      m.box(lamp(i % 2 ? 0xffb857 : 0xffc575, i % 2 ? 2.04 : 1.72), x, 1.11, 0.373 * side, 0.366, 0.423, 0.036)
      glass.box(c.ivory, x, 1.115, 0.548 * side, 0.286, 0.364, 0.006)
      for (const s of sides) {
        m.box(c.dark, x + s * 0.152, 1.113, 0.45 * side, 0.026, 0.414, 0.189)
        m.box(c.ivory, x + s * 0.177, 1.113, 0.439 * side, 0.046, 0.431, 0.175)
      }
      m.box(c.oak, x, 0.932, 0.447 * side, 0.314, 0.027, 0.187)
      m.box(c.pine, x, 1.291, 0.447 * side, 0.315, 0.048, 0.187)
      m.box(c.oak, x, 1.209, 0.55 * side, 0.271, 0.021, 0.021)
      m.box(c.brass, x, 0.69, 0.518 * side, 0.306, 0.233, 0.017)
      m.box(body, x, 0.69, 0.529 * side, 0.276, 0.208, 0.014)
      m.disc(c.light, v(x, 1.37, 0.544 * side), out, 0.026, 0.03, 7)
      for (const s of sides) fine.box(c.gold, x + s * 0.124, 1.11, 0.551 * side, 0.011, 0.332, 0.01)
      if ((i + (last ? 1 : 0)) % 2 === 0) {
        traveller(
          fine,
          v(x + (i === 2 ? 0.035 : -0.03), 0.969, 0.468 * side),
          side,
          1 + ((i + (last ? 1 : 0)) % 3),
          0.82 + i * 0.035,
        )
      }
      if (i === 2) star(m, v(x, 0.695, 0.541 * side), v(0, 0, side), 0.086)
      for (const s of sides) {
        fine.box(c.berry, x + 0.098 * s, 1.163, 0.425 * side, 0.034, 0.243, 0.024, s * 0.116)
        fine.box(c.gold, x + 0.098 * s, 1.153, 0.439 * side, 0.041, 0.021, 0.011)
      }
    }
    for (const s of sides) {
      m.box(c.pine, s * 0.927, 1.114, 0.523 * side, 0.067, 0.457, 0.046)
      m.rod(c.gold, v(s * 1.029, 0.44, 0.508 * side), v(s * 1.029, 1.354, 0.508 * side), 0.019, 6)
      m.box(c.iron, s * 0.99, 0.277, 0.472 * side, 0.185, 0.031, 0.215)
    }
    fine.box(c.gold, 0, 0.535, 0.542 * side, 1.866, 0.022, 0.008)
    // A swept garland on each face.
    for (let j = 0; j < 12; j++) {
      const at = (k: number) =>
        v((k / 6 - 1) * 0.921, 1.36 - 0.117 * Math.abs(Math.sin((k * Math.PI) / 6)), side * 0.58)
      m.rod(c.pine, at(j), at(j + 1), 0.029, 6)
      if (j % 2 === 1) m.disc(c.light, at(j).addScaledVector(out, 0.026 * side), out, 0.021, 0.022, 7)
    }
    bow(m, 0, 1.329, 0.604 * side, 0.111)
    m.box(c.ivory, 0.943 * side, 1.126, 0, 0.051, 0.439, 1.014)
    m.box(c.brass, 0.968 * side, 0.917, 0, 0.032, 0.932, 0.517)
    m.box(body, 0.987 * side, 0.912, 0, 0.019, 0.907, 0.47)
    m.box(c.dark, 0.998 * side, 1.13, 0, 0.016, 0.368, 0.333)
    m.box(c.amber, 1.012 * side, 1.13, 0, 0.016, 0.337, 0.302)
  }
  roof(m, 0, 1.466, 0.602, 1.093, dark, 0.11)
  if (last) {
    wreath(m, v(-1.029, 0.893, 0), v(-1, 0, 0), 0.177)
    for (const s of sides) {
      m.disc(c.brass, v(-1.024, 0.72, 0.394 * s), forward, 0.081, 0.103, 10)
      m.disc(lamp(0xff3125, 3.2), v(-1.082, 0.72, 0.394 * s), forward, 0.064, 0.045, 10)
    }
  }
}

function cargo(m: Casting, fine: Casting) {
  m.box(c.oak, 0, 0.481, 0, 1.68, 0.088, 1.034)
  for (const s of sides) {
    for (let i = 0; i < 3; i++) {
      m.box(i === 1 ? c.pine : c.fir, 0, 0.553 + i * 0.096, 0.51 * s, 1.701, 0.085, 0.067)
      m.box(c.pine, 0.828 * s, 0.553 + i * 0.096, 0, 0.061, 0.086, 0.984)
    }
    m.beveled(c.snow, 0, 0.793, 0.51 * s, 1.7, 0.045, 0.086, 0.02)
    for (let j = -2; j <= 2; j++) {
      m.box(c.berry, 0.391 * j, 0.628, 0.547 * s, 0.05, 0.365, 0.039)
      fine.disc(c.gold, v(0.391 * j, 0.574, 0.569 * s), out, 0.015, 0.016, 7)
      fine.disc(c.gold, v(0.391 * j, 0.753, 0.569 * s), out, 0.015, 0.016, 7)
    }
  }
  const rand = random(192)
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 2; j++) {
      const x = (i - 1.5) * 0.391,
        z = (j - 0.5) * 0.435,
        h = 0.399 + rand() * 0.191
      parcel(m, x, 0.525, z, 0.338, h, 0.371, i + j * 4, (rand() - 0.5) * 0.146, false)
      if (i !== j * 3)
        parcel(
          m,
          x,
          0.525 + h,
          z,
          0.29,
          0.224 + rand() * 0.146,
          0.326,
          ((i + j) * 2 + 1) % 7,
          (rand() - 0.5) * 0.44,
        )
      else fine.ellipse(c.snow, x, 0.528 + h, z, 0.129, 0.029, 0.132, 8, 4)
    }
}

/** Decorative accessories get their own LOD batch per car. */
export function body(car: Vehicle) {
  const m = new Casting(),
    fine = new Casting(),
    glass = new Casting()
  commonUnderframe(m, fine, car)
  switch (car.name) {
    case 'engine':
      engine(m, fine, glass)
      break
    case 'tender':
      tender(m, fine)
      break
    case 'saloon':
      passenger(m, fine, glass, false)
      break
    case 'observation':
      passenger(m, fine, glass, true)
      break
    case 'parcels':
      cargo(m, fine)
      break
  }
  return { m, fine, glass }
}
