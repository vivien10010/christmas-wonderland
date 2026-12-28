import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  DynamicDrawUsage,
  Group,
  Points,
  ShaderMaterial,
  Vector3,
} from 'three'
import { mix, sat, sequence, TAU } from '../core/math'
import type { Frame } from '../core/scene'

const gold = [4.4, 1.84, 0.37],
  scarlet = [5.4, 0.187, 0.113],
  ivory = [4.15, 3.03, 1.5]
export const bursts = [
  { at: 17.28, x: -11.8, y: 14.7, z: -14, r: 4.7, color: gold },
  { at: 17.91, x: 13.8, y: 15.2, z: -17, r: 5.9, color: scarlet },
  { at: 18.56, x: -6.7, y: 16.25, z: -19, r: 3.2, color: scarlet },
  { at: 19.12, x: 8.3, y: 13.65, z: -16, r: 3.25, color: ivory },
  { at: 19.94, x: -16.1, y: 11.2, z: -16.4, r: 3.15, color: gold },
  { at: 20.48, x: 16.3, y: 14.5, z: -12, r: 3.4, color: gold },
  { at: 21.51, x: -12.6, y: 15.4, z: -15.8, r: 5.26, color: scarlet },
  { at: 21.73, x: 11.88, y: 15.65, z: -16.8, r: 5.52, color: gold },
  { at: 22.41, x: -17.84, y: 14.94, z: -17.7, r: 3.5, color: ivory },
  { at: 23.08, x: 17.58, y: 13.61, z: -16, r: 4.26, color: scarlet },
  { at: 23.69, x: -10.3, y: 14.74, z: -15.2, r: 4.91, color: gold },
  { at: 23.89, x: 10.4, y: 13.43, z: -14.6, r: 4.21, color: ivory },
]
const sprite = /* glsl */ `
 varying vec3 glow;
 varying float shape;
 void main(){
    vec2 v=abs(gl_PointCoord*2.-1.);
    float k=dot(v,v);
    float halo=exp(-k*5.);
    float core=exp(-k*28.);
    float star=exp(-min(v.x,v.y)*21.-max(v.x,v.y)*3.4);
    gl_FragColor=vec4(glow*(core+halo*.114+star*shape),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
 }
`
interface SkyUniforms {
  [key: string]: { value: number }
}
function shader(name: string, g: BufferGeometry, uniforms: SkyUniforms, vertexShader: string) {
  const points = new Points(
    g,
    new ShaderMaterial({
      vertexShader,
      uniforms,
      fragmentShader: sprite,
      blending: AdditiveBlending,
      depthWrite: false,
      transparent: true,
    }),
  )
  points.frustumCulled = false
  points.renderOrder = 13
  points.name = name
  return points
}
function newGeo(positions: number[], attributes: { [key: string]: [number[], number] }) {
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(Float32Array.from(positions), 3))
  for (const [k, [a, n]] of Object.entries(attributes))
    g.setAttribute(k, new BufferAttribute(Float32Array.from(a), n))
  return g
}
function fireworks(uniforms: SkyUniforms) {
  const rand = sequence(43496)
  const p = [],
    direction = [],
    light = [],
    life = []
  for (const w of bursts) {
    // Every comet has a direction on a sphere. Each slightly older point draws a tapered trail.
    const count = Math.round(94 + 17 * w.r)
    for (let i = 0; i < count; i++) {
      const a = i * 2.39996 + rand() * 0.26
      const h = ((i + 0.5) * 2) / count - 1,
        j = Math.sqrt(1 - h * h)
      const size = (0.58 + 0.55 * rand()) * (rand() < 0.2 ? 0.61 : 1)
      const dur = 1.37 + rand() * 1.47
      const l = i % 8 === 0 ? ivory : w.color
      const seed = rand()
      for (let k = 0; k < 23; k++) {
        const lag = k === 0 ? 0 : (k + rand() * 0.9) * 0.022
        p.push(w.x, w.y, w.z)
        direction.push(w.r * Math.cos(a) * j * size, w.r * h * size, w.r * Math.sin(a) * j * size)
        light.push(...l)
        life.push(w.at, lag, dur, seed)
      }
    }
    // The lift charge and its ascending tail.
    for (let k = 0; k < 45; k++) {
      p.push(w.x, w.y, w.z)
      direction.push(0, 0, 0)
      light.push(...gold)
      life.push(w.at, k * 0.009, -1, rand())
    }
  }
  const geometry = newGeo(p, { emission: [light, 3], velocity: [direction, 3], timing: [life, 4] })
  return shader(
    'Fireworks · brocade crowns',
    geometry,
    uniforms,
    /* glsl */ `
    attribute vec3 emission,velocity;
    attribute vec4 timing;
    uniform float t,dpi,narrow;
    varying vec3 glow;
    varying float shape;
    void main(){
      float age=t-timing.x, lag=timing.y;
      float a=age-lag;
      float end=timing.z;
      float gain=1.;
      vec3 pos=position;
      pos.x*=narrow;
      if(end<0.) {
        if(a<-.92||a>0.){gl_Position=vec4(3.,3.,3.,1.);return;}
        pos.y=position.y+(position.y-4.)*a;
        pos.x+=a*sign(pos.x)*.96;
        gain=(1.-lag*2.)*(1.-lag*2.)*smoothstep(-.91,-.15,a);
      } else {
        if(a<0.||a>end||age>3.){gl_Position=vec4(3.,3.,3.,1.);return;}
        float radius=1.-exp(-a*2.36);
        pos+=velocity*radius;
        pos.y-=1.15*a*a;
        pos.x+=.171*a*a;
        float f=timing.w;
        float flicker=.82+.18*cos(f*772.+91.*a);
        gain=(1.-smoothstep(end*.36,end,age))*exp(-4.*lag)*flicker;
        if(lag>0.)gain*=.67;
      }
      if(gain<=0.){gl_Position=vec4(3.,3.,3.,1.);return;}
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
      glow=mix(emission,vec3(3.8,1.5,.21),min(1.,lag*1.35))*gain;
      float fire=exp(-max(0.,age)*15.);
      if(end>0.)glow+=vec3(2.,1.37,.5)*fire*gain;
      shape=lag==0.?.69:.0;
      gl_PointSize=clamp((lag==0.?10.4:5.25)*dpi*(.53+.61*gain),1.15,24.);
    }`,
  )
}

