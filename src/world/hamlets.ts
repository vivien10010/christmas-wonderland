import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  Group,
  InstancedMesh,
  MeshStandardMaterial,
  Object3D,
  Points,
  ShaderMaterial,
  Vector3,
} from 'three'
import { sequence, TAU } from '../core/math'
import { terrain, type Snowfield } from './terrain'

type Point = [number, number, number]
type Cabin = { x: number; z: number; y: number; yaw: number; h: number; w: number; depth: number; tone: number }
type Fire = { value: number }

/** Clusters on the slopes are fully three dimensional. A second, short index
 * range excludes the fascia and thin mullions for the smallest picture sizes. */
function cottage() {
  const pos: number[] = [],
    rgb: number[] = [],
    heat: number[] = [],
    index: number[] = []
  const tint = new Color()
  const wood = 0x7b4b46,
    beams = 0x4e3835,
    cream = 0xe9d9bf,
    snow = 0xbfd4e8,
    glass = 0x714633
  const face = (c: number, pts: Point[], glow = 0) => {
    const first = pos.length / 3
    tint.setHex(c)
    for (const p of pts) {
      pos.push(...p)
      rgb.push(tint.r, tint.g, tint.b)
      heat.push(glow)
    }
    index.push(first, first + 1, first + 2)
    if (pts.length === 4) index.push(first + 2, first + 3, first)
  }
  function block(c: number, x: number, y: number, z: number, w: number, h: number, d: number) {
    const [l, r, b, t, n, f] = [x - w / 2, x + w / 2, y - h / 2, y + h / 2, z + d / 2, z - d / 2]
    face(c, [
      [l, b, n],
      [r, b, n],
      [r, t, n],
      [l, t, n],
    ])
    face(c, [
      [r, b, f],
      [l, b, f],
      [l, t, f],
      [r, t, f],
    ])
    face(c, [
      [r, b, n],
      [r, b, f],
      [r, t, f],
      [r, t, n],
    ])
    face(c, [
      [l, b, f],
      [l, b, n],
      [l, t, n],
      [l, t, f],
    ])
    face(c, [
      [l, t, n],
      [r, t, n],
      [r, t, f],
      [l, t, f],
    ])
  }
  block(wood, 0, 0.19, 0, 1.38, 1.52, 1.22)
  block(beams, 0.395, 1.175, -0.134, 0.164, 0.627, 0.157)
  block(cream, 0.395, 1.443, -0.134, 0.19, 0.065, 0.188)
  block(snow, 0.395, 1.519, -0.134, 0.206, 0.095, 0.196)
  const panes = [
    [0.391, 0.585, 0.23, 0.252],
    [-0.391, 0.585, 0.23, 0.252],
    [0, 1.136, 0.176, 0.183],
  ]
  for (const side of [-1, 1]) {
    const x = side * 0.834,
      z = side * 0.786
    face(wood, [
      [-0.69, 0.947, side * 0.61],
      [0.69, 0.947, side * 0.61],
      [0, 1.52, side * 0.61],
    ])
    face(snow, [
      [x, 0.99, -0.786],
      [x, 0.99, 0.786],
      [0, 1.639, 0.786],
      [0, 1.639, -0.786],
    ])
    face(0x8096ad, [
      [x, 0.885, -0.786],
      [x, 0.885, 0.786],
      [x, 0.99, 0.786],
      [x, 0.99, -0.786],
    ])
    face(snow, [
      [-0.834, 0.916, z],
      [0, 1.561, z],
      [0, 1.64, z],
      [-0.834, 0.99, z],
    ])
    face(snow, [
      [0, 1.561, z],
      [0.834, 0.916, z],
      [0.834, 0.99, z],
      [0, 1.64, z],
    ])
    face(beams, [
      [x, 0.88, -0.786],
      [x, 0.88, 0.786],
      [0, 1.53, 0.786],
      [0, 1.53, -0.786],
    ])
    face(beams, [
      [x, 0.84, 0.786],
      [x, 0.84, -0.786],
      [x, 0.886, -0.786],
      [x, 0.886, 0.786],
    ])
    for (const [u, y, w, h] of panes) {
      const f = side * 0.629
      face(
        glass,
        [
          [u - w * 0.5, y - h * 0.5, f],
          [u + w * 0.5, y - h * 0.5, f],
          [u + w * 0.5, y + h * 0.5, f],
          [u - w * 0.5, y + h * 0.5, f],
        ],
        y > 1 ? 0.47 : 0.81,
      )
    }
    for (const u of [-0.262, 0.262]) {
      const l = side * 0.701
      face(
        glass,
        [
          [l, 0.422, u - 0.085],
          [l, 0.422, u + 0.085],
          [l, 0.651, u + 0.085],
          [l, 0.651, u - 0.085],
        ],
        0.57,
      )
    }
  }
  const essential = index.length
  for (const side of [-1, 1]) {
    const z = side * 0.638
    face(beams, [
      [-0.132, 0.08, z],
      [0.132, 0.08, z],
      [0.132, 0.727, z],
      [-0.132, 0.727, z],
    ])
    face(cream, [
      [-0.704, 0.846, z],
      [0.704, 0.846, z],
      [0.704, 0.895, z],
      [-0.704, 0.895, z],
    ])
    face(
      cream,
      [
        [-0.048, 0.514, z + side * 0.006],
        [0.048, 0.514, z + side * 0.006],
        [0.048, 0.646, z + side * 0.006],
        [-0.048, 0.646, z + side * 0.006],
      ],
      0.39,
    )
    for (const [x, y, w, h] of panes) {
      const b = y - h * 0.5,
        t = y + h * 0.5,
        l = x - w * 0.5,
        r = x + w * 0.5
      face(beams, [
        [x - 0.011, b, z],
        [x + 0.011, b, z],
        [x + 0.011, t, z],
        [x - 0.011, t, z],
      ])
      face(beams, [
        [l, y - 0.009, z],
        [r, y - 0.009, z],
        [r, y + 0.009, z],
        [l, y + 0.009, z],
      ])
      face(snow, [
        [l - 0.025, b - 0.035, z],
        [r + 0.025, b - 0.035, z],
        [r + 0.025, b, z],
        [l - 0.025, b, z],
      ])
    }
    for (const s of [-1, 1]) {
      const u = 0.653 * s
      face(beams, [
        [u - 0.03, 0.075, z],
        [u + 0.03, 0.075, z],
        [u + 0.03, 0.864, z],
        [u - 0.03, 0.864, z],
      ])
      face(cream, [
        [u, 0.863, z],
        [u + 0.044 * s, 0.863, z],
        [s * 0.028, 0.416, z],
        [0, 0.421, z],
      ])
    }
  }
  const geo = new BufferGeometry()
  for (const [key, values, size] of [
    ['position', pos, 3],
    ['color', rgb, 3],
    ['litPane', heat, 1],
  ] as const) {
    geo.setAttribute(key, new BufferAttribute(new Float32Array(values), size))
  }
  geo.setIndex(index)
  geo.computeVertexNormals()
  return { geo, essential }
}

