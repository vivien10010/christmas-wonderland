import {
  BufferGeometry,
  CanvasTexture,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshStandardMaterial,
  SRGBColorSpace,
  Vector3,
} from 'three'
import type { Frame } from '../core/scene'
import { Batch, Craft, V } from './craft'
import { garlandDistance, radial, radius, seedRandom, tau, treeTip, type Mount, type Random } from './types'

/**
 * Four densely needled twig shapes. Their tapered, overlapping side shoots are
 * drawn once into an alpha-tested atlas. The needles on the leading shoots
 * also have individual geometry at close range.
 */
function spruceAtlas() {
  const W = 384,
    H = 544
  const c = document.createElement('canvas')
  c.width = W * 2
  c.height = H * 2
  const ctx = c.getContext('2d')!
  const rand = seedRandom(23637)
  ctx.lineCap = 'round'
  function line(x: number, y: number, dx: number, dy: number, w: number, color: string) {
    ctx.strokeStyle = color
    ctx.lineWidth = w
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.quadraticCurveTo(x + dx * 0.55 + dy * 0.06, y + dy * 0.55 - dx * 0.06, x + dx, y + dy)
    ctx.stroke()
  }
  const shades = ['#15513d', '#164838', '#165743', '#287054', '#1e6046', '#376e57', '#32664b', '#477b57', '#5e9174']
  for (let k = 0; k < 4; k++) {
    ctx.save()
    ctx.translate(W * (k % 2), H * Math.floor(k / 2))
    const start = H - 20
    const height = H - 74
    const bias = (rand() - 0.5) * 0.14
    line(W / 2, start, 0, -height, 10, '#57442a')
    for (let row = 0; row < 15; row++) {
      for (let sign = -1; sign <= 1; sign += 2) {
        const t = (row + rand() * 0.68) / 15
        const x = W / 2 + (1 - t) * Math.sin(t * Math.PI) * (rand() - 0.5) * 9
        const y = start - t * height * 0.93
        const dx = sign * (0.71 + rand() * 0.29) * (W * 0.334) * (1 - Math.pow(t, 2.1)) * (1 + sign * bias)
        const dy = -(0.6 + rand() * 0.4) * (92 - 24 * t)
        line(x, y, dx, dy, 8.1 * (1 - t * 0.43), '#1a4932')
        const len = Math.hypot(dx, dy)
        const a = Math.atan2(dy, dx)
        for (let j = 0; j < Math.floor(len * 0.62); j++) {
          const u = rand()
          const tilt = (j % 2 === 0 ? -1 : 1) * (0.18 + rand() * 0.88) * (1 - u * 0.42)
          const theta = a + tilt
          const l = (25 + rand() * 26) * (1 - t * 0.36) * (1 - 0.16 * u)
          const col = Math.floor(rand() * 6 + 0.85 * u + 1.35 * t)
          line(x + u * dx, y + u * dy, Math.cos(theta) * l, Math.sin(theta) * l, 2.6 + rand() * 2.5, shades[col])
        }
      }
    }
    for (let j = 0; j < 308; j++) {
      const t = rand()
      const a = (j % 2 === 0 ? -1 : 1) * (0.15 + rand() * 0.82)
      const l = (28 + rand() * 28) * (1 - 0.35 * t)
      line(
        W / 2,
        start - t * height,
        Math.sin(a) * l,
        -Math.cos(a) * l,
        2.4 + rand() * 2.2,
        shades[Math.floor(rand() * 6 + 1.6 * t)],
      )
    }
    ctx.restore()
  }
  const map = new CanvasTexture(c)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4
  return map
}

const UP = V(0, 1, 0)
const needleTint = new Color()

