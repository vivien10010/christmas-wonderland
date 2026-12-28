import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DoubleSide,
  Group,
  InstancedMesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  SRGBColorSpace,
} from 'three'
import { indexLevels } from '../core/resolution'
import { Hamlets } from './hamlets'
import { sequence, TAU, smooth, mix, fbm } from '../core/math'
import { terrain, type Snowfield } from './terrain'
import type { Frame } from '../core/scene'

/** Draw a sheet of needle sprays for a bent, radial branch. There is no image of the scene. */
function needles() {
  const c = document.createElement('canvas')
  c.width = 384
  c.height = 480
  const ctx = c.getContext('2d')!
  const r = sequence(1257)
  ctx.lineCap = 'round'
  function stroke(x: number, y: number, u: number, v: number, w: number, color: string) {
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(u, v)
    ctx.lineWidth = w
    ctx.strokeStyle = color
    ctx.stroke()
  }
  stroke(192, 480, 189, 18, 11, '#42544b')
  const green = ['#133430', '#0f332d', '#0e3932', '#264d44', '#295f4f', '#377064']
  for (let i = 0; i < 39; i++) {
    const a = (i + r()) / 39,
      sign = i % 2 === 0 ? -1 : 1
    const x = 193,
      y = 474 - 419 * a
    const len = (54 + 122 * (1 - a) ** 0.66) * (0.7 + 0.29 * r())
    const dx = sign * len,
      dy = -50 - len * 0.26
    const frost = 0.65 * (0.56 + r() * 0.68)
    stroke(x, y, x + dx, y + dy, 8, '#133736')
    for (let j = 0; j < 42; j++) {
      const q = j / 42
      const px = x + dx * q,
        py = y + dy * q
      const curl = (r() * 0.85 + 0.15) * (j % 2 === 0 ? 1 : -1)
      const width = (1 - q * 0.64) * (18 + r() * 42)
      const u = px + sign * (0.4 + curl) * width,
        v = py + (-0.8 + curl * 0.7) * width
      stroke(px, py, u, v, 3 + 5 * r(), green[Math.floor(r() * 6)])
      for (let k = 0; k < 5; k++) {
        const s = r()
        const mx = mix(px, u, s),
          my = mix(py, v, s)
        stroke(mx, my, mx + sign * (r() * 21 - 6), my - r() * 20, 1 + r() * 2, green[Math.floor(r() * 6)])
      }
      if (r() < frost * 0.34) {
        stroke(px, py - 7, (px + u) / 2, (py + v) / 2 - 7, 5 + r() * 7, '#6a8797')
      }
    }
    if (i % 3 === 0 || r() < 0.59) {
      const start = r() * 0.4,
        end = 0.57 + r() * 0.39
      for (let j = 0; j < 21; j++) {
        const k = mix(start, end, j / 21)
        const px = x + dx * k,
          py = y + dy * k - 7
        const w = (0.4 + r() * 0.54) * Math.sin((j * Math.PI) / 21) ** 0.5
        stroke(px, py, px + sign * (16 + r() * 25), py - 12 - r() * 20, 30 * w + 0.1, '#849db5')
        stroke(
          px,
          py - 8,
          px + sign * (16 + r() * 22),
          py - 16 - r() * 19,
          19 * w + 0.1,
          r() < 0.4 ? '#b6c8d6' : '#dceaf3',
        )
      }
    }
  }
  const map = new CanvasTexture(c)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4
  return map
}

