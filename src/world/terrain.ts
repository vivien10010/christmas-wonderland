import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DataTexture,
  DoubleSide,
  Group,
  LinearFilter,
  LinearMipMapLinearFilter,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  RepeatWrapping,
  SRGBColorSpace,
  Vector3,
} from 'three'
import { fbm, noise, sat, sequence, smooth, TAU } from '../core/math'
import { coarseGrid, indexLevels } from '../core/resolution'
import type { Frame } from '../core/scene'

/** All landscape dressing shares this heightfield, including the trees and their contact shadows. */
export function terrain(x: number, z: number) {
  const d = Math.sqrt(x * x + z * z)
  const ring = Math.sqrt((x / 16.8) ** 2 + ((z + 1) / 10.7) ** 2)
  const inside = smooth(0.06, 0.21, Math.abs(ring - 1))
  const banks = smooth(1.085, 1.48, ring) * smooth(14, 25, d)
  const hills = smooth(18, 57, d) * 7.8
  const edge = fbm(x * 0.092 + 13, z * 0.092)
  const pack = (0.009 * Math.cos(x * 2.5 + z) + 0.009 * Math.sin(z * 2.1 - x * 1.5)) * (0.77 * inside + 0.23)
  const wind = (noise(x * 0.9, z * 1.6) - 0.45) * 0.065 + edge * 0.58
  return pack + banks * (wind + hills * edge) + inside * smooth(9.75, 13.7, z) * (0.14 + wind)
}

function tracks() {
  const c = document.createElement('canvas')
  c.width = c.height = 1024
  const ctx = c.getContext('2d')!
  const s = c.width / 42,
    rand = sequence(715)
  ctx.fillStyle = '#f9fcff'
  ctx.fillRect(0, 0, c.width, c.height)
  ctx.translate(c.width / 2, c.width / 2)
  ctx.scale(s, s)
  // Two broken sleigh grooves in newly fallen powder.
  for (const side of [-1, 1]) {
    ctx.save()
    ctx.translate(0, 0.41 * side)
    ctx.beginPath()
    ctx.moveTo(-13, 5.4)
    ctx.bezierCurveTo(-4, 5.3, 1, 8.3, 5.6, 6.55)
    ctx.bezierCurveTo(10, 4.85, 9, 4.9, 11, 1)
    for (const [width, alpha] of [
      [0.25, 0.09],
      [0.12, 0.17],
      [0.06, 0.21],
    ]) {
      ctx.lineWidth = width
      ctx.strokeStyle = 'rgba(88,127,161,' + alpha + ')'
      ctx.stroke()
    }
    ctx.restore()
  }
  const footsteps = (x: number, z: number, theta: number, count: number, turn: number) => {
    for (let i = 0; i < count; i++) {
      const a = theta + turn * i + rand() * 0.12
      const stride = 0.365 + 0.17 * rand()
      const side = (i % 2) * 2 - 1
      x += Math.sin(a) * stride
      z += Math.cos(a) * stride
      ctx.save()
      ctx.translate(x + 0.095 * side * Math.cos(a), z - 0.095 * side * Math.sin(a))
      ctx.rotate(-a + side * 0.18)
      for (const [scale, alpha] of [
        [1.8, 0.13],
        [1.3, 0.15],
        [1, 0.44],
      ]) {
        ctx.save()
        ctx.scale(scale, scale)
        ctx.fillStyle = 'rgba(84,110,148,' + alpha + ')'
        ctx.beginPath()
        ctx.ellipse(0, 0.037, 0.069, 0.092, 0, 0, TAU)
        ctx.fill()
        ctx.beginPath()
        ctx.ellipse(0, -0.068, 0.058, 0.049, 0, 0, TAU)
        ctx.fill()
        ctx.restore()
      }
      ctx.restore()
    }
  }
  footsteps(-8, 2.7, 0.85, 14, 0.068)
  footsteps(3.8, -2.8, -0.15, 17, 0.026)
  footsteps(7.2, 6.7, -2.1, 13, 0.082)
  footsteps(-1.7, 3.35, -0.24, 10, -0.17)
  footsteps(-13, 2, 0.5, 9, -0.106)
  footsteps(-1.7, 11.43, -0.43, 20, 0.067)
  footsteps(0.87, 11.23, 0.79, 21, -0.078)
  const t = new CanvasTexture(c)
  t.colorSpace = SRGBColorSpace
  t.anisotropy = 4
  return t
}

