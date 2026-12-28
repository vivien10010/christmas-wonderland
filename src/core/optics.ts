import {
  ACESFilmicToneMapping,
  Camera,
  DepthTexture,
  HalfFloatType,
  Mesh,
  NoBlending,
  OrthographicCamera,
  PCFSoftShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  UnsignedByteType,
  UnsignedIntType,
  Vector2,
  WebGLRenderer,
  WebGLRenderTarget,
} from 'three'
import { Haze, hazeShader } from './haze'
import type { Quality } from './scene'

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`

// A half-resolution soft-knee extraction, followed by increasingly wide gathers.
// The threshold is applied per tap, before averaging, to retain very small bulbs.
const scatter = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D source;
  uniform vec2 texel;
  uniform bool extract;
  vec3 tap(vec2 offset){
    vec3 c=texture2D(source, vUv+offset*texel).rgb;
    if(!extract)return c;
    float peak=max(c.r,max(c.g,c.b));
    #ifdef STANDARD_BUFFER
      return c*smoothstep(.53,.972,peak);
    #else
      return min(c,vec3(9.0))*smoothstep(.72,1.55,peak);
    #endif
  }
  void main(){
    vec3 c=tap(vec2(-.55,-.55))+tap(vec2(.55,-.55))+tap(vec2(-.55,.55))+tap(vec2(.55,.55));
    if(!extract){
      c+=.5*(tap(vec2(0,1.75))+tap(vec2(0,-1.75))+tap(vec2(1.75,0))+tap(vec2(-1.75,0)));
      c*=1./6.;
    } else c*=.25;
    gl_FragColor=vec4(c,1.);
  }
`
const spread = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D source;
  uniform vec2 texel;
  void main(){
    vec3 s=texture2D(source,vUv).rgb*.227027;
    s+=(texture2D(source,vUv+texel*1.384615).rgb+texture2D(source,vUv-texel*1.384615).rgb)*.316216;
    s+=(texture2D(source,vUv+texel*3.230769).rgb+texture2D(source,vUv-texel*3.230769).rgb)*.070270;
    gl_FragColor=vec4(s,1.);
  }