function firModel() {
  const r = sequence(711)
  const p = [],
    uv = [],
    indices = [],
    tint = []
  for (let row = 0; row < 16; row++) {
    const t = row / 16
    const count = Math.floor(11 - 5 * t)
    for (let j = 0; j < count; j++) {
      const a = (TAU * (j + r() * 0.4)) / count + row * 1.781
      const h = 0.19 + t * 0.8 + r() * 0.033
      const extent = (0.206 * (1 - t) ** 0.89 + 0.005) * (0.84 + 0.25 * r())
      const drop = (0.083 + 0.071 * r()) * (1 - 0.7 * t)
      const fan = 0.62 + r() * 0.21
      const ice = 0.48 + 0.4 * r() + 0.12 * t
      const sweep = 0.13 * (r() - 0.5)
      const k = p.length / 3
      for (let v = 0; v <= 3; v++)
        for (let u = 0; u <= 2; u++) {
          const t = v / 3,
            w = u - 1
          const f = t + 0.035
          const d = extent * (f - 0.19 * Math.abs(w) * t)
          const side = (w * fan * (0.29 + f * 0.6) + sweep * f) * extent
          const y = h - drop * (t * 0.88 + 0.19 * Math.sin(t * 3.24)) - 0.28 * drop * Math.abs(w) + 0.015 * t * t
          p.push(d * Math.sin(a) + side * Math.cos(a), y, d * Math.cos(a) - side * Math.sin(a))
          const g = ice * (0.48 + 0.62 * t)
          tint.push(g * 0.9, g * 0.98, g)
          uv.push(u / 2, t)
          if (v * u === 0) continue
          const i = k + v * 3 + u
          indices.push(i - 4, i - 1, i, i - 4, i, i - 3)
        }
    }
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new BufferAttribute(new Float32Array(p), 3))
  geo.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2))
  geo.setAttribute('color', new BufferAttribute(new Float32Array(tint), 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  const sparse = (columns: number[]) => {
    const tris: number[] = []
    for (let root = 0; root < p.length / 3; root += 12) {
      for (const [lo, hi] of [
        [0, 2],
        [2, 3],
      ])
        for (let u = 1; u < columns.length; u++) {
          const a = lo * 3 + root,
            b = hi * 3 + root,
            left = columns[u - 1],
            right = columns[u]
          tris.push(a + left, b + left, b + right, a + left, b + right, a + right)
        }
    }
    return tris
  }
  indexLevels(geo, sparse([0, 2]), sparse([0, 1, 2]))
  return geo
}

type Site = { x: number; z: number; h: number; w: number; a: number }

/** A lower LOD for the distant, inaccessible faces of the valley. */
function farFirs(sites: Site[]) {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 512
  const ctx = c.getContext('2d')!,
    r = sequence(1785)
  ctx.fillStyle = '#293840'
  ctx.fillRect(123, 8, 10, 480)
  ctx.lineCap = 'round'
  // A ragged silhouette is more important than branch colour at this distance.
  for (let i = 0; i < 18; i++) {
    const t = (i + r() * 0.36) / 18
    for (const dir of [-1, 1]) {
      const a = (0.66 + 0.34 * r()) * 117 * (1 - t) ** 0.86 + 4
      const y = 411 - 407 * t
      const f = dir * a
      const drop = (0.62 + 0.47 * r()) * (27 + (1 - t) * 31)
      ctx.fillStyle = '#0f2938'
      ctx.beginPath()
      ctx.moveTo(128, y - 16)
      ctx.lineTo(128 + f * 0.78, y + drop)
      ctx.lineTo(128, y + 54)
      ctx.fill()
      for (let j = 0; j < 29; j++) {
        const d = j / 29
        const x = 128 + d * f
        const up = d * drop + (1 - t) * 13 * Math.sin(3 * d)
        const sprig = (0.5 + 0.5 * r()) * (1.16 - 0.7 * d) * (0.82 + 0.18 * (1 - t))
        ctx.strokeStyle = r() < 0.43 ? '#204051' : '#143243'
        ctx.lineWidth = r() * 5 + 3
        ctx.beginPath()
        ctx.moveTo(x, y + up - 7)
        ctx.quadraticCurveTo(x + dir * 11, y + up + 8, x + dir * 14 * sprig, y + up + (r() * 21 + 11) * sprig)
        ctx.stroke()
        if (r() < 0.78) {
          ctx.strokeStyle = r() < 0.36 ? '#8faabe' : '#486681'
          ctx.lineWidth = (1 - d * 0.56) * 10
          ctx.beginPath()
          ctx.moveTo(x, y + up - 10 * r())
          ctx.lineTo(x + dir * 6, y + up + r() * 11 - 7)
          ctx.stroke()
        }
      }
    }
  }
  const p = [],
    uv = [],
    idx = []
  for (let i = 0; i < 3; i++) {
    const x = 0.252 * Math.sin((i * TAU) / 3),
      z = 0.252 * Math.cos((i * TAU) / 3)
    p.push(-x, 0, -z, x, 0, z, x * 0.85, 1, z * 0.85, -x * 0.85, 1, -z * 0.85)
    uv.push(0, 0, 1, 0, 1, 1, 0, 1)
    idx.push(4 * i, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 3, 4 * i)
  }
  const geo = new BufferGeometry(),
    map = new CanvasTexture(c)
  map.colorSpace = SRGBColorSpace
  geo.setAttribute('position', new BufferAttribute(new Float32Array(p), 3))
  geo.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2))
  geo.setIndex(idx)
  const mat = new MeshBasicMaterial({ map, alphaTest: 0.46, side: DoubleSide, alphaToCoverage: true })
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'varying float treeEdge;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n treeEdge=position.y;')
    shader.fragmentShader =
      'varying float treeEdge;\n' +
      shader.fragmentShader.replace(
        '#include <fog_fragment>',
        `
      float altitude=.15+.38*(1.-treeEdge);
      float veil=smoothstep(17.,71.,vFogDepth)*.62;
      gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.025,.061,.135),.055+altitude*veil+.46*veil);
    `,
      )
  }
  const obj = new InstancedMesh(geo, mat, sites.length)
  const dummy = new Object3D()
  const tint = new Color()
  sites.forEach(({ x, z, h, a, w }, i) => {
    dummy.position.set(x, terrain(x, z) - 0.25, z)
    dummy.scale.set(w * h, h, h * w)
    dummy.rotation.y = a
    dummy.updateMatrix()
    obj.setMatrixAt(i, dummy.matrix)
    const q = 0.64 + r() * 0.65
    obj.setColorAt(i, tint.setRGB(q * 0.74, q * 0.86, q))
  })
  obj.name = 'Blue ridgeline · distant spruce'
  return obj
}