function crystalNoise() {
  const n = 256,
    data = new Uint8Array(n * n * 4)
  const r = sequence(125)
  for (let z = 0; z < n; z++)
    for (let x = 0; x < n; x++) {
      const a = 4 * (x + n * z)
      data[a] = r() * 256
      data[a + 1] = r() * 256
      data[a + 2] = r() * 256
      data[a + 3] = 255
    }
  const map = new DataTexture(data, n, n)
  map.wrapS = map.wrapT = RepeatWrapping
  map.magFilter = LinearFilter
  map.minFilter = LinearMipMapLinearFilter
  map.generateMipmaps = map.needsUpdate = true
  return map
}

// Soft penumbra painted by the windows onto the terrain. Stored in vertex channels;
// the main star and the lamplights can dim independently without more draw calls.
const pools = [
  [-9.4, -4, 4, 0.15],
  [-8.4, 0.72, 4, 0.18],
  [-12.5, 1.2, 4, 0.17],
  [-5.85, -3.1, 3, 0.14],
  [-5.3, 2.2, 2.2, 0.16],
  [-8.3, 4, 3, 0.14],
  [5.3, -1.7, 2.4, 0.13],
  [12, 0.3, 3.5, 0.19],
  [1, -6.3, 4, 0.19],
  [-3.4, -6.8, 3, 0.13],
  [-4.15, 4.35, 2.3, 0.14],
  [-10.5, 3.65, 2.2, 0.11],
  [3.94, 3.8, 2, 0.15],
  [10.4, 3.4, 2, 0.15],
  [5.2, -2.3, 2, 0.13],
  [-16, -5, 3, 0.16],
  [9, -4, 3, 0.17],
  [-6.205, 15.49, 1.59, 0.252],
  [4.755, 15.49, 1.59, 0.252],
  [-9.235, 14.18, 1.34, 0.13],
  [7.785, 14.18, 1.35, 0.13],
]
export class Snowfield {
  readonly root = new Group()
  private warmth = { value: 1 }
  private sparkle = { value: 1 }
  private tree = { value: 1 }
  private grain = crystalNoise()
  private slopes = new Float32Array(257 * 257)
  private bounce = new Float32Array(257 * 257 * 2)
  /** Rasterize broad footprints at construction time on the 0.5 m terrain
   * grid. Far ridgelines fall outside the real-time moon shadow frustum. */
  settle(x: number, z: number, radius: number, occlusion: number, light = 0) {
    const u = 128 + 2 * x,
      v = 128 + 2 * z,
      d = Math.ceil(radius * 3.1)
    for (let j = Math.max(0, Math.floor(v) - d); j <= Math.min(256, Math.ceil(v) + d); j++) {
      for (let i = Math.max(0, Math.floor(u) - d); i <= Math.min(256, Math.ceil(u) + d); i++) {
        const radial = ((i - u) ** 2 + (j - v) ** 2) / (4 * radius ** 2)
        const index = j * 257 + i
        const penumbra = Math.exp(-2.8 * radial)
        this.slopes[index] = Math.max(this.slopes[index], occlusion * penumbra)
        this.bounce[2 * index] += light * penumbra
      }
    }
  }
  constructor() {
    const foot = tracks()
    const mat = new MeshStandardMaterial({
      color: 0xacc8f3,
      roughness: 0.82,
      metalness: 0.035,
      map: foot,
      bumpMap: foot,
      bumpScale: 0.035,
    })
    mat.addEventListener('dispose', () => this.grain.dispose())
    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, {
        crystals: { value: this.grain },
        village: this.warmth,
        fir: this.tree,
        moment: this.sparkle,
      })
      shader.vertexShader =
        'attribute vec2 bounce; attribute float shade; varying vec3 lightPatch; varying vec3 wpt;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
        lightPatch = vec3(bounce,shade);
        wpt=position;
        `,
        )
      shader.fragmentShader =
        `
        uniform sampler2D crystals;
        uniform float village,fir,moment;
        varying vec3 lightPatch; varying vec3 wpt;
        ` +
        shader.fragmentShader
          .replace(
            '#include <map_fragment>',
            `#include <map_fragment>
          vec2 uv=wpt.xz;
          vec3 powder=texture2D(crystals,uv*.24).rgb;
          float dune=texture2D(crystals,uv*.0018).g;
          float drift=texture2D(crystals,uv*.009).r;
          diffuseColor.rgb *= (.76+.22*dune+.085*drift+.095*powder.r)*(1.-lightPatch.z);
          float light=lightPatch.x*village+lightPatch.y*fir;
          diffuseColor.rgb *= 1.-.72*min(light*3.6,1.);
          `,
          )
          .replace(
            '#include <opaque_fragment>',
            `
          float speck=smoothstep(.806,.966,powder.b);
          float fleck=pow(max(0.,cos(dot(wpt.xz,vec2(6.,17.))+moment+1.6*cameraPosition.x)),10.);
          outgoingLight+=vec3(.46,.69,1.)*speck*fleck*.94;
          outgoingLight+=vec3(1.,.453,.144)*light*(.85+.46*drift);
          #include <opaque_fragment>
          `,
          )
    }
    const ground = new PlaneGeometry(128, 128, 256, 256).rotateX(-Math.PI / 2)
    const pos = ground.getAttribute('position'),
      st = ground.getAttribute('uv')
    const patches = this.bounce
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        z = pos.getZ(i)
      pos.setY(i, terrain(x, z))
      st.setXY(i, x / 42 + 0.5, 0.5 - z / 42)
      const d = Math.sqrt(x * x + z * z)
      patches[2 * i + 1] = 0.42 * Math.exp(-(((d - 2.53) / 1.84) ** 2))
      for (const [a, b, r, p] of pools) {
        const rho = ((x - a) ** 2 + (z - b) ** 2) / (r * r)
        if (rho < 2.2) patches[2 * i] += p * Math.exp(-2.13 * rho)
      }
    }
    ground.computeVertexNormals()
    // Preserve the fine contact geometry under the railway and the façades.
    // Thin only the gentle drifts leading up to the ridge.
    const inside = (full: number, half: number, step: number) => (i: number) => {
      const d = Math.abs(i - 128)
      return d <= full || d % (d <= half ? 2 : step) === 0
    }
    indexLevels(
      ground,
      coarseGrid(256, 256, inside(38, 54, 6), inside(32, 52, 6)),
      coarseGrid(256, 256, inside(42, 84, 3), inside(38, 80, 3)),
    )
    ground.setAttribute('bounce', new BufferAttribute(patches, 2))
    ground.setAttribute('shade', new BufferAttribute(this.slopes, 1))
    const mesh = new Mesh(ground, mat)
    mesh.name = 'Fresh powder · sleigh tracks and footprints'
    mesh.receiveShadow = true
    this.root.add(mesh)
  }
  update(f: Frame) {
    this.sparkle.value = f.time * 0.8
    this.tree.value = f.brilliance * f.treeLight
    this.warmth.value = f.brilliance * f.townLight
  }
}

export function mountains() {
  const group = new Group()
  group.name = 'Dovre · glacial cirques'
  const sun = new Vector3(-0.73, 0.59, 0.37).normalize()
  for (let layer = 0; layer < 2; layer++) {
    const segments = layer === 0 ? 823 : 956,
      rows = layer === 0 ? 36 : 58
    const verts = [],
      cols = [],
      indices = []
    const color = new Color()
    const origin = layer * 87
    for (let j = 0; j <= rows; j++) {
      const y = j / rows,
        slope = y <= 0.76 ? y / 0.76 : (1 - y) / 0.24
      for (let i = 0; i <= segments; i++) {
        const theta = (TAU * i) / segments
        const ax = Math.sin(theta),
          az = -Math.cos(theta)
        const r = (layer === 0 ? 64 : 29) + y * (layer === 0 ? 74 : 57)
        const x = ax * r,
          z = az * r
        const warp = fbm(ax * 4 + origin, az * 4)
        const q = theta + 0.24 * warp + 0.065 * (1 - slope)
        const profile =
          0.58 + 0.21 * Math.cos(q * 16.2 + origin) + 0.175 * Math.sin(q * 23 + 2) + 0.125 * Math.cos(q * 42 + 1)
        const erosion = fbm(x * 0.083 + origin, z * 0.083)
        const crest = Math.abs(noise(x * 0.19 + origin, z * 0.19) - 0.5)
        const cut = Math.abs(noise(x * 0.48, z * 0.42) - 0.5) + 0.2 * noise(x * 1.5, z * 1.4)
        const h =
          (layer === 0 ? 21.8 : 13.2) *
          (0.315 + 0.664 * profile + 0.633 * (erosion - 0.44) - 0.211 * crest + 0.13 * cut)
        const y0 =
          -2 + Math.pow(sat(slope), 1.13) * h + Math.sqrt(sat(slope)) * (3.3 * crest + 2.64 * cut + erosion * 1.74)
        verts.push(x, y0, z)
        if (i > 0 && j > 0) {
          const a = (segments + 1) * (j - 1) + i - 1,
            b = a + 1,
            c = a + segments + 1
          indices.push(a, b, c, c, b, c + 1)
        }
      }
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(verts), 3))
    g.setIndex(indices)
    g.computeVertexNormals()
    const ridge = Math.round(0.76 * rows)
    const profile = (gap: number, vertical: number) =>
      coarseGrid(
        segments,
        rows,
        (i) => i % gap === 0,
        (j) => Math.abs(j - ridge) <= 1 || j % vertical === 0,
      )
    indexLevels(g, profile(2, 4), profile(2, 2))
    const normal = g.getAttribute('normal')
    const N = new Vector3()
    for (let i = 0; i < verts.length; i += 3) {
      const h = verts[i + 1]
      N.fromBufferAttribute(normal, i / 3)
      if (N.y < 0) N.negate()
      const lt = Math.max(0, N.dot(sun))
      const grit = fbm(verts[i] * 0.44, verts[i + 2] * 0.34)
      const powder = smooth(0.56, 1.08, N.y + 0.25 * grit) * smooth(2.5, 10.7, h)
      color.setRGB(0.012, 0.028, 0.064).lerp(new Color(0.066, 0.112, 0.196), lt)
      color.addScalar(0.009 * grit)
      color.r += powder * (0.055 + 0.13 * lt)
      color.g += powder * (0.078 + 0.156 * lt)
      color.b += powder * (0.111 + 0.22 * lt)
      color.multiplyScalar(0.42)
      const fog = layer === 0 ? 0.59 + 0.28 * smooth(15, 2, h) : 0.4 + 0.49 * smooth(13, 1, h)
      color.lerp(new Color(0.026, 0.057, 0.139), fog)
      cols.push(color.r, color.g, color.b)
    }
    g.setAttribute('color', new BufferAttribute(new Float32Array(cols), 3))
    const mat = new MeshBasicMaterial({ vertexColors: true, side: DoubleSide, fog: false })
    const rock = crystalNoise()
    mat.addEventListener('dispose', () => rock.dispose())
    mat.onBeforeCompile = (s) => {
      s.uniforms.ice = { value: rock }
      s.vertexShader =
        `varying vec3 xyz;\n` +
        s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n xyz=position;')
      s.fragmentShader =
        `uniform sampler2D ice; varying vec3 xyz;\n` +
        s.fragmentShader.replace(
          '#include <color_fragment>',
          `#include <color_fragment>
        vec2 t=vec2(xyz.x-.56*xyz.z+.31*xyz.y,xyz.y+.12*xyz.x+.12*xyz.z);
        float grain=texture2D(ice,t*vec2(.008,.002)).r*.59+
          texture2D(ice,t*vec2(.023,.009)).g*.27+texture2D(ice,t*vec2(.061,.03)).b*.14;
        diffuseColor.rgb *= .77+.44*grain;
        `,
        )
    }
    const m = new Mesh(g, mat)
    group.add(m)
  }
  return group
}