function sprig(b: Batch, rand: Random, base: Vector3, axis: Vector3, spread: number, roll: number, ao: number) {
  const dir = axis.clone().normalize()
  const side = UP.clone().cross(dir).normalize().applyAxisAngle(dir, roll)
  const normal = dir.clone().cross(side).normalize()
  const card = Math.floor(rand() * 4)
  const start = b.size
  const bend = (0.043 + rand() * 0.047) * spread * 2
  const tint = V(0.9 + rand() * 0.32, 0.94 + rand() * 0.21, 0.83 + rand() * 0.38)
  const pos = V(),
    n = V()
  for (let i = 0; i < 4; i++) {
    const t = i / 3
    const center = base.clone().addScaledVector(axis, t)
    center.y -= bend * Math.sin(t * Math.PI)
    const f = (0.57 + 0.56 * t) * ao
    for (let j = 0; j < 3; j++) {
      const k = j - 1
      pos
        .copy(center)
        .addScaledVector(side, k * spread * 0.5)
        .addScaledVector(normal, spread * (0.051 - 0.225 * k * k))
      n.copy(normal)
        .addScaledVector(side, k * 0.63)
        .addScaledVector(dir, 0.39 - 0.32 * t)
        .normalize()
      needleTint.setRGB(tint.x * f, tint.y * f, tint.z * f)
      b.at(pos, needleTint, n, ((card % 2) + j / 2) * 0.5, ((card >> 1) + t) * 0.5)
      if (i && j) {
        const u = start + i * 3 + j
        b.quad(u - 4, u - 1, u, u - 3)
      }
    }
  }
}

/** Uneven snow follows the full limb and spills over side shoots. The
 * cross-section folds into the needles rather than making isolated ellipses. */
function frosting(b: Batch, rand: Random, base: Vector3, axis: Vector3, w: number, h: number, leader = false) {
  const dir = axis.clone().normalize()
  const side = UP.clone().cross(dir).normalize()
  const up = dir.clone().cross(side)
  const start = b.size
  const drift = (rand() - 0.5) * w * 0.94
  const bow = 0.034 + rand() * 0.047
  const cold = new Color(0x66879f)
  const bright = new Color(0xe3f1ff)
  const c = new Color()
  const bands = 7
  const cross = [0, 0.704, 1, 0.63, -0.63, -1, -0.704]
  const ridge = [1, 0.76, -0.033, -0.84, -0.84, -0.033, 0.76]
  for (let i = 0; i <= 6; i++) {
    const t = i / 6
    const f = Math.max(0.002, Math.sin(t * Math.PI)) ** 0.315
    const u = leader ? t * 1.78 - 0.86 : t * 1.28 - 0.33
    const p = base
      .clone()
      .addScaledVector(axis, u)
      .addScaledVector(up, -0.008 + bow * (t - 0.74) ** 2)
      .addScaledVector(side, Math.sin(5 * t) * drift)
    const width = w * (leader ? 1.69 : 1.13) * (0.742 + rand() * 0.347) * (1 - 0.27 * t)
    const height = h * (0.53 + rand() * 0.33)
    for (let j = 0; j < bands; j++) {
      const bump = rand() - 0.5
      const k = cross[j]
      const vertical = ridge[j]
      const slide = width * f * Math.abs(k) * (0.266 + 0.15 * bump)
      const point = p
        .clone()
        .addScaledVector(side, width * f * k * (1 + bump * 0.245))
        .addScaledVector(up, height * f * (vertical + 0.21 * bump) - slide)
        .addScaledVector(dir, f * bump * (leader ? 0.049 : 0.029))
      c.copy(cold).lerp(bright, Math.min(1, Math.max(0, 0.61 + 0.48 * vertical + 0.064 * bump)))
      b.at(point, c)
      if (i) {
        const u = start + i * bands
        const k = (j + 1) % bands
        b.quad(u - bands + j, u + j, u + k, u - bands + k)
      }
    }
  }
}

