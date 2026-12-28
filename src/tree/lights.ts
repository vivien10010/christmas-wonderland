import {
  AdditiveBlending,
  Color,
  Group,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  Mesh,
  PlaneGeometry,
  Ray,
  ShaderMaterial,
  Vector3,
} from 'three'
import type { Frame } from '../core/scene'
import { Craft, V } from './craft'
import { OrnamentShop } from './materials'
import {
  radial,
  radius,
  seedRandom,
  starY,
  tau,
  turns,
  wire,
  wireY,
  type LightColor,
  type LightMode,
  type Mount,
  type Placed,
} from './types'

interface Bulb {
  point: Vector3
  size: number
  path: number
  multi: boolean
}
const colors: Record<LightColor, number> = { warm: 0, rainbow: 1, ice: 2, rose: 3 }
const modes: Record<LightMode, number> = { steady: 0, twinkle: 1, chase: 2, off: 3 }
const bounced: Record<LightColor, Color> = {
  warm: new Color(0xffac3e),
  rainbow: new Color(0xff995b),
  ice: new Color(0x6cd7ff),
  rose: new Color(0xff6982),
}

// The light source and its optical halo are drawn on one GPU-aligned quad.
// Independent of viewport size and MSAA. The real braided wire remains 3D.
function makeFairyMaterial() {
  return new ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uMode: { value: 1 },
      uPalette: { value: 0 },
      uFront: { value: 1 },
      uEnergy: { value: 1 },
    },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    vertexShader: `
      attribute vec3 aPoint;
      attribute vec4 aData;
      varying vec2 p;
      varying vec3 lamp;
      varying float ray;
      uniform float uTime, uMode, uPalette, uFront, uEnergy;
      vec3 festive(float k) {
        if (k<1.) return vec3(1.,.045,.055);
        if (k<2.) return vec3(1.,.57,.11);
        if (k<3.) return vec3(.055,.98,.41);
        if (k<4.) return vec3(.096,.49,1.);
        return vec3(.89,.18,.56);
      }
      void main() {
        p=position.xy*2.;
        float r=aData.x, s=aData.y, rnd=aData.z;
        float front=1.-smoothstep(uFront-.23,uFront+.23,aPoint.y);
        float f=1.;
        if(uMode==1.) f=.84+.19*sin(uTime*(1.4+1.9*rnd)+s*153.)+.07*cos(5.*uTime+s*81.);
        if(uMode==2.) f=.34+.97*pow(max(0.,.5+.5*cos(s*167.-3.5*uTime)),3.);
        float palette=(aData.w>.5 && uPalette==0.)?1.:uPalette;
        vec3 c=mix(vec3(1.,.304,.043),vec3(1.,.531,.154),rnd);
        if (palette==1.) c=festive(mod(floor(s*560.),5.));
        if (palette==2.) c=mix(vec3(.21,.69,1.),vec3(.71,.95,1.),rnd);
        if (palette==3.) c=mix(vec3(1.,.128,.17),vec3(1.,.65,.45),rnd);
        ray=smoothstep(.87,.98,rnd)*pow(max(0.,.5+.5*cos(uTime*1.46+34.*rnd)),3.);
        lamp=c*(f+ray*.36)*front*uEnergy;
        vec4 center=modelViewMatrix*vec4(aPoint,1.);
        center.xy += p*r*7.6;
        center.z += r*.45;
        gl_Position=projectionMatrix*center;
      }
    `,
    fragmentShader: `
      varying vec2 p;
      varying vec3 lamp;
      varying float ray;
      void main() {
        float d=length(p);
        float width=clamp(fwidth(d)*.68,.016,.135);
        float core=(1.-smoothstep(.119-width,.119+width,d))*4.24;
        float halo=(.462*exp(-5.86*d)+.39*exp(-11.*d))*(1.-smoothstep(.69,1.,d));
        float crosshair=ray*exp(-min(abs(p.x),abs(p.y))*40.)*pow(max(0.,1.-d),2.6);
        gl_FragColor=vec4(lamp*(core+halo+crosshair),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  })
}

function lightGeometry(lights: Bulb[]) {
  const p: number[] = [],
    attr: number[] = []
  const r = seedRandom(218707)
  for (const { point, size, path, multi } of lights) {
    p.push(point.x, point.y, point.z)
    attr.push(size, path, r(), multi ? 1 : 0)
  }
  const plate = new PlaneGeometry(1, 1)
  const g = new InstancedBufferGeometry()
  g.setIndex(plate.index)
  g.setAttribute('position', plate.attributes.position)
  g.setAttribute('aPoint', new InstancedBufferAttribute(new Float32Array(p), 3))
  g.setAttribute('aData', new InstancedBufferAttribute(new Float32Array(attr), 4))
  g.instanceCount = lights.length
  return g
}

function starAura() {
  const material = new ShaderMaterial({
    uniforms: { energy: { value: 1 }, tint: { value: new Color(0xffb14a) } },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    vertexShader: `
      varying vec2 p;
      void main() {
        p=position.xy*2.;
        vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
        center.xy+=position.xy*length(modelMatrix[0].xyz)*3.68;
        gl_Position=projectionMatrix*center;
      }`,
    fragmentShader: `
      uniform vec3 tint; uniform float energy;
      varying vec2 p;
      void main(){
        float d=length(p);
        float rays=exp(-abs(p.x)*61.)+exp(-abs(p.y)*69.);
        rays += .45*(exp(-abs(p.x+p.y)*49.)+exp(-abs(p.x-p.y)*49.));
        float glimmer=(.81*exp(-5.5*d)+rays*.38*exp(-3.1*d))*(1.-smoothstep(.78,1.,d));
        gl_FragColor=vec4(tint*glimmer*energy,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
  const halo = new Mesh(new PlaneGeometry(1, 1), material)
  halo.position.y = starY
  halo.frustumCulled = false
  return halo
}

function loop(m: Mount, p: Placed, t: number) {
  const angle = m.a + t * tau + (p.angle * Math.PI) / 180
  const amplitude = Math.min(0.142, radius(m.y, m.a) * 0.088) * p.scale
  const y = m.y + amplitude * (Math.cos(t * tau * 5 + 0.62) - 0.81) + 0.035 * Math.sin(t * tau * 2)
  return radial(angle, radius(y, angle) + (p.kind === 'ribbon' ? 0.154 : 0.19), y)
}

function band(m: Mount, p: Placed, shop: OrnamentShop, ghost = false) {
  const product = new Craft()
  const points = Array.from({ length: 100 }, (_, i) => loop(m, p, i / 100))
  const lights: Bulb[] = []
  if (p.kind === 'lights') {
    product.tube('metal', 0x986229, points, 0.015 * p.scale, 96, 5, true)
    const count = Math.max(15, Math.round((radius(m.y, m.a) * tau) / 0.212))
    for (let j = 0; j < count; j++) {
      const position = loop(m, p, j / count)
      lights.push({ point: position, size: 0.059 * p.scale, path: j / 560, multi: true })
      if (ghost) product.bead('metal', [0xff771a, 0x8af3ff, 0xf3799b, 0xffde68][j % 4], position, 0.078 * p.scale)
    }
  } else {
    const b = product.layer('satin')
    const stops = [-1, -0.88, -0.76, 0, 0.76, 0.88, 1]
    const cols = [0xffdd87, 0xffe694, 0xc78123, 0xffc442, 0xd8922c, 0xffe7a2, 0xffdc79]
    const q = V()
    for (let i = 0; i <= points.length; i++) {
      const t = i / points.length
      const pos = points[i % points.length]
      const a = m.a + tau * t + (p.angle * Math.PI) / 180
      const normal = radial(a, 1, 0.32 * Math.cos(t * tau * 6)).normalize()
      const rise = V(0, 1, 0).addScaledVector(normal, 0.32 * Math.sin(t * tau * 4))
      for (let j = 0; j < stops.length; j++) {
        const f = stops[j]
        q.copy(pos)
          .addScaledVector(rise, 0.074 * f * p.scale)
          .addScaledVector(normal, 0.012 * (1 - f * f) * p.scale)
        b.at(
          q,
          cols[j],
          normal
            .clone()
            .add(V(0, f * 0.21, 0))
            .normalize(),
        )
        if (j && i) {
          const index = i * stops.length + j
          b.quad(index - stops.length - 1, index - 1, index, index - stops.length)
        }
      }
    }
  }
  const piece = product.finish()[0]
  const model = new Mesh(piece.geometry, ghost ? shop.ghost : shop.materials[piece.finish])
  model.name = 'Hand-wrapped ' + p.kind
  return { model, lights, points }
}

type Band = ReturnType<typeof band> & { key: string; p: Placed }

export class Garlands {
  readonly root = new Group()
  private base: Bulb[] = []
  private rings = new Map<number, Band>()
  private luminous = makeFairyMaterial()
  private star = starAura()
  private lightMesh: Mesh<InstancedBufferGeometry, ShaderMaterial>
  private coreCord: Mesh
  private frameGain = 1
  private frameColor: LightColor = 'warm'
  constructor(
    private shop: OrnamentShop,
    private sites: Mount[],
    micro: Vector3[],
  ) {
    this.root.name = 'Eight-turn champagne lights'
    const line = new Craft()
    const points = Array.from({ length: 421 }, (_, i) => wire((turns * i) / 420))
    line.tube('metal', 0xa06a2a, points, 0.011, 420, 4)
    const piece = line.finish()[0]
    const cord = (this.coreCord = new Mesh(piece.geometry, shop.materials.metal))
    this.root.add(cord)
    const random = seedRandom(1034874)
    for (let t = 0; t < turns;) {
      const p = wire(t)
      this.base.push({
        point: p,
        size: (this.base.length % 6 === 0 ? 0.054 : 0.041) * (1 + random() * 0.11 - 0.024 * t),
        path: t / turns,
        multi: false,
      })
      t += 0.159 / Math.hypot(tau * (radius(wireY(t), t * tau) + 0.1), 1.1)
    }
    micro.forEach((p) => this.base.push({ point: p, size: 0.029 + random() * 0.016, path: random(), multi: false }))
    this.lightMesh = new Mesh(lightGeometry(this.base), this.luminous)
    this.lightMesh.frustumCulled = false
    this.lightMesh.renderOrder = 2
    this.root.add(this.lightMesh, this.star)
  }
  get bounce() {
    return bounced[this.frameColor]
  }
  get gain() {
    return this.frameGain
  }
  preview(p: Placed) {
    return band(this.sites[p.site], p, this.shop, true).model
  }
  sync(items: Placed[], hidden: number | null) {
    let changed = false
    const remain = new Set(this.rings.keys())
    for (const p of items) {
      if (p.id === hidden || (p.kind !== 'ribbon' && p.kind !== 'lights')) continue
      const current = this.rings.get(p.id)
      const key = [p.kind, p.site, p.angle, p.scale].join(':')
      remain.delete(p.id)
      if (current && current.key === key) continue
      if (current) {
        current.model.removeFromParent()
        current.model.geometry.dispose()
      }
      const ring = band(this.sites[p.site], p, this.shop)
      this.rings.set(p.id, { ...ring, key, p })
      this.root.add(ring.model)
      changed = true
    }
    for (const id of remain) {
      const ring = this.rings.get(id)!
      this.rings.delete(id)
      ring.model.removeFromParent()
      ring.model.geometry.dispose()
      changed = true
    }
    if (changed) {
      const bulbs = this.base.concat(...[...this.rings.values()].map((r) => r.lights))
      this.lightMesh.geometry.dispose()
      this.lightMesh.geometry = lightGeometry(bulbs)
    }
  }
  pick(ray: Ray, closest: number): Placed | null {
    let selected: Placed | null = null
    const hit = V()
    for (const { points, p } of this.rings.values()) {
      const width = (p.kind === 'ribbon' ? 0.105 : 0.088) * p.scale
      for (let i = 0; i < points.length; i++) {
        const d = ray.distanceSqToSegment(points[i], points[(i + 1) % points.length], hit)
        if (d > width * width) continue
        const t = hit.distanceTo(ray.origin)
        if (t < closest) {
          closest = t
          selected = p
        }
      }
    }
    return selected
  }
  update(f: Frame, color: LightColor, mode: LightMode, crown?: Placed) {
    const isShow = f.showTime >= 0
    const u = this.luminous.uniforms
    this.frameColor = isShow ? 'warm' : color
    this.frameGain = !isShow && mode === 'off' ? 0 : f.brilliance
    this.coreCord.visible = isShow || mode !== 'off'
    this.lightMesh.visible = this.frameGain > 0 && f.treeLight > 0.001
    u.uTime.value = f.time
    u.uMode.value = isShow ? 1 : modes[mode]
    u.uPalette.value = colors[this.frameColor]
    // The lowest sockets start a metre above the snow. Avoid a dark pause
    // between the chime and the first visible turns of the garland.
    const rising = f.showTime >= 3.08
    u.uFront.value = rising ? 1.12 + 8.88 * f.treeLight : f.treeLight * 10
    const fade = rising ? Math.min(1, (f.showTime - 3.08) * 3.35) : 1
    u.uEnergy.value = this.frameGain * 0.77 * fade
    const glow = 0.924 * f.starLight * f.brilliance * (1 + 0.049 * Math.sin(f.time * 2.38))
    this.shop.updateCrown(crown ? glow : 0)
    this.star.visible = !!crown && glow > 0.001
    if (crown) {
      this.star.material.uniforms.energy.value = glow * 0.86
      this.star.material.uniforms.tint.value.setHex(crown.kind === 'iceStar' ? 0x8bdfff : 0xffae36)
      this.star.scale.setScalar(crown.scale)
    }
  }
}