function spiral(uniforms: SkyUniforms) {
  const r = sequence(96125),
    p = [],
    timing = []
  for (let i = 0; i < 2420; i++) {
    const classic = i < 2130
    p.push(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1)
    timing.push(r(), r(), r(), classic ? 0 : 1)
  }
  const geometry = newGeo(p, { seed: [timing, 4] })
  return shader(
    'Ascending golden dust',
    geometry,
    uniforms,
    /* glsl */ `
    attribute vec4 seed;
    uniform float t,dpi;
    varying vec3 glow;
    varying float shape;
    void main(){
      float age=t-(7.06+seed.x*4.78);
      float q=age/(2.82+seed.z*.91);
      float sun=t-7.41-seed.x*.33;
      vec3 p;
      float strength;
      if(seed.w<.5){
        float a=q*16.2+seed.x*14.+(seed.y<.5?0.:3.14159);
        float radius=(1.-q)*3.03+.82;
        p=vec3(cos(a)*radius,.65+q*9.53,sin(a)*radius)+position*(.12+.67*seed.z*seed.z);
        strength=smoothstep(.0,.08,q)*(1.-smoothstep(.6,.99,q));
      } else {
        p=vec3(0.,9.92,0.)+normalize(position)*sun*(1.73+seed.z*1.67);
        p.y-=sun*sun*.86;
        strength=smoothstep(0.,.05,sun)*(1.-smoothstep(.32,2.1,sun));
      }
      if(strength<.001){gl_Position=vec4(3.,3.,3.,1.);return;}
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      float pulse=.5+.5*cos(t*10.+seed.z*80.);
      glow=vec3(4.6,2.23,.45)*strength*(.36+.78*pulse);
      shape=seed.y>.78?1.:.17;
      gl_PointSize=(4.4+seed.y*seed.y*11.)*dpi*(.77+.35*pulse);
    }`,
  )
}

export class StarDust {
  readonly root = new Group()
  private uniforms = { t: { value: 0 }, clock: { value: 0 }, dpi: { value: 1 }, narrow: { value: 1 } }
  private shells = fireworks(this.uniforms)
  private flight = spiral(this.uniforms)
  private notes
  private born = new Float32Array(48 * 6).fill(-50)
  private places = new Float32Array(48 * 6 * 3)
  private cursor = 0
  private last = -20
  constructor() {
    const seed = [],
      r = sequence(462)
    for (let i = 0; i < this.born.length; i++) {
      const a = r() * TAU
      seed.push(Math.cos(a) * r(), Math.sin(a) * r() + 0.29, r() - 0.5, r())
    }
    const g = newGeo([], { seed: [seed, 4] })
    g.setAttribute('position', new BufferAttribute(this.places, 3).setUsage(DynamicDrawUsage))
    g.setAttribute('birth', new BufferAttribute(this.born, 1).setUsage(DynamicDrawUsage))
    this.notes = shader(
      'Ornament sparks',
      g,
      this.uniforms,
      `
      uniform float clock,dpi;
      attribute float birth;
      attribute vec4 seed;
      varying vec3 glow;
      varying float shape;
      void main(){
        float t=clock-birth;
        if(t<0.||t>1.1){gl_Position=vec4(3.,3.,3.,1.);return;}
        float amp=1.-smoothstep(.1,.65+seed.w*.4,t);
        vec3 p=position+seed.xyz*(.03+.77*(1.-exp(-4.8*t)));
        p.y-=.74*t*t;
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        shape=1.7;
        glow=vec3(4.2,2.05,.32)*amp;
        gl_PointSize=clamp((9.+15.*seed.w)*dpi*amp*15./max(1.,-eye.z),.1,48.);
      }`,
    )
    this.root.add(this.notes, this.flight, this.shells)
  }
  place(point: Vector3, time: number) {
    for (let i = 0; i < 48; i++) {
      this.born[this.cursor] = time + 0.19 * (i / 48) ** 2
      point.toArray(this.places, 3 * this.cursor)
      this.cursor = (this.cursor + 1) % this.born.length
    }
    this.notes.geometry.attributes.birth.needsUpdate = true
    this.notes.geometry.attributes.position.needsUpdate = true
    this.last = time
  }
  update(f: Frame, height: number, aspect: number) {
    this.uniforms.clock.value = f.time
    this.uniforms.t.value = f.showTime
    this.uniforms.dpi.value = height / 878
    this.uniforms.narrow.value = mix(0.62, 1, sat((aspect - 0.35) / 0.8))
    this.notes.visible = this.last + 1.34 > f.time
    this.flight.visible = f.showTime > 7 && f.showTime < 16.2
    this.shells.visible = f.showTime > 16.1 && f.showTime < 26.95
  }
}