`
const grade = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D source, zBuffer, halo0, halo1, halo2, halo3;
  uniform vec2 texel, viewSize, planes, principal;
  ${hazeShader}
  uniform float focus, lens, glow, aoPower, vignette;
  uniform int quality;
  uniform bool filterEdges;
  // Estimate contrast on the film curve, then smooth only along the edge tangent.
  float luma(vec3 c){
    float y=dot(c,vec3(.21,.72,.07));
    return sqrt(max(0.,y)/(.38+max(0.,y)));
  }
  vec3 edgeFilter(vec3 centre){
    float m=luma(centre);
    float nw=luma(texture2D(source,vUv+vec2(-1.,1.)*texel).rgb);
    float ne=luma(texture2D(source,vUv+texel).rgb);
    float sw=luma(texture2D(source,vUv-texel).rgb);
    float se=luma(texture2D(source,vUv+vec2(1.,-1.)*texel).rgb);
    float low=min(m,min(min(nw,ne),min(sw,se)));
    float high=max(m,max(max(nw,ne),max(sw,se)));
    if(high-low < max(.035,high*.12))return centre;
    vec2 tangent=vec2(sw+se-nw-ne,sw+nw-se-ne);
    tangent=texel*clamp(tangent/(min(abs(tangent.x),abs(tangent.y))+.038*(nw+ne+sw+se)+.007),-6.,6.);
    vec3 inner=.5*(texture2D(source,vUv-tangent/6.).rgb+texture2D(source,vUv+tangent/6.).rgb);
    vec3 outer=.5*inner+.25*(texture2D(source,vUv-.5*tangent).rgb+texture2D(source,vUv+.5*tangent).rgb);
    float val=luma(outer);
    return mix(centre,val<low || val>high?inner:outer,.78);
  }
  float distanceAt(vec2 xy){
    float d=texture2D(zBuffer,xy).r;
    return planes.x*planes.y / max(planes.y + d*(planes.x-planes.y),.0001);
  }
  vec3 reconstruct(vec2 uv,float d){return vec3((uv-.5+principal)*viewSize,-1.)*d;}
  // Depth-based, view-space obscurance. The finite world radius prevents outlines in the sky.
  float occlusion(vec3 p, vec3 normal, float angle) {
    float sum=0.;
    float radius=min(14.*texel.y, .46/(-p.z*viewSize.y));
    vec2 turn=vec2(cos(angle),sin(angle));
    float steps=quality==3?14.:9.;
    for(int i=0; i<14;i++){
      if(float(i)>=steps)break;
      vec2 uv=vUv+turn*radius*vec2(viewSize.y/viewSize.x,1.)*(.6+float(i))/steps;
      vec3 v=reconstruct(uv,distanceAt(uv))-p;
      float len=length(v)+.0001;
      sum+=max(0.,dot(normal,v)/len-.16)*(1.-smoothstep(.04,.55,len));
      turn=mat2(-.73737,.67549,-.67549,-.73737)*turn;
    }
    return min(.58,sum/steps*2.15)*aoPower;
  }
  void main() {
    float z=distanceAt(vUv);
    vec3 p=reconstruct(vUv,z);
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    float angle=grain*6.283185;
    vec3 clr=texture2D(source,vUv).rgb;
    if(filterEdges)clr=edgeFilter(clr);
    // A slight miniature lens falloff; close objects can be considerably softer.
    float coc=(1.-focus/max(1.,z));
    float blur=min(coc>0.?2.1:5.3,pow(abs(coc),1.5)*3.1) * lens;
    if(quality>0 && blur>.28 && z<planes.y*.99){
      vec2 dir=vec2(cos(angle),sin(angle));
      vec3 total=clr*2.;
      for(int i=0;i<8;i++){
        dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
        total+=texture2D(source,vUv+texel*dir*blur*sqrt((float(i)+.5)/8.)).rgb;
      }
      clr=total*.1;
    }
    if(quality>=2 && z<52. && dot(n,n)>.5){
      clr*=1.-occlusion(p,n,angle)*(1.-smoothstep(26.,52.,z));
    }
    if(quality>=1)clr+=haze(p,grain);
    vec3 glowColor=texture2D(halo0,vUv).rgb*.36+texture2D(halo1,vUv).rgb*.51+
                    texture2D(halo2,vUv).rgb*.63+texture2D(halo3,vUv).rgb*.70;
    #ifdef STANDARD_BUFFER
      // Standard 8-bit targets have clipped highlights. Extend the shoulder
      // modestly for the bulb cores before the film curve and soften the edge.
      float knee=smoothstep(.51,.99,max(clr.r,max(clr.g,clr.b)));
      float lamp=knee*smoothstep(.01,.37,clr.r-clr.b+.04);
      clr*=mix(vec3(1.),vec3(2.52,1.19,.98),lamp);
      glowColor*=vec3(2.45,1.64,1.12);
    #endif
    vec2 q=(vUv-.5)*2.;
    float edge=1.-vignette*smoothstep(.15,1.94,dot(q,q));
    // Retain a little of the warm bloom chroma after the film curve.
    clr = (clr+glow*glowColor)*edge;
    gl_FragColor=vec4(max(clr,0.),1.);
    #include <tonemapping_fragment>
    vec3 film=gl_FragColor.rgb;
    float lum=dot(film,vec3(.2126,.7152,.0722));
    film=mix(vec3(lum),film,1.055);
    film+=vec3(.0018,.004,.010)*max(0.,1.-lum*3.);
    gl_FragColor.rgb=clamp(film,0.,1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(grain-.5)*.006;
  }
`

function target(depthBuffer = false, hdr = true) {
  const t = new WebGLRenderTarget(1, 1, { type: hdr ? HalfFloatType : UnsignedByteType, depthBuffer })
  if (!hdr) t.texture.colorSpace = SRGBColorSpace
  if (depthBuffer) t.depthTexture = new DepthTexture(1, 1, UnsignedIntType)
  return t
}
function pass(fragmentShader: string, bindings: Record<string, unknown>) {
  const uniforms = Object.fromEntries(Object.entries(bindings).map(([k, value]) => [k, { value }]))
  return new ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    depthTest: false,
    depthWrite: false,
    toneMapped: fragmentShader === grade,
    blending: NoBlending,
  })
}

