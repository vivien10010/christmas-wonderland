import {
  AdditiveBlending,
  CanvasTexture,
  Color,
  DataTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  MeshBasicMaterial,
  MeshStandardMaterial,
  RepeatWrapping,
  SRGBColorSpace,
  type Texture,
} from 'three'
import type { Frame } from '../core/scene'
import type { Finish } from './craft'
import { frozenLake } from './frozen'

type Rect = [number, number, number, number]
const labels: Record<string, [string, string, string]> = {
  coffee: ['CAFÉ  NOËL', '#633328', '#ffda88'],
  gifts: ['GAVER', '#244138', '#ffdc91'],
  ginger: ['BAGERI', '#83352d', '#ffebc5'],
  lodge: ['FJORD', '#2c4454', '#ffd999'],
  cocoa: ['HOT  COCOA', '#8d2f32', '#ffedc7'],
  treats: ['PEPPERKAKE', '#5e3425', '#ffdf9b'],
  garlands: ['JULEBOD', '#24473c', '#ffedba'],
  north: ['NORTH  POLE', '#8b2530', '#fff1c9'],
  station: ['STATION', '#315040', '#ffe6a4'],
  lake: ['SKØYTER', '#704132', '#ffdf96'],
  mail: ['POST', '#ac2330', '#ffe197'],
  menu: ['KAKAO    •    5 kr', '#183529', '#fbe6c8'],
}
/** Single locally drawn atlas for clock faces and small painted lettering. */
function paintedSigns(rects: Map<string, Rect>): Texture {
  if (typeof document === 'undefined') return new DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1)
  const board = document.createElement('canvas')
  board.height = board.width = 1024
  const ctx = board.getContext('2d')!
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  function locate(id: string, x: number, y: number, w: number, h: number) {
    rects.set(id, [(x + 1) / 1024, 1 - (y + h - 1) / 1024, (w - 2) / 1024, (h - 2) / 1024])
  }
  locate('clock', 0, 0, 512, 512)
  ctx.save()
  ctx.translate(256, 256)
  const ivory = ctx.createRadialGradient(0, 0, 26, 0, 0, 248)
  ivory.addColorStop(0, '#ffefbb')
  ivory.addColorStop(0.72, '#ffdb92')
  ivory.addColorStop(1, '#d2934d')
  ctx.fillStyle = ivory
  ctx.beginPath()
  ctx.arc(0, 0, 246, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#56301f'
  for (const r of [17, 104, 109, 121, 193, 224, 230, 240]) {
    ctx.lineWidth = r === 224 ? 5 : 2
    ctx.beginPath()
    ctx.arc(0, 0, r, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.fillStyle = '#432128'
  ctx.font = 'bold 55px Georgia, serif'
  for (let i = 0; i < 60; i++) {
    ctx.rotate(Math.PI / 30)
    const tick = i % 5 === 4
    ctx.fillRect(tick ? -3 : -1, -222, tick ? 6 : 2, tick ? 24 : 16)
    if (tick) {
      ctx.fillText(
        ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][Math.floor(i / 5)],
        0,
        -155,
      )
      ctx.strokeStyle = '#ab6b32'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(0, -25)
      ctx.lineTo(-9, -48)
      ctx.lineTo(0, -88)
      ctx.lineTo(9, -48)
      ctx.closePath()
      ctx.stroke()
    }
  }
  ctx.restore()
  let i = 0
  for (const [key, [text, color, letter]] of Object.entries(labels)) {
    const x = i < 8 ? 512 : 0,
      y = i < 8 ? i * 128 : (i - 4) * 128
    locate(key, x, y, 512, 128)
    ctx.fillStyle = color
    ctx.fillRect(x, y, 512, 128)
    ctx.strokeStyle = letter
    ctx.lineWidth = 3
    ctx.strokeRect(x + 10, y + 10, 492, 108)
    ctx.lineWidth = 1
    ctx.strokeRect(x + 15, y + 15, 482, 98)
    const width = Math.min(76, Math.round(625 / text.length))
    ctx.font = '600 ' + width + 'px Georgia, serif'
    ctx.fillStyle = letter
    ctx.fillText(text, x + 256, y + 66, 420)
    for (const s of [-1, 1]) {
      ctx.save()
      ctx.translate(x + 256 + s * 224, y + 64)
      ctx.rotate(Math.PI / 4)
      ctx.fillRect(-5, -5, 10, 10)
      ctx.restore()
    }
    i++
  }
  const tex = new CanvasTexture(board)
  tex.name = 'Painted signs & clock'
  tex.colorSpace = SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

/** Tileable wood grain. The UVs follow each board's longest axis. */
function grain() {
  const w = 256,
    h = 128
  const bytes = new Uint8Array(w * h * 4)
  let seed = 2406
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  for (let y = 0; y < h; y++) {
    const row = rand() * 15
    for (let x = 0; x < w; x++) {
      const u = (x / w) * Math.PI * 2,
        v = (y / h) * Math.PI * 2
      const a = Math.sin(v * 15 + Math.sin(v * 3 + 0.4 * Math.sin(u)) * 1.3 + Math.sin(u + Math.sin(v)))
      const b = Math.cos(v * 39 + Math.sin(u * 2 + v) * 1.9)
      const knot =
        Math.cos(8 * Math.hypot((x - 119) * 0.017, (y - 37) * 0.085)) *
        Math.exp(-Math.hypot((x - 119) * 0.018, (y - 37) * 0.094))
      const value = Math.max(0, Math.min(255, 200 + 15 * a + 13 * b + row + rand() * 14 + 37 * knot))
      const slot = (y * w + x) * 4
      bytes[slot] = bytes[slot + 1] = bytes[slot + 2] = value
      bytes[slot + 3] = 255
    }
  }
  const tex = new DataTexture(bytes, w, h)
  tex.wrapS = tex.wrapT = RepeatWrapping
  tex.generateMipmaps = true
  tex.magFilter = LinearFilter
  tex.minFilter = LinearMipmapLinearFilter
  tex.needsUpdate = true
  return tex
}

type Materials = Record<Finish, MeshStandardMaterial | MeshBasicMaterial>
export class VillageFinish {
  readonly materials: Materials
  private readonly rects = new Map<string, Rect>()
  private readonly uniforms = {
    vClock: { value: 0 },
    vNight: { value: 1 },
    vStrength: { value: 1 },
    vWheel: { value: 1 },
  }
  private readonly paint: MeshStandardMaterial
  constructor() {
    const texture = paintedSigns(this.rects)
    const plank = grain()
    this.paint = new MeshStandardMaterial({
      map: texture,
      emissiveMap: texture,
      emissive: new Color(0.77, 0.54, 0.28),
      roughness: 0.62,
      alphaTest: 0.38,
    })
    const light = (kind: 'shadow' | 'spill' | 'illuminated') => {
      const wash = kind !== 'illuminated'
      const mat = new MeshBasicMaterial({
        vertexColors: true,
        transparent: wash,
        depthWrite: !wash,
        fog: !wash,
        ...(kind === 'spill' ? { blending: AdditiveBlending } : {}),
      })
      mat.customProgramCacheKey = () => 'village:' + kind
      mat.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, this.uniforms)
        shader.vertexShader =
          `
          attribute vec2 village;
          varying vec2 vPane;
          varying vec2 vSignal;
        ` +
          shader.vertexShader.replace(
            '#include <uv_vertex>',
            `
          #include <uv_vertex>
          vPane=uv;
          vSignal=village;
        `,
          )
        const program =
          kind === 'illuminated'
            ? `
          // Window panels have a deeper amber shade under the lintel,
          // fine fabric pleats, and a pair of breathing curtains.
          if (vSignal.y>.5) {
            vec2 q=vPane;
            float edge=abs(q.x-.5)*2.;
            float valance=.71+.13*sin(3.6*q.y+.22*sin(vClock*.73+10.*vSignal.x))+.036*sin(11.*q.y);
            float drape=smoothstep(valance-.03,valance+.02,edge);
            vec3 linen=vec3(.44,.21,.16)*(.74+.26*cos(q.x*58.+q.y*4.));
            vec3 amber=mix(vec3(1.22,1.08,.96),vec3(.53,.27,.14),q.y*q.y);
            amber*=1.-.4*smoothstep(.83,1.,edge);
            if (vSignal.y<1.5) amber*=mix(vec3(1.),linen,drape);
            float candle=1.-smoothstep(0.,.22,length((q-vec2(.55,.22))*vec2(1.,.79)));
            diffuseColor.rgb*=amber+vec3(.48,.31,.12)*candle;
          }
          diffuseColor.rgb *= mix(.035,1.,windowOn);
        `
            : `
          vec2 q=(vPane-.5)*2.;
          float d=dot(q,q);
          float shade=pow(max(0.,1.-d),2.8);
          ${kind === 'shadow' ? 'diffuseColor.a*=shade*vSignal.y;' : 'diffuseColor.a*=shade*windowOn;'}
        `
        shader.fragmentShader =
          `
          uniform float vClock;
          uniform float vNight;
          uniform float vStrength;
          varying vec2 vPane;
          varying vec2 vSignal;
        ` +
          shader.fragmentShader.replace(
            '#include <color_fragment>',
            `
          #include <color_fragment>
          float windowOn=smoothstep(vSignal.x*.84,vSignal.x*.84+.16,vNight)*vStrength;
          windowOn*=1.+.038*sin(vClock*1.25+vSignal.x*35.)+.013*sin(vClock*3.8+vSignal.x*14.);
          ${program}
        `,
          )
      }
      return mat
    }
    this.materials = {
      timber: new MeshStandardMaterial({
        vertexColors: true,
        map: plank,
        bumpMap: plank,
        bumpScale: 0.024,
        roughness: 0.77,
      }),
      enamel: new MeshStandardMaterial({ vertexColors: true, roughness: 0.46, metalness: 0.23 }),
      cloth: new MeshStandardMaterial({ vertexColors: true, roughness: 0.89 }),
      snow: new MeshStandardMaterial({ vertexColors: true, roughness: 0.78 }),
      brass: new MeshStandardMaterial({ vertexColors: true, metalness: 0.78, roughness: 0.28 }),
      ice: new MeshStandardMaterial({ vertexColors: true, roughness: 0.26, metalness: 0.31 }),
      floe: frozenLake(this.uniforms),
      paint: this.paint,
      illuminated: light('illuminated'),
      shadow: light('shadow'),
      spill: light('spill'),
    }
  }
  rect(id: string): Rect {
    return this.rects.get(id) ?? [0, 0, 1, 1]
  }
  update(f: Frame) {
    this.uniforms.vClock.value = f.time
    this.uniforms.vNight.value = f.townLight
    this.uniforms.vWheel.value = f.wheelLight
    this.uniforms.vStrength.value = f.brilliance
    this.paint.emissiveIntensity = 0.08 + f.townLight * f.brilliance
  }
}