function needles(b: Batch, r: Random, base: Vector3, axis: Vector3) {
  const dir = axis.clone().normalize()
  const side = UP.clone().cross(dir).normalize()
  const up = dir.clone().cross(side)
  const baseColor = new Color(0x154f38)
  const tipColor = new Color(0x579365)
  const shade = new Color()
  for (let i = 0; i < 66; i++) {
    const t = 0.58 + r() * 0.4,
      a = i * 2.39996
    const u = base.clone().addScaledVector(axis, t)
    const normal = side.clone().multiplyScalar(Math.sin(a)).addScaledVector(up, Math.cos(a))
    u.addScaledVector(normal, 0.015)
    const across = dir
      .clone()
      .cross(normal)
      .multiplyScalar(0.003 + r() * 0.004)
    const tip = u
      .clone()
      .addScaledVector(normal, 0.048 + r() * 0.064)
      .addScaledVector(dir, 0.041 + r() * 0.05)
    const start = b.size
    b.at(u.clone().sub(across), baseColor, normal)
    b.at(u.clone().add(across), baseColor, normal)
    b.at(tip, shade.copy(baseColor).lerp(tipColor, r() * 0.56 + 0.42), normal)
    b.tri(start, start + 1, start + 2)
  }
}

interface Bough {
  a: number
  r: number
  y: number
  span: number
  sag: number
  phase: number
}

function sample(branch: Bough, t: number) {
  const { a, r, y, sag, phase } = branch
  return radial(
    a + Math.sin(Math.PI * t) * phase,
    r * t,
    y + sag * Math.pow(1 - t, 1.35) - 0.054 * Math.sin(t * Math.PI),
  )
}