/** Linear HDR render path, with no extra scene or geometry pass for post processing. */
export class Optics {
  readonly renderer: WebGLRenderer
  private hdr: boolean
  private screenCamera: Camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1)
  private sceneBuffer: WebGLRenderTarget
  private layers: WebGLRenderTarget[][]
  private down = pass(scatter, { source: null, texel: new Vector2(), extract: true })
  private diffuse = pass(spread, { source: null, texel: new Vector2() })
  readonly haze = new Haze()
  private final = pass(grade, {
    lamps: this.haze.lamps,
    lantern: this.haze.lantern,
    forward: this.haze.forward,
    radiance: this.haze.radiance,
    principal: new Vector2(),
    source: null,
    zBuffer: null,
    halo0: null,
    halo1: null,
    halo2: null,
    halo3: null,
    planes: new Vector2(),
    texel: new Vector2(),
    viewSize: new Vector2(),
    focus: 28,
    lens: 1,
    quality: 2,
    filterEdges: false,
    glow: 0.68,
    aoPower: 0.79,
    vignette: 0.26,
  })
  private plane = new Mesh(new PlaneGeometry(2, 2), this.final)
  quality: Quality = 2
  width = 1
  height = 1
  lens = 0.72
  glow = 0.48
  maxSamples = 0
  constructor(canvas: HTMLCanvasElement) {
    const renderer = (this.renderer = new WebGLRenderer({
      canvas,
      powerPreference: 'high-performance',
      antialias: false,
      alpha: false,
      stencil: false,
      preserveDrawingBuffer: false,
    }))
    renderer.toneMapping = ACESFilmicToneMapping
    renderer.toneMappingExposure = 0.97
    renderer.outputColorSpace = SRGBColorSpace
    this.hdr =
      renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float')
    this.sceneBuffer = target(true, this.hdr)
    this.layers = Array.from({ length: 4 }, () => [target(false, this.hdr), target(false, this.hdr)])
    if (!this.hdr) {
      this.down.defines.STANDARD_BUFFER = 1
      this.final.defines.STANDARD_BUFFER = 1
    }
    const gl = renderer.getContext() as WebGL2RenderingContext
    if (this.hdr)
      this.maxSamples =
        (gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES) as Int32Array)?.[0] ?? 0
    renderer.info.autoReset = false
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = PCFSoftShadowMap
    renderer.shadowMap.autoUpdate = false
    renderer.shadowMap.needsUpdate = true
    this.plane.frustumCulled = false
  }
  resize(width: number, height: number, quality: Quality, multisample = true) {
    this.width = width = Math.round(width)
    this.height = height = Math.round(height)
    this.quality = quality
    this.renderer.setSize(width, height, false)
    // Keep a phone's temporary high-resolution photo buffer below the MSAA memory cliff.
    const constrained = matchMedia('(pointer:coarse)').matches || navigator.hardwareConcurrency < 5
    const samples = Math.min(
      this.maxSamples,
      multisample && quality >= 2 && width * height <= (constrained ? 2330000 : 9350000) ? 4 : 0,
    )
    if (this.sceneBuffer.samples !== samples) {
      this.sceneBuffer.dispose()
      this.sceneBuffer = target(true, this.hdr)
      this.sceneBuffer.samples = samples
    }
    this.sceneBuffer.setSize(width, height)
    const div = quality === 0 ? 4 : 2
    for (let i = 0; i < this.layers.length; i++)
      for (const t of this.layers[i]) {
        t.setSize(Math.max(1, width >> ((div >> 1) + i)), Math.max(1, height >> ((div >> 1) + i)))
      }
  }
  private draw(material: ShaderMaterial, to: WebGLRenderTarget | null) {
    this.plane.material = material
    this.renderer.setRenderTarget(to)
    this.renderer.render(this.plane, this.screenCamera)
  }
  render(scene: Scene, camera: PerspectiveCamera, focus: number) {
    const { renderer: r, sceneBuffer: src, layers, quality } = this
    r.info.reset()
    r.setRenderTarget(src)
    r.render(scene, camera)
    let source = src
    const u = this.final.uniforms
    for (let i = 0; i < layers.length; i++) {
      const [a, b] = layers[i]
      const d = this.down.uniforms
      d.source.value = source.texture
      d.texel.value.set(1 / source.width, 1 / source.height)
      d.extract.value = i === 0
      this.draw(this.down, a)
      const s = this.diffuse.uniforms
      s.source.value = a.texture
      s.texel.value.set(1 / a.width, 0)
      this.draw(this.diffuse, b)
      s.source.value = b.texture
      s.texel.value.set(0, 1 / b.height)
      this.draw(this.diffuse, a)
      u['halo' + i].value = a.texture
      source = a
    }
    const h = Math.tan((camera.fov * Math.PI) / 360) * 2
    u.planes.value.set(camera.near, camera.far)
    u.texel.value.set(1 / src.width, 1 / src.height)
    u.principal.value.set(camera.projectionMatrix.elements[8] * 0.5, camera.projectionMatrix.elements[9] * 0.5)
    u.viewSize.value.set(camera.aspect * h, h)
    u.focus.value = focus
    u.lens.value = (this.lens * this.height) / 970
    u.quality.value = quality
    u.filterEdges.value = !src.samples
    u.glow.value = this.glow
    u.source.value = src.texture
    u.zBuffer.value = src.depthTexture
    this.draw(this.final, null)
  }
  dispose() {
    this.sceneBuffer.dispose()
    this.layers.flat().forEach((t) => t.dispose())
    this.plane.geometry.dispose()
    this.down.dispose()
    this.diffuse.dispose()
    this.final.dispose()
    this.renderer.dispose()
  }
}
