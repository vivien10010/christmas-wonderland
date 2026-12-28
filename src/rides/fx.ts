import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  DynamicDrawUsage,
  Float32BufferAttribute,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  Mesh,
  Object3D,
  Points,
  ShaderMaterial,
  Vector3,
  Vector4,
} from 'three'
import { random, smooth, v } from './atelier'
import type { Frame } from '../core/scene'

export type WheelMode = 'chase' | 'steady' | 'sparkle' | 'off'
const modeIndex: Record<WheelMode, number> = { chase: 0, steady: 1, sparkle: 2, off: 3 }
const viewport = new Vector4()

/** Camera-facing filaments, with a small internal halo before the scene's HDR bloom pass. */
export class Marquee {
  private vertices: number[] = []
  private attrs: number[] = []
  private colors: number[] = []
  private rand = random(638722)
  private uniforms = {
    uViewHeight: { value: 900 },
    uProgress: { value: 1 },
    uGain: { value: 1 },
    uMode: { value: 0 },
    uTime: { value: 0 },
  }
  bulb(point: Vector3, r: number, phase = 0, start = 0, energy = 1, color = 0xffc06a) {
    const c = new Color(color).multiplyScalar(4.35 * energy)
    this.vertices.push(point.x, point.y, point.z)
    this.colors.push(c.r, c.g, c.b)
    this.attrs.push(r, phase, start, this.rand())
  }
  attach(parent: Object3D, name: string) {
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new Float32BufferAttribute(this.vertices, 3))
    geometry.setAttribute('aFilament', new Float32BufferAttribute(this.colors, 3))
    geometry.setAttribute('aBulb', new Float32BufferAttribute(this.attrs, 4))
    const material = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: this.uniforms,
      vertexShader: `
        uniform float uViewHeight, uProgress, uGain, uMode, uTime;
        attribute vec3 aFilament;
        attribute vec4 aBulb;
        varying vec3 vFlame;
        void main(){
          vec4 eye = modelViewMatrix * vec4(position,1.);
          gl_Position = projectionMatrix * eye;
          float z = max(.05,-eye.z);
          float phase = 6.28318*aBulb.y;
          float chase = pow( max(0.,.5+.5*cos(phase*4.-uTime*2.15)), 2.6 );
          float twinkle = pow(max(0.,.5+.5*sin(aBulb.w*374.+uTime*(2.+aBulb.w*1.8))), 4.);
          float power = uMode<.5? .60+chase*.69 : uMode<1.5 ? .94 : .42+1.11*twinkle;
          power *= smoothstep(aBulb.z,aBulb.z+.10,uProgress);
          vFlame = aFilament * power * uGain * exp(-z*z*.000078);
          float diameter = uViewHeight * projectionMatrix[1][1]*aBulb.x/z;
          gl_PointSize = clamp(diameter*4.75,4.7,185.);
          vFlame *= min(1.,diameter*1.3);
          if(eye.z>-.06 || uMode>2.5 || power<=0.) gl_Position=vec4(3.,3.,3.,1.);
        }`,
      fragmentShader: `
        varying vec3 vFlame;
        void main(){
          vec2 q = gl_PointCoord*2.-1.;
          float d2=dot(q,q);
          float bulb=1.-smoothstep(.017,.076,d2);
          float glow=.195*exp(-d2*5.3)+.20*exp(-d2*19.);
          gl_FragColor=vec4(vFlame,bulb+glow);
        }`,
    })
    const points = new Points(geometry, material)
    points.name = name
    points.onBeforeRender = (renderer) => {
      this.uniforms.uViewHeight.value = renderer.getCurrentViewport(viewport).w
    }
    parent.add(points)
    this.attrs = []
    this.vertices = []
    this.colors = []
    return points
  }
  update(f: Frame, mode: WheelMode = 'steady', progress = f.townLight, gain = f.brilliance) {
    this.uniforms.uProgress.value = progress
    this.uniforms.uMode.value = modeIndex[mode]
    this.uniforms.uTime.value = f.time
    this.uniforms.uGain.value = gain
  }
}

const MAX_CLOUDS = 64
type Puff = {
  age: number
  duration: number
  point: Vector3
  velocity: Vector3
  size: number
  alpha: number
  swirl: number
  heightLimit: number
}
const data = () => new InstancedBufferAttribute(new Float32Array(MAX_CLOUDS * 4), 4).setUsage(DynamicDrawUsage)

/** Puffs are released in world space so that a moving engine leaves steam behind. */
export class Steam {
  private daylight = { value: 1 }
  private cloud: InstancedBufferGeometry
  private poses = data()
  private shapes = data()
  private puffs: Puff[] = []
  private rng = random(237)
  private delay = 0
  private jet = 0
  private jetDelay = 0
  private next = 0

