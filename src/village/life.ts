import {
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  Matrix4,
  Points,
  ShaderMaterial,
  Vector2,
  type Vector3,
} from 'three'
import { clockwork } from '../core/clockwork'
import { clearSightline } from './sightline'
import type { Frame } from '../core/scene'

/** Local hearth smoke, wisps above cocoa and occasional cascades from eaves.
 * Their world-space trajectories are evaluated on the GPU from emission times. */
export class VillageLife {
  readonly touched = { snowman: -20, deer: -20, clock: -20 }
  readonly positions: number[] = []
  readonly seeds: number[] = []
  private dials: { frame: Matrix4; r: number }[] = []
  readonly clock = { value: 0 }
  readonly size = { value: 768 }
  readonly animate: Array<(f: Frame) => void> = []
  private seed = 51883
  private hash() {
    this.seed = (this.seed * 16807) % 2147483647
    return this.seed / 2147483647
  }
  dial(frame: Matrix4, r: number) {
    this.dials.push({ frame, r })
  }
  private clockwork(root: Group) {
    const { needles, tick } = clockwork(this.dials)
    const geo = needles.geometry
    geo.setAttribute(
      'site',
      new Float32BufferAttribute(
        Array.from({ length: geo.getAttribute('position').count }, () => [-945, -435, 246]).flat(),
        3,
      ),
    )
    clearSightline(needles.material)
    needles.name = 'Clockwork • four synchronized dials'
    this.animate.push((f) => tick(f.time))
    root.add(needles)
  }
  plume(at: Vector3, kind: 'chimney' | 'cocoa' | 'drift') {
    const n = kind === 'chimney' ? 25 : kind === 'cocoa' ? 12 : 14
    const phase = this.hash()
    for (let i = 0; i < n; i++) {
      this.positions.push(at.x, at.y, at.z)
      this.seeds.push(kind === 'chimney' ? 0 : kind === 'cocoa' ? 1 : 2, i / n, this.hash(), phase)
    }
  }
  attach(root: Group) {
    this.clockwork(root)
    const geo = new BufferGeometry()
    geo.setAttribute('position', new Float32BufferAttribute(this.positions, 3))
    geo.setAttribute('seed', new Float32BufferAttribute(this.seeds, 4))
    const mat = new ShaderMaterial({
      uniforms: { tick: this.clock, pixels: this.size },
      transparent: true,
      depthWrite: false,
      vertexShader: `
        attribute vec4 seed;
        uniform float tick;
        uniform float pixels;
        varying vec4 vapor;
        void main() {
          float beverage=step(.5,seed.x);
          float t=fract(tick*mix(.189,.54,beverage)+seed.y+seed.w);
          float phi=6.283*(seed.z+.48*t);
          float sway=sin(phi+.6*tick);
          vec3 p=position;
          p.x+=mix(.09,.016,beverage)*sway
            +mix(1.01,.14,beverage)*t*t*(.84+.27*sin(tick*.73+seed.w));
          p.y+=mix(2.8,.49,beverage)*t;
          p.z+=mix(.17,.039,beverage)*cos(phi)*t;
          float width=mix(.33+1.0*t,.076+.16*t,beverage)*(.8+.38*seed.z);
          float opacity=pow(1.-t,1.59)*smoothstep(0.,.105,t)*mix(.147,.23,beverage);
          if (seed.x>1.5) {
            float start=fract(tick*.063+seed.w);
            float s=(start-.009*seed.y)*11.;
            p=position;
            p.y-=5.3*s*s;
            p.x+=(seed.z-.5)*.41+.27*s;
            p.z+=.18*s;
            width=.024+.064*seed.y;
            opacity=step(.0,s)*step(0.,p.y)*(1.-smoothstep(.72,1.,s))*.62;
          }
          vapor=vec4(opacity,phi,seed.z,seed.x);
          vec4 eye=modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*eye;
          gl_PointSize=clamp(.5*pixels*projectionMatrix[1][1]*width/max(1.,-eye.z),1.,235.);
        }`,
      fragmentShader: `
        varying vec4 vapor;
        void main() {
          vec2 p=2.*gl_PointCoord-1.;
          float x=cos(vapor.y)*p.x-sin(vapor.y)*p.y;
          float y=cos(vapor.y)*p.y+sin(vapor.y)*p.x;
          float d=length(p)+.061*sin(9.*x+sin(6.*y))+.053*cos(9.*y+sin(8.*x));
          float a=(1.-smoothstep(.13,.97,d))*vapor.x;
          if (a<.002) discard;
          vec3 color=mix(vec3(.326,.395,.516),vec3(.91,.931,1.),step(1.5,vapor.w));
          gl_FragColor=vec4(color,a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
    const particles = new Points(geo, mat),
      viewport = new Vector2()
    particles.name = 'Chimneys • steam • falling eave snow'
    particles.renderOrder = 3
    particles.frustumCulled = false
    particles.onBeforeRender = (renderer) => {
      this.size.value = renderer.getRenderTarget()?.height ?? renderer.getDrawingBufferSize(viewport).height
    }
    root.add(particles)
  }
  update(f: Frame) {
    this.clock.value = f.time
    for (const play of this.animate) play(f)
  }
}