function generate() {
  const rand = seedRandom(766078)
  const detailRand = seedRandom(17543)
  const wood = new Craft(),
    sprays = new Batch(),
    snow = new Batch(),
    tips = new Batch()
  const mounts: Mount[] = []
  const lamps: Vector3[] = []
  wood.pole('matte', 0x634638, V(0, -0.04, 0), V(0, treeTip, 0), 0.245, 0.027, 13, true)
  for (let j = 0; j < 17; j++) {
    const a = rand() * tau
    wood.pole('matte', j % 2 ? 0x4c3223 : 0x76503b, radial(a, 0.237, 0), radial(a, 0.19, 2.4), 0.026, 0.013, 4)
  }
  function site(p: Vector3) {
    const a = Math.atan2(p.x, p.z)
    const r = Math.hypot(p.x, p.z)
    const limit = radius(p.y, a)
    if (r < limit - 0.19 || p.y < 0.998 || p.y > 9.12) return
    mounts.push({ a, y: p.y, r: Math.max(r, limit - 0.015) })
  }
  for (let level = 0; level < 27; level++) {
    const v = 1 - level / 27
    const base = 0.94 + level * 0.313
    const r = radius(base, 0)
    const count = Math.max(5, Math.round((tau * r) / (0.47 + 0.27 * v)))
    const phase = level * 2.39996 + 0.052 * rand()
    for (let k = 0; k < count; k++) {
      const a = phase + ((k + 0.32 * (rand() - 0.5)) * tau) / count
      const y = base + (rand() - 0.5) * (0.215 + 0.13 * v)
      const b: Bough = {
        a,
        r: radius(y, a) + (0.054 + 0.078 * v) * (rand() * 2 - 1),
        y,
        sag: (0.3 + v * 0.48) * (0.55 + 0.65 * rand()),
        span: (0.42 + v * 0.35) * (0.84 + rand() * 0.26),
        phase: (rand() - 0.5) * 0.18,
      }
      const first = sample(b, 0),
        knee = sample(b, 0.52),
        head = sample(b, 1)
      const elbow = sample(b, 0.79)
      wood.pole('matte', 0x443123, first, knee, 0.014 + 0.022 * v, 0.014, 5)
      wood.pole('matte', 0x35281f, knee, elbow, 0.014, 0.009, 4)
      wood.pole('matte', 0x35281f, elbow, head, 0.009, 0.0037, 4)
      site(head)
      const tail = sample(b, Math.max(0.04, 1 - b.span / b.r))
      const spine = head.clone().sub(tail)
      const branchTone = 0.79 + rand() * 0.3
      const frost = rand()
      sprig(sprays, rand, tail, spine, b.span * 0.65, (rand() - 0.5) * 0.72, branchTone)
      sprig(sprays, rand, tail, spine, b.span * 0.54, (rand() > 0.5 ? 1 : -1) * 1.02, branchTone * 0.95)
      // Extend the darker interior beyond the drooping tips so the inner
      // spruce remains full in a ground-level, close-up view.
      const low = sample(b, 0.34),
        high = sample(b, 0.91)
      const inner = high.sub(low)
      sprig(sprays, detailRand, low, inner, b.span * 0.86, (detailRand() - 0.5) * 0.62, branchTone * 0.73)
      sprig(sprays, detailRand, knee, head.clone().sub(knee), b.span * 0.71, detailRand() - 0.5, branchTone * 0.82)
      needles(tips, detailRand, tail, spine)
      if (frost > 0.33) {
        const start = tail.clone().addScaledVector(spine, 0.09 + rand() * 0.25)
        start.y += 0.035
        frosting(
          snow,
          rand,
          start,
          spine.clone().multiplyScalar(0.46 + rand() * 0.38),
          b.span * (0.17 + rand() * 0.11),
          0.049 + 0.04 * v + rand() * 0.025,
          true,
        )
      }
      const pairs = 4 + Math.floor(v * 4.1)
      const t0 = Math.max(0.025, 1 - 1.57 / b.r)
      for (let s = 0; s < pairs; s++) {
        for (let sign = -1; sign <= 1; sign += 2) {
          const t = t0 + ((0.88 - t0) * (s + rand() * 0.69)) / pairs
          const root = sample(b, t)
          const len = Math.min(0.21 + 0.42 * v, b.r * (1 - t) + 0.056) * (0.84 + rand() * 0.32)
          const sweep = a + sign * (0.36 + 0.67 * rand())
          const twig = radial(sweep, len, -(0.082 + 0.21 * rand()) * (0.59 + 0.5 * v))
          const spread = Math.min(len * 1.21, 0.265 + 0.173 * v) * (0.89 + 0.31 * rand())
          sprig(sprays, rand, root, twig, spread, sign * (rand() * 0.69 + 0.15), branchTone * (0.62 + 0.5 * t))
          if (s < pairs - 2 && s % 2 === 0) {
            sprig(
              sprays,
              rand,
              root,
              twig,
              spread * 0.91,
              -sign * (0.45 + rand() * 0.67),
              branchTone * (0.48 + 0.55 * t),
            )
          }
          const end = root.clone().add(twig)
          site(end)
          if (s >= pairs - 3 && rand() < 0.067) {
            const th = Math.atan2(end.x, end.z)
            lamps.push(radial(th, radius(end.y, th) + rand() * 0.095, end.y))
          }
          if (s >= pairs - 3 && rand() < 0.162 + frost * 0.075) {
            const start = root.clone().addScaledVector(twig, 0.21)
            start.y += 0.025
            frosting(
              snow,
              rand,
              start,
              twig.clone().multiplyScalar(0.62 + rand() * 0.21),
              spread * (0.184 + rand() * 0.15),
              0.04 + 0.022 * v + rand() * 0.02,
            )
          }
        }
      }
    }
  }
  // The terminal shoot and a few upright, finer needles under the socket.
  for (let i = 0; i < 17; i++) {
    const a = i * 2.39996
    const y = 8.86 + i * 0.027
    const r = 0.24 - 0.012 * i
    sprig(sprays, rand, V(0, y, 0), radial(a, r, 0.115 + rand() * 0.12), 0.17, rand() - 0.5, 0.96)
  }
  return {
    trunk: wood.finish()[0].geometry,
    needles: tips.build(),
    foliage: sprays.build(),
    snow: snow.build(),
    mounts,
    lamps,
  }
}