function pineGrove(sites: Site[]) {
  const bark = new CylinderGeometry(0.004, 0.019, 0.94, 7).translate(0, 0.465, 0)
  const wood = new MeshStandardMaterial({ color: 0x453530, roughness: 1 })
  const twigs = new MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.94,
    metalness: 0,
    side: DoubleSide,
    map: needles(),
    alphaTest: 0.37,
    alphaToCoverage: true,
  })
  const figs = new InstancedMesh(firModel(), twigs, sites.length)
  const trunks = new InstancedMesh(bark, wood, sites.length)
  const dummy = new Object3D()
  const tint = new Color(),
    r = sequence(88)
  for (let i = 0; i < sites.length; i++) {
    const { x, z, h, a, w } = sites[i]
    dummy.scale.set(w * h, h, h * w)
    dummy.rotation.y = a
    dummy.position.set(x, terrain(x, z) - 0.12, z)
    dummy.updateMatrix()
    figs.setMatrixAt(i, dummy.matrix)
    trunks.setMatrixAt(i, dummy.matrix)
    const q = 0.66 + r() * 0.39
    figs.setColorAt(i, tint.setRGB(q * 0.78, q * 0.92, q))
  }
  figs.castShadow = trunks.castShadow = figs.receiveShadow = true
  figs.name = 'Frost-laden silver firs'
  return [figs, trunks]
}

