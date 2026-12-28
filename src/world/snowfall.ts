import { BufferAttribute, BufferGeometry, NormalBlending, Points, ShaderMaterial, Vector3 } from 'three'
import { sequence } from '../core/math'
import type { Frame } from '../core/scene'

/** One immutable field of crystals. Wind, tumble, lighting and defocus run in the GPU. */
export class Snowfall {
  private readonly geo = new BufferGeometry()
  private readonly settings = {
    t: { value: 0 },
    drift: { value: 0 },
    capacity: { value: 46500 },
    pixelHeight: { value: 900 },
    density: { value: 0.345 },
    gust: { value: 0.72 },
    warm: { value: 1 },
    tree: { value: 1 },
    engine: { value: new Vector3() },
    size: { value: 1 },
  }
  readonly root: Points
  amount: 0 | 1 | 2 | 3 = 2
  wind = 0.58
  constructor() {
    const n = 46500
    const rnd = sequence(61272)
    const p = new Float32Array(3 * n),
      seed = new Float32Array(4 * n)
    for (let i = 0; i < n; i++) {
      p.set([rnd() * 82 - 41, rnd() * 28, rnd() * 82 - 41], i * 3)
      seed.set([rnd(), rnd(), rnd(), rnd()], i * 4)
    }
    this.geo.setAttribute('position', new BufferAttribute(p, 3))
    this.geo.setAttribute('seed', new BufferAttribute(seed, 4))
    const flakes = new ShaderMaterial({
      transparent: true,
      blending: NormalBlending,
      depthWrite: false,
      uniforms: this.settings,
      vertexShader: /* glsl */ `
        attribute vec4 seed;
        uniform float t, drift, capacity, pixelHeight, density, gust, warm, tree, size;
        uniform vec3 engine;
        varying vec3 hue;
        varying float fade,angle,blur;
        float lit(vec3 p,vec3 q,float r){return exp(-dot(p-q,p-q)/r);}
        void main(){
          float phase=seed.w*16.;
          float fall=.305+.44*seed.z+.186*seed.x;
          vec3 p=position;
          p.y=mod(position.y-t*fall,28.);
          float a=.73*t+phase+p.y*.133;
          float breeze=.35*sin(.35*t+p.z*.23)+.64*cos(.127*t+p.y*.4);
          p.x=mod(p.x+drift+41.+breeze*gust,82.)-41.+sin(a)*.33;
          p.z+=.48*cos(a*.51)+.23*sin(phase+t*.83);
          vec4 mv=modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*mv;
          float d=-mv.z;
          float swelling=pow(seed.x,2.26);
          float width=(.013+swelling*.047)*(.91+.095*sin(a*1.57))*size;
          float point=width*pixelHeight*projectionMatrix[1][1]*.5/max(.05,d);
          blur=1.-smoothstep(2.,12.,d);
          gl_PointSize=clamp(point+blur*14.,1.24,52.)+1.;
          float opacity=(.31+.62*seed.y)*(.84+.16*sin(a*2.4));
          float warmth=tree*exp(-pow(max(0.,length(p.xz)-2.),2.)*.34)*(1.-smoothstep(8.,11.,p.y));
          float nearby=lit(p,engine+vec3(0.,1.,0.),6.)+lit(p,vec3(-3.50,2.26,4.32),4.)
                 +lit(p,vec3(3.53,2.26,3.56),4.)+.7*lit(p,vec3(-8.,2.,1.),15.)
                 +.7*lit(p,vec3(10.,3.,-4.),17.);
          hue=mix(vec3(.8,1.,1.52),vec3(3.5,1.97,.69),clamp(warm*nearby+warmth,0.,1.));
          angle=phase+t*(seed.z-.46)*2.85;
          float order=float(gl_VertexID)/capacity;
          fade=opacity*min(1.,point*.86)*(1.-blur*.59)*(.14+.86*(1.-smoothstep(18.,61.,d)))
               *smoothstep(.38,2.4,d)*smoothstep(0.,.33,p.y)
               *(1.-smoothstep(27.6,28.,p.y))*smoothstep(order,order+.031,density);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 hue;
        varying float fade, angle, blur;
        void main(){
          vec2 v=gl_PointCoord*2.-1.;
          float r=length(v);
          if(r>.99)discard;
          float a=atan(v.y,v.x)+angle;
          float branches=pow(.5+.5*cos(a*6.),3.);
          float extent=.61+.23*branches;
          float core=1.-smoothstep(extent*.37,extent+.2,r);
          float airy=exp(-r*r*3.)*(1.-smoothstep(.84,1.,r));
          float f=mix(core,airy,blur);
          gl_FragColor=vec4(hue,f*fade);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    })
    this.root = new Points(this.geo, flakes)
    this.root.name = 'Drifting snow · GPU'
    this.root.frustumCulled = false
    this.root.renderOrder = 12
  }
  update(f: Frame, pixelHeight: number, engine: Vector3) {
    const u = this.settings
    const cinematic = f.showTime > 2
    const density = cinematic ? 0.39 : [0, 0.15, 0.36, 1][this.amount]
    const lerp = f.time === 0 ? 1 : 1 - Math.exp(-f.dt * 4)
    u.density.value += (density - u.density.value) * lerp
    u.gust.value += (this.wind * 1.58 - u.gust.value) * lerp
    const advance = f.dt * (cinematic ? 0.56 : 1)
    u.t.value += advance
    // Integrate the wind, so changing the slider never shifts an entire snowfall at once.
    u.drift.value = (u.drift.value + advance * 0.238 * u.gust.value) % 82
    u.warm.value = f.brilliance * f.townLight
    u.tree.value = f.brilliance * f.treeLight
    u.engine.value.copy(engine)
    u.pixelHeight.value = pixelHeight
    u.size.value = (f.quality === 0 ? 1.12 : 1) * (0.98 + 0.365 * u.density.value)
    u.capacity.value = this.geo.attributes.position.count * (f.quality === 0 ? 0.58 : 1)
    this.geo.setDrawRange(0, Math.round(u.capacity.value * u.density.value))
    this.root.visible = u.density.value > 0.002
  }
}
