import {
  AdditiveBlending,
  BackSide,
  BufferAttribute,
  BufferGeometry,
  DataTexture,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  Points,
  RedFormat,
  RepeatWrapping,
  ShaderMaterial,
  SphereGeometry,
} from 'three'
import { sequence, TAU } from '../core/math'
import type { Frame } from '../core/scene'

function skyNoise() {
  const random = sequence(1517)
  const tex = new DataTexture(
    Uint8Array.from({ length: 65536 }, () => Math.floor(random() * 256)),
    256,
    256,
    RedFormat,
  )
  tex.wrapS = tex.wrapT = RepeatWrapping
  tex.magFilter = LinearFilter
  tex.minFilter = LinearMipmapLinearFilter
  tex.generateMipmaps = tex.needsUpdate = true
  return tex
}
const skyShader = /* glsl */ `
  varying vec3 dir;
  uniform sampler2D noiseMap;
  uniform float t, brightness, aurora, mist;
  float noise(vec2 p){return texture2D(noiseMap,(p+.5)/256.).r;}
  float clouds(vec2 uv) {
    mat2 m=mat2(1.62,1.16,-1.16,1.62);
    float n=.52*noise(uv);uv=m*uv;
    n+=.25*noise(uv);uv=m*uv;
    n+=.13*noise(uv);uv=m*uv;
    n+=.065*noise(uv);uv=m*uv;
    n+=.035*noise(uv);
    return n;
  }
  void main(){
    vec3 rd=normalize(dir);
    float h=max(rd.y,0.);
    float az=atan(rd.x,-rd.z);
    vec3 horizon=vec3(.042,.100,.232);
    vec3 base=mix(vec3(.0014,.004,.024),horizon,exp(-15.*h));
    vec3 lunar=normalize(vec3(-.305,.142,-1.));
    float d=length(rd-lunar);
    float moon=exp(-6.5*d);
    base+=vec3(.045,.082,.133)*moon*(1.-mist*.77);
    // Soft folds and pale vertical rays in the polar light.
    float x=az+sin(t*.066)*.026;
    float wave=.097+.026*sin(x*8.+t*.14)+.033*sin(15.*x+.55*sin(t*.11))+.009*sin(36.*x-t*.17);
    float v=h-wave;
    float curtain=exp(-abs(v)*15.)*smoothstep(-.012,.027,v);
    float fold=.36+noise(vec2(59.*x+v*7.,6.+t*.075))*.37 + .28*noise(vec2(x*193.+v*29.,20.+t*.13));
    float s=sin(x*5.4-.35);
    vec3 hue=mix(vec3(.009,.095,.087),vec3(.035,.029,.080),smoothstep(.02,.137,v));
    base+=hue*curtain*fold*aurora*(.5+.45*s)*smoothstep(.08,.42,d);
    vec2 xy=vec2(dot(rd,normalize(cross(lunar,vec3(0,1,0)))),rd.y-lunar.y);
    float size=.0148;
    float u=d/size;
    if(u<1.05){
      float surface=clouds(xy*330.+318.);
      float albedo=1.-.35*smoothstep(.33,.65,surface)-.25*pow(min(1.,u),5.);
      vec3 body=vec3(1.14,1.29,1.46)*albedo;
      base=mix(base,body,(1.-smoothstep(.96,1.04,u))*(1.-mist*.92));
    }
    base+=(vec3(.37,.54,.66)*exp(-1.3*u)+vec3(.33,.4,.48)*exp(-3.2*abs(1.-u)))*(1.-mist*.94);
    vec2 drift=vec2(t*.041,t*.015);
    vec2 uv=rd.xz/(.123+h)*2.45;
    float cloud=clouds(uv+drift+clouds(uv*.54-drift*.2)*1.2);
    float w=smoothstep(.487,.78,cloud)*exp(-4.*h);
    base=mix(base,vec3(.064,.117,.21)+moon*.19,w*.38);
    // Occasional, tapered meteor across the open sky.
    float cycle=floor((t+5.)/18.);
    float phase=mod(t+5.,18.);
    vec2 vp=vec2(az,h)-vec2(.48-.61*mod(cycle,2.),.225);
    vec2 along=vec2(dot(vp,vec2(-.8944,-.4472)),dot(vp,vec2(.4472,-.8944)));
    float tail=phase*.32-along.x;
    float trail=exp(-abs(along.y)*1130.-abs(tail)*21.)*smoothstep(-.003,.001,tail)*(1.-smoothstep(.45,.99,phase));
    base+=vec3(.84,1.,1.2)*trail;
    gl_FragColor=vec4(base*brightness,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

export class Firmament {
  readonly root = new Group()
  private clock = { value: 0 }
  private level = { value: 1 }
  private scale = { value: 1 }
  aurora = { value: 1 }
  private mist = { value: 0 }
  constructor() {
    const sphere = new Mesh(
      new SphereGeometry(1, 48, 28),
      new ShaderMaterial({
        uniforms: {
          t: this.clock,
          noiseMap: { value: skyNoise() },
          brightness: this.level,
          aurora: this.aurora,
          mist: this.mist,
        },
        vertexShader: `
        varying vec3 dir;
        void main(){dir=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
          gl_Position=p.xyww;}
      `,
        fragmentShader: skyShader,
        side: BackSide,
        depthWrite: false,
      }),
    )
    sphere.frustumCulled = false
    sphere.renderOrder = 40
    const r = sequence(337),
      n = 6500
    const p = new Float32Array(n * 3),
      s = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const az = TAU * r(),
        h = Math.pow(r(), 1.55),
        radius = Math.sqrt(1 - h * h)
      p.set([Math.sin(az) * radius, h, -Math.cos(az) * radius], 3 * i)
      s.set([0.37 + Math.pow(r(), 5) * 1.34, r() * 10, r()], 3 * i)
    }
    const sky = new BufferGeometry()
    sky.setAttribute('position', new BufferAttribute(p, 3))
    sky.setAttribute('seed', new BufferAttribute(s, 3))
    const stars = new Points(
      sky,
      new ShaderMaterial({
        depthWrite: false,
        transparent: true,
        blending: AdditiveBlending,
        uniforms: { t: this.clock, brightness: this.level, pixel: this.scale },
        vertexShader: `
        attribute vec3 seed;
        uniform float t,pixel,brightness;
        varying vec3 tint;
        varying float shine;
        void main(){
          vec3 mv=mat3(viewMatrix)*position;
          vec4 p=projectionMatrix*vec4(mv,1.);
          gl_Position=p.xyww;
          shine=seed.x;
          float pulse=.7+.3*sin(t*(1.+seed.z*1.3)+seed.y);
          tint=mix(vec3(.56,.73,1.),vec3(1.,.87,.65),seed.z)*pulse*brightness*
            (.14+pow(seed.x,2.)*.63)*smoothstep(.011,.125,position.y);
          gl_PointSize=max(2.,7.*seed.x*pixel);
        }`,
        fragmentShader: `
        varying vec3 tint;
        varying float shine;
        void main(){
          vec2 q=abs(gl_PointCoord-.5)*2.;
          float s=exp(-dot(q,q)*19.);
          float crossRay=exp(-min(q.x,q.y)*31.-max(q.x,q.y)*3.)*smoothstep(1.17,1.61,shine);
          gl_FragColor=vec4(tint*(s+crossRay),1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      }),
    )
    stars.frustumCulled = false
    stars.renderOrder = -20
    this.root.add(sphere, stars)
    this.root.name = 'Polar night · sky, aurora, passing clouds and stars'
  }
  update(f: Frame, pixel: number) {
    this.clock.value = f.time
    this.mist.value = Math.max(0, Math.min(1, (f.showTime - 14) / 3))
    this.level.value = 0.77 + 0.23 * f.townLight
    this.scale.value = pixel
  }
}