function findPlots() {
  const rnd = sequence(4217),
    sites: Cabin[] = []
  for (let i = 0; i < 22; i++) {
    const theta = (TAU * i) / 22 + 0.082 * rnd()
    const base = 32 + rnd() * 11
    for (let j = 0; j < 6; j++) {
      const h = 0.95 + rnd() * 0.667,
        depth = h * (0.938 + 0.28 * rnd()),
        w = h * (0.93 + 0.16 * rnd())
      for (let k = 0; k < 14; k++) {
        const a = theta + 0.36 * (rnd() - 0.5),
          d = base + (rnd() - 0.42) * 8.26
        const x = Math.sin(a) * d,
          z = -Math.cos(a) * d
        if (d < 30 || sites.some((s) => (x - s.x) ** 2 + (z - s.z) ** 2 < (1.223 * (w + s.w)) ** 2)) continue
        const y = terrain(x, z)
        if (
          Math.abs(terrain(x - w, z) - terrain(x + w, z)) > 1 ||
          Math.abs(terrain(x, z - depth) - terrain(x, z + depth)) > 1
        )
          continue
        sites.push({ x, z, y: y - 0.081, yaw: -a + 0.85 * (rnd() - 0.5), h, w, depth, tone: rnd() })
        break
      }
    }
  }
  return sites
}