function warmth(g: BufferGeometry) {
  const p = g.getAttribute('position')
  const attr = new Float32Array(p.count)
  const n = g.getAttribute('normal')
  const frost = new Float32Array(p.count)
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i)
    const a = Math.atan2(x, z)
    const dr = Math.hypot(x, z) - radius(y, a) - 0.1
    const dy = garlandDistance(y, a)
    attr[i] = Math.exp(-dr * dr * 10.6 - dy * dy * 11.8)
    const top = Math.max(0, n.getY(i))
    const exposed = Math.max(0, Math.min(1, (dr + 0.92) * 1.94))
    const wind = 0.55 + 0.23 * Math.sin(x * 7.56 + y * 12 + z * 3.4) + 0.21 * Math.cos(y * 9.47 - x * 6.2 + z * 4.3)
    frost[i] = top * exposed * wind
  }
  g.setAttribute('aWarm', new Float32BufferAttribute(attr, 1))
  g.setAttribute('aHoar', new Float32BufferAttribute(frost, 1))
}

// Alternative index buffers decimate the curved surfaces at distance. The
// authored colours, UVs and normal data stay shared between all three LODs.
function surfaceLevels(g: BufferGeometry, leaf: boolean) {
  function simplify(low: boolean) {
    const result = new BufferGeometry()
    for (const name of Object.keys(g.attributes)) result.setAttribute(name, g.attributes[name])
    const stride = leaf ? 3 : 7
    const block = leaf ? 12 : 49
    const rows = leaf ? (low ? [0, 3] : [0, 2, 3]) : low ? [0, 2, 4, 6] : [0, 1, 3, 5, 6]
    const columns = leaf ? [0, 1, 2] : low ? [0, 2, 3, 5, 0] : [0, 1, 2, 4, 5, 6, 0]
    const index: number[] = []
    const count = g.getAttribute('position').count
    for (let offset = 0; offset < count; offset += block) {
      for (let i = 1; i < rows.length; i++) {
        const a = offset + stride * rows[i - 1]
        const b = offset + stride * rows[i]
        for (let j = 1; j < columns.length; j++) {
          const p = columns[j - 1],
            q = columns[j]
          index.push(a + p, b + p, a + q, b + p, b + q, a + q)
        }
      }
    }
    result.setIndex(index)
    return result
  }
  return [simplify(true), simplify(false), g]
}