export class Forest {
  readonly root = new Group()
  private clock = { value: 0 }
  private gain = { value: 1 }
  private hamlets: Hamlets
  constructor(snow: Snowfield) {
    this.hamlets = new Hamlets(this.clock, this.gain, snow)
    const r = sequence(13776)
    // A few taller isolated crowns provide a frame without blocking the railway.
    const close: Site[] = (
      [
        [-18.95, -10.82, 6.9],
        [-14, -10.9, 8.1],
        [-16.3, -12.3, 6.1],
        [-12, -11.9, 7.5],
        [-10.4, -13.5, 6.5],
        [-7.5, -14.3, 7.3],
        [-5.8, -14.35, 8.26],
        [-3.7, -14.7, 6.9],
        [-0.8, -15.3, 5.7],
        [1.4, -13.95, 6.5],
        [3.25, -14.79, 8.7],
        [5.62, -14.2, 6.4],
        [7.71, -13.82, 7.1],
        [10.4, -13.7, 6.4],
        [15.2, -10.66, 6.9],
        [17.72, -7.73, 7.9],
        [18.4, -5.8, 6.6],
        [19.46, -1.2, 8.8],
        [16.7, 6.4, 6.4],
        [-17.3, 4.4, 5.6],
        [-19.38, 2.27, 8.1],
        [13.3, 1.9, 4.4],
        [-12.79, 3.36, 3.92],
        [-10.45, 10.7, 5.2],
        [-9.56, 12, 3.65],
        [-8.29, 13.8, 2.85],
        [10.53, 11.3, 5.9],
        [9.36, 12.25, 3.85],
        [7.75, 13.1, 3.25],
        [-14, -1.89, 4.35],
        [-7.54, -1.83, 3.04],
        [-11.51, 2.36, 2.64],
        [10.36, -1.045, 3.18],
        [3.62, -4.28, 3.7],
        [-6.53, -7.58, 4.46],
        [-14.1, 10.25, 5.2],
        [-16, 12, 6.6],
        [-13.35, 12.24, 4.98],
        [-12, 14, 5.37],
        [14, 13.3, 5.1],
        [16.3, 11.5, 6.5],
        [17.25, 8, 5.6],
        [-8.25, 16.4, 1.95],
        [-6.87, 17.2, 1.28],
        [7.45, 16.3, 1.87],
        [-15, 8.6, 3.7],
        [15.4, 9.8, 6.3],
      ] as number[][]
    ).map(([x, z, h]) => ({ x, z, h, w: 0.88 + 0.32 * r(), a: r() * TAU }))
    const far: Site[] = []
    for (let i = 0; i < 2400; i++) {
      const a = TAU * r(),
        d = 16 + r() ** 0.89 * 36
      const x = Math.sin(a) * d,
        z = -Math.cos(a) * d
      if ((x / 20) ** 2 + ((z + 1) / 15) ** 2 < 1 || (x < -14 && z < 0 && z > -9 && x > -21.8)) continue
      if (Math.abs(x) < 0.72 * z + 7 && z > 0 && z < 21) continue
      const density = fbm(x * 0.14, z * 0.14)
      if (density + 0.43 * r() < 0.53 || !this.hamlets.clear(x, z)) continue
      const h =
        (1.45 + Math.pow(r(), 1.6) * 4.5 + density) *
        (z > 0 && Math.abs(x) < 0.72 * z + 7 ? 0.39 + 0.61 * smooth(22, 36, z) : 1)
      far.push({ x, z, h, w: 0.91 + 0.44 * r(), a: r() * TAU })
    }
    for (const { x, z, h, w } of [...close, ...far]) {
      snow.settle(x, z, 0.52 * h * w, 0.71)
      snow.settle(x + 0.264 * h, z + 0.155 * h, 0.62 * h * w, 0.26)
    }
    this.root.add(farFirs(far), ...pineGrove(close), this.hamlets.root)
    this.root.name = 'Tree line & lights on the pass'
  }
  update(f: Frame) {
    this.hamlets.detail(f.quality < 2)
    this.clock.value = f.time
    this.gain.value = f.townLight * f.brilliance
  }
}