export class Hamlets {
  readonly root = new Group()
  private plots = findPlots()
  private mesh: InstancedMesh
  private low: number
  clear(x: number, z: number) {
    return !this.plots.some((s) => (x - s.x) ** 2 + (z - s.z) ** 2 < (s.w * 1.26 + 0.23) ** 2)
  }
  detail(small: boolean) {
    this.mesh.geometry.setDrawRange(0, small ? this.low : Infinity)
  }
  constructor(clock: Fire, gain: Fire, snow: Snowfield) {
    const { geo, essential } = cottage()
    this.low = essential
    const mat = new MeshStandardMaterial({ side: DoubleSide, vertexColors: true, roughness: 0.98 })
    mat.onBeforeCompile = (s) => {
      s.uniforms.villageGain = gain
      s.vertexShader =
        'attribute float litPane; varying float furnace;\n' +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          `
        #include <begin_vertex>
        furnace=litPane*(.71+.26*cos(instanceMatrix[3].x*2.54));
      `,
        )
      s.fragmentShader =
        'uniform float villageGain; varying float furnace;\n' +
        s.fragmentShader.replace(
          '#include <emissivemap_fragment>',
          `
         #include <emissivemap_fragment>
         totalEmissiveRadiance+=vec3(1.67,.644,.164)*furnace*villageGain;
      `,
        )
    }
    const houses = (this.mesh = new InstancedMesh(geo, mat, this.plots.length))
    const o = new Object3D(),
      c = new Color()
    const light: number[] = []
    this.plots.forEach(({ x, y, z, h, w, depth, yaw, tone }, i) => {
      o.position.set(x, y, z)
      o.rotation.y = yaw
      o.scale.set(w, h, depth)
      o.updateMatrix()
      houses.setMatrixAt(i, o.matrix)
      snow.settle(x, z, 1.94 * w, 0.94)
      snow.settle(x + w * 0.632, z + w * 0.32, 2.15 * w, 0.42)
      const pool = new Vector3(0, 0, 0.92).applyMatrix4(o.matrix)
      snow.settle(pool.x, pool.z, 1.97 * w, 0, 0.126 * (0.82 + 0.31 * tone))
      houses.setColorAt(i, c.setRGB(0.4 + 0.53 * tone, 0.68 + 0.12 * tone, 0.98 - 0.12 * tone))
      for (const sign of [-1, 1]) {
        const v = new Vector3(0.391 * sign, 0.58, 0.666).applyMatrix4(o.matrix)
        light.push(...v.toArray())
      }
      const g = new Vector3(0, 1.136, 0.666).applyMatrix4(o.matrix)
      light.push(...g.toArray())
    })
    houses.name = 'Gables above the tree line'
    this.root.add(houses)
    const g = new BufferGeometry()
    const r = sequence(1289)
    g.setAttribute('position', new BufferAttribute(new Float32Array(light), 3))
    g.setAttribute('phase', new BufferAttribute(Float32Array.from({ length: light.length / 3 }, r), 1))
    const pinpricks = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: { time: clock, gain },
      vertexShader: `
        uniform float time,gain; attribute float phase;varying vec3 colorV;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*p;
          gl_PointSize=clamp(615./-p.z,3.,19.);
          colorV=vec3(1.28,.62,.176)*(.46+.4*phase+.075*sin(time+phase*91.))*gain;
        }`,
      fragmentShader: `varying vec3 colorV;
        void main(){vec2 d=gl_PointCoord-.5;gl_FragColor=vec4(colorV*(exp(-dot(d,d)*106.)+.25*exp(-dot(d,d)*18.)),1.);}`,
    })
    this.root.add(new Points(g, pinpricks))
    this.root.name = 'Hillside hamlets'
  }
}