export class Spruce {
  root = new Group()
  mounts: Mount[]
  lamps: Vector3[]
  private tips: Mesh
  private foliage: Mesh
  private cap: Mesh
  private leafLevels: BufferGeometry[]
  private snowLevels: BufferGeometry[]
  private detail = 1
  private uniforms = {
    uGleam: { value: new Color(0xffad48) },
    uLightFront: { value: 1 },
    uGleamGain: { value: 1 },
  }
  constructor() {
    const tree = generate()
    this.mounts = tree.mounts
    this.lamps = tree.lamps
    this.root.name = 'Nordmann fir'
    const trunk = new Mesh(tree.trunk, new MeshStandardMaterial({ vertexColors: true, roughness: 0.96 }))
    const mat = new MeshStandardMaterial({
      vertexColors: true,
      side: DoubleSide,
      alphaTest: 0.35,
      alphaToCoverage: true,
      map: spruceAtlas(),
      roughness: 0.89,
    })
    const snowMat = new MeshStandardMaterial({ vertexColors: true, roughness: 0.85 })
    warmth(tree.foliage)
    warmth(tree.snow)
    for (const m of [mat, snowMat]) {
      m.customProgramCacheKey = () => (m === mat ? 'spruce-a' : 'spruce-b')
      m.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, this.uniforms)
        shader.vertexShader =
          'attribute float aWarm, aHoar; varying vec3 vBough;\n' +
          shader.vertexShader.replace(
            '#include <begin_vertex>',
            '#include <begin_vertex>\n vBough=vec3(aWarm,position.y,aHoar);',
          )
        shader.fragmentShader =
          'uniform vec3 uGleam;uniform float uLightFront,uGleamGain;varying vec3 vBough;\n' +
          shader.fragmentShader.replace(
            '#include <emissivemap_fragment>',
            `#include <emissivemap_fragment>
            float boughIllum = vBough.x*uGleamGain*(1.-smoothstep(uLightFront-.29,uLightFront+.3,vBough.y));
            totalEmissiveRadiance += boughIllum*uGleam*${m === mat ? '(.008+diffuseColor.rgb*.61)' : '(.011+diffuseColor.rgb*.175)'};
          `,
          )
        if (m === mat)
          shader.fragmentShader = shader.fragmentShader.replace(
            '#include <color_fragment>',
            `#include <color_fragment>
            float hoar=smoothstep(.562,.96,vBough.z+diffuseColor.g*.9);
            diffuseColor.rgb*=vec3(.79,1.05,.96);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.57,.735,.86),hoar*.72);
          `,
          )
        else {
          shader.vertexShader =
            'varying vec3 snowPosition;\n' +
            shader.vertexShader.replace(
              '#include <begin_vertex>',
              '#include <begin_vertex>\n snowPosition=position;',
            )
          shader.fragmentShader =
            'varying vec3 snowPosition;\n' +
            shader.fragmentShader.replace(
              '#include <opaque_fragment>',
              `
            vec3 lattice=snowPosition*82.;
            vec3 seed=fract(floor(lattice)*vec3(.1297,.219,.1763));
            seed+=dot(seed,seed.yzx+18.18);
            float frost=fract((seed.x+seed.y)*seed.z);
            float falloff=1.-smoothstep(.44,1.35,length(fwidth(lattice)));
            vec3 fine=fract(lattice)-.5;
            float grain=smoothstep(.913,.999,frost)*exp(-14.*dot(fine,fine));
            float spec=pow(max(0.,sin(dot(snowPosition,vec3(30.,56.,81.))+cameraPosition.x*.93)),6.);
            outgoingLight*=1.+(frost-.5)*.063*falloff;
            outgoingLight+=vec3(.67,.8,1.)*spec*grain*falloff;
            #include <opaque_fragment>
          `,
            )
        }
      }
    }
    this.leafLevels = surfaceLevels(tree.foliage, true)
    this.snowLevels = surfaceLevels(tree.snow, false)
    const foliage = (this.foliage = new Mesh(this.leafLevels[1], mat))
    const snow = (this.cap = new Mesh(this.snowLevels[1], snowMat))
    this.tips = new Mesh(
      tree.needles,
      new MeshStandardMaterial({ vertexColors: true, side: DoubleSide, roughness: 0.85 }),
    )
    trunk.castShadow = trunk.receiveShadow = foliage.castShadow = foliage.receiveShadow = true
    snow.castShadow = snow.receiveShadow = true
    foliage.name = 'Drooping boughs'
    snow.name = 'Wind-settled snow'
    this.tips.name = 'Leading shoot needles'
    this.root.add(trunk, foliage, snow, this.tips)
  }
  update(f: Frame, tint: Color, strength: number) {
    const dist = f.eye.distanceToSquared(centre)
    const near = f.quality === 3 ? 32 : f.quality === 2 ? 16 : f.quality === 1 ? 9 : 0
    const middle = f.quality === 3 ? 50 : f.quality === 2 ? 34 : f.quality === 1 ? 20 : 9
    const back = middle + (this.detail === 0 ? -1 : 1)
    const zoom = near + (this.detail === 2 ? 1 : -1)
    const level = dist > back * back ? 0 : dist > zoom * zoom ? 1 : 2
    if (level !== this.detail) {
      this.detail = level
      this.foliage.geometry = this.leafLevels[level]
      this.cap.geometry = this.snowLevels[level]
    }
    this.tips.visible = f.quality > 0 && level === 2
    this.uniforms.uLightFront.value = f.treeLight * 10
    this.uniforms.uGleamGain.value = strength
    this.uniforms.uGleam.value.copy(tint)
  }
  disposeLevels() {
    for (const levels of [this.leafLevels, this.snowLevels]) {
      levels.forEach((g, i) => {
        if (i !== this.detail) g.dispose()
      })
    }
  }
}
const centre = V(0, 4.75, 0)
