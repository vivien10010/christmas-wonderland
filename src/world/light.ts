import {
  Color,
  CubeCamera,
  DataTexture,
  DataUtils,
  DirectionalLight,
  EquirectangularReflectionMapping,
  FogExp2,
  HalfFloatType,
  HemisphereLight,
  LinearFilter,
  Object3D,
  PMREMGenerator,
  PointLight,
  RGBAFormat,
  Scene,
  Vector3,
  WebGLCubeRenderTarget,
  WebGLRenderer,
} from 'three'
import type { Frame, Quality } from '../core/scene'

// HDR latitude/longitude environment. Large soft boxes stand for the sky,
// window walls, and pools of reflected light along the shop fronts.
function atmosphere() {
  const width = 512,
    height = 256
  const data = new Uint16Array(width * height * 4)
  const half = DataUtils.toHalfFloat
  const v = new Vector3(),
    c = new Color(),
    sky = new Color(0.072, 0.145, 0.31),
    snow = new Color(0.18, 0.25, 0.38)
  const softboxes = [
    [-0.77, 0.72, -0.67, 0.052, 3.1, 5.4, 10.0],
    [-0.8, 0.07, 0.46, 0.028, 4.5, 2.15, 0.57],
    [0.69, 0.2, 0.41, 0.013, 8, 4.35, 1.83],
    [0.66, 0.14, -0.61, 0.071, 1.1, 0.56, 0.21],
    [0.04, 0.44, 0.73, 0.088, 0.65, 0.74, 0.88],
    [-0.55, 0.04, -0.84, 0.006, 4.55, 1.93, 0.48],
    [0.18, -0.32, 0.84, 0.036, 0.96, 0.39, 0.109],
    [0.91, -0.21, -0.11, 0.049, 1.3, 0.54, 0.15],
  ].map(([x, y, z, w, r, g, b]) => ({ axis: new Vector3(x, y, z).normalize(), w, color: new Color(r, g, b) }))
  for (let j = 0; j < height; j++)
    for (let i = 0; i < width; i++) {
      const u = (i / width - 0.5) * Math.PI * 2,
        a = (j / height - 0.5) * Math.PI
      v.set(Math.cos(a) * Math.cos(u), Math.sin(a), Math.cos(a) * Math.sin(u))
      c.copy(v.y < 0 ? snow : sky).multiplyScalar(0.58 + 0.36 * Math.abs(v.y))
      for (const { axis, color, w } of softboxes) {
        const power = Math.exp((v.dot(axis) - 1) / w)
        c.r += power * color.r
        c.g += power * color.g
        c.b += power * color.b
      }
      data.set([half(c.r), half(c.g), half(c.b), half(1)], 4 * (i + j * width))
    }
  const tex = new DataTexture(data, width, height, RGBAFormat, HalfFloatType)
  tex.mapping = EquirectangularReflectionMapping
  tex.magFilter = tex.minFilter = LinearFilter
  tex.needsUpdate = true
  return tex
}
export class Lighting {
  private hemi = new HemisphereLight(0x6796ef, 0x4665ad, 0.73)
  private moon = new DirectionalLight(0x79a9fd, 1.45)
  private fill = new DirectionalLight(0xffdbbe, 0.56)
  private heart = new PointLight(0xffad4c, 13, 7.9, 1.95)
  private star = new PointLight(0xffbc62, 3.7, 4.2)
  private lantern = new PointLight(0xffac55, 6, 5.4)
  private env?: ReturnType<PMREMGenerator['fromEquirectangular']>
  private generator?: PMREMGenerator
  private reflection: ReturnType<PMREMGenerator['fromCubemap']> | null = null
  constructor(
    private scene: Scene,
    private renderer: WebGLRenderer,
  ) {
    scene.fog = new FogExp2(0x243e69, 0.0118)
    if (
      renderer.extensions.has('EXT_color_buffer_float') ||
      renderer.extensions.has('EXT_color_buffer_half_float')
    ) {
      const pmrem = (this.generator = new PMREMGenerator(renderer))
      const source = atmosphere()
      this.env = pmrem.fromEquirectangular(source)
      source.dispose()
      scene.environment = this.env.texture
    }
    scene.environmentIntensity = 0.56
    this.moon.position.set(-18, 31, -14)
    this.moon.shadow.camera.left = this.moon.shadow.camera.bottom = -21
    this.moon.shadow.camera.top = this.moon.shadow.camera.right = 21
    this.moon.shadow.camera.near = 5
    this.moon.shadow.camera.far = 79
    this.moon.shadow.camera.updateProjectionMatrix()
    this.moon.castShadow = true
    this.moon.shadow.bias = -0.00024
    this.moon.shadow.normalBias = 0.037
    this.moon.shadow.radius = 2.15
    this.fill.position.set(9, 12, 18)
    this.heart.position.set(-1.45, 3.45, 3.2)
    this.star.position.set(0.21, 9.89, 0.24)
    this.lantern.position.set(3.84, 2.01, 3.8)
    scene.add(this.hemi, this.moon, this.fill, this.heart, this.star, this.lantern)
    this.quality(2)
  }
  quality(q: Quality) {
    const size = [512, 1024, 2048, 4096][q]
    const shadow = this.moon.shadow
    if (shadow.mapSize.x !== size) {
      shadow.map?.dispose()
      shadow.map = null
      shadow.mapSize.set(size, size)
    }
    this.renderer.shadowMap.needsUpdate = true
  }
  capture(tree: Object3D) {
    if (!this.generator) return null
    if (this.reflection) return this.reflection.texture
    const map = new WebGLCubeRenderTarget(192, { type: HalfFloatType })
    const probe = new CubeCamera(0.13, 210, map)
    tree.visible = false
    probe.position.set(0, 4.3, 0)
    try {
      probe.update(this.renderer, this.scene)
      this.reflection = this.generator.fromCubemap(map.texture)
      return this.reflection.texture
    } finally {
      map.dispose()
      tree.visible = true
      this.renderer.shadowMap.needsUpdate = true
    }
  }
  update(f: Frame) {
    const r = f.brilliance
    const a = f.townLight * r,
      b = f.treeLight * r
    this.scene.environmentIntensity = 0.14 + 0.245 * a
    this.moon.intensity = 0.41 + 0.57 * a
    this.hemi.intensity = (0.27 + 0.32 * a) * (this.env ? 1 : 1.78)
    this.fill.intensity = (0.09 + 0.32 * a) * (this.env ? 1 : 2.08)
    this.heart.intensity = 8.2 * b * (1 + 0.05 * Math.cos(f.time * 1.29))
    this.star.intensity = 3.8 * f.starLight * r
    this.lantern.intensity = 5.6 * a
  }
  dispose() {
    this.env?.dispose()
    this.reflection?.dispose()
    this.generator?.dispose()
    this.moon.shadow.dispose()
  }
}