  constructor(parent: Object3D) {
    this.cloud = new InstancedBufferGeometry()
    this.cloud.setAttribute('position', new Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3))
    this.cloud.setAttribute('aPose', this.poses)
    this.cloud.setAttribute('aShape', this.shapes)
    this.cloud.setIndex([0, 1, 2, 0, 2, 3])
    this.cloud.instanceCount = 0
    const shader = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { daylight: this.daylight },
      vertexShader: `
        attribute vec4 aPose;
        attribute vec4 aShape;
        varying vec2 vUv, vSmoke;
        varying float vAlpha;
        void main(){
          vUv=position.xy;
          vSmoke=aShape.zw;
          vec4 pos=modelViewMatrix*vec4(aPose.xyz,1.);
          float a=aShape.y;
          mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
          pos.xy+=turn*position.xy*aPose.w;
          gl_Position=projectionMatrix*pos;
          vAlpha=aShape.x*smoothstep(.55,2.8,-pos.z);
        }`,
      fragmentShader: `
        uniform float daylight;
        varying vec2 vUv, vSmoke;
        varying float vAlpha;
        float hash(vec2 q){
          vec3 p=fract(vec3(q.xyx)*vec3(.1731,.1597,.1413));
          p+=dot(p,p.yzx+19.19);
          return fract((p.x+p.y)*p.z);
        }
        float noise(vec2 p){
          vec2 uv=fract(p);
          uv=uv*uv*(3.-2.*uv);
          vec2 i=floor(p);
          return mix(mix(hash(i),hash(i+vec2(1,0)),uv.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),uv.x),uv.y);
        }
        void main(){
          float dist=dot(vUv,vUv);
          if (dist>=1.) discard;
          vec2 p=3.8*vUv+vSmoke.x;
          float air=noise(p)*.60+noise(p*2.41+vSmoke.y)*.29+noise(p*5.9)*.11;
          float density=1.-smoothstep(.055,.78,dist+.58*(.44-air));
          vec3 tint=mix(vec3(.48,.57,.68),vec3(1.12,1.04,.99),clamp(air+.18*vUv.y,0.,1.));
          gl_FragColor=vec4(tint*mix(vec3(.29,.4,.63),vec3(1.),daylight),vAlpha*density*(.55+.70*air));
        }`,
    })
    const mesh = new Mesh(this.cloud, shader)
    mesh.name = 'Chimney • steam and whistle jets'
    mesh.frustumCulled = false
    mesh.renderOrder = 2
    parent.add(mesh)
  }
  whistle() {
    this.jet = 1.18
  }
  clear() {
    this.puffs.length = 0
    this.jet = 0
    this.delay = 0
    this.next = 0
  }
  private emit(point: Vector3, jet: boolean, limit: number) {
    const rand = this.rng
    const puff: Puff = {
      age: 0,
      duration: jet ? 0.77 + rand() * 0.24 : 1.48 + rand() * 0.82,
      point: point.clone().add(v((rand() - 0.5) * 0.055, 0, (rand() - 0.5) * 0.055)),
      velocity: v(-0.24 + rand() * 0.32, jet ? 1.9 + rand() * 0.7 : 0.85 + rand() * 0.36, (rand() - 0.5) * 0.28),
      size: jet ? 0.23 + rand() * 0.06 : 0.62 + rand() * 0.22,
      alpha: jet ? 0.57 : 0.35 + rand() * 0.15,
      swirl: rand() * 19,
      heightLimit: limit,
    }
    this.puffs[this.next] = puff
    this.next = (this.next + 1) % MAX_CLOUDS
  }
  update(f: Frame, stack: Vector3, vent: Vector3, speed: number, tunnel: number) {
    this.daylight.value = Math.min(1.15, f.townLight * (0.56 + 0.44 * f.brilliance))
    this.delay -= f.dt
    this.jetDelay -= f.dt
    const limit = tunnel > 0.001 ? stack.y + 0.03 + 0.42 * (1 - tunnel) : 100
    if (this.delay <= 0) {
      this.emit(stack, false, limit)
      this.delay = Math.max(0.052, 0.155 - 0.048 * speed) + (this.rng() - 0.5) * 0.012
    }
    if (this.jet > 0) {
      if (this.jetDelay <= 0 && (this.jet > 0.54 || this.jet < 0.38)) {
        this.emit(vent, true, limit)
        this.jetDelay = 0.025
      }
      this.jet -= f.dt
    }
    let i = 0
    for (const puff of this.puffs) {
      if (puff.age >= puff.duration) continue
      puff.age += f.dt
      const t = Math.min(1, puff.age / puff.duration)
      const pos = puff.point
      pos.addScaledVector(puff.velocity, f.dt)
      pos.x -= f.dt * t * 0.24
      pos.z += Math.cos(t * 5 + puff.swirl) * t * f.dt * 0.19
      const radius = 0.103 + puff.size * t ** 0.75
      const opacity =
        puff.alpha * (1 - t) ** 1.55 * smooth(0, 0.05, puff.age) * smooth(0, 0.28, puff.heightLimit - pos.y)
      if (!(opacity > 0.002)) continue
      this.poses.setXYZW(i, pos.x, pos.y, pos.z, radius)
      this.shapes.setXYZW(i, opacity, puff.swirl + t * Math.sin(puff.swirl) * 1.45, puff.swirl * 6, t * 1.22)
      i++
    }
    this.poses.needsUpdate = true
    this.shapes.needsUpdate = true
    this.cloud.instanceCount = i
  }
}
