import {
  Group,
  InstancedMesh,
  Mesh,
  Scene,
  ShaderMaterial,
  Texture,
  Vector3,
  type BufferGeometry,
  type Material,
} from 'three'
import { CameraClearance } from './clearance'
import { resolveLevels } from './resolution'
import { Optics } from './optics'
import { Lighting } from '../world/light'
import { Firmament } from '../world/sky'
import { Snowfield, mountains } from '../world/terrain'
import { ChristmasTree } from '../tree'
import { Village } from '../village'
import { Rides } from '../rides'
import { Forest } from '../world/forest'
import { Snowfall } from '../world/snowfall'
import { StarDust } from '../world/sparks'
import { Soundstage } from '../sound/mixer'
import { Director, type Preset, type Ride } from './director'
import type { Frame, Quality } from './scene'
import { type Preferences, readPreferences, storePreferences } from './options'
import { lightingCue, duration } from './score'

const nextPaint = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
function baseRatio(q: Quality) {
  const maxArea = [830000, 1480000, 2900000, 5800000][q]
  const nominal = [0.81, 1, 1.27, 1.67][q]
  return Math.min(
    nominal * Math.min(1.28, window.devicePixelRatio),
    Math.sqrt(maxArea / (innerWidth * innerHeight)),
  )
}

export class Wonderland {
  readonly prefs: Preferences = readPreferences()
  readonly scene = new Scene()
  readonly optics: Optics
  readonly sound = new Soundstage(this.prefs)
  light!: Lighting
  rides!: Rides
  director!: Director
  tree!: ChristmasTree
  village!: Village
  forest!: Forest
  snow!: Snowfall
  sparks!: StarDust
  field!: Snowfield
  sky!: Firmament
  private peaks!: Group
  readonly frame: Frame = {
    time: 0,
    dt: 0,
    eye: new Vector3(),
    brilliance: 1,
    townLight: 1,
    treeLight: 1,
    wheelLight: 1,
    starLight: 1,
    quality: this.prefs.quality,
    showTime: -1,
  }
  private handle = 0
  private last = 0
  private count = 0
  private span = 0
  private readyAt = 0
  private reflections = false
  private adaptive = 1
  private highSamples = 0
  private lateFrames = 0
  private previous = -1
  private active = true
  private tick = 0
  private level = 0
  fps = 0
  ready = false
  onFrame?: () => void
  get showing() {
    return this.frame.showTime >= 0
  }
  get finale() {
    return this.frame.showTime >= duration
  }
  get camera() {
    return this.director.camera
  }
  constructor(readonly canvas: HTMLCanvasElement) {
    this.optics = new Optics(canvas)
  }
  async start(status: (progress: number, msg: string) => void) {
    const progress = async (n: number, m: string) => {
      status(n, m)
      await nextPaint()
    }
    const scene = this.scene
    await progress(0.08, '铺开冬夜的星空')
    this.light = new Lighting(scene, this.optics.renderer)
    this.sky = new Firmament()
    this.field = new Snowfield()
    this.peaks = mountains()
    scene.add(this.sky.root, this.field.root, this.peaks)
    await progress(0.23, '为松林覆上新雪')
    this.forest = new Forest(this.field)
    this.snow = new Snowfall()
    scene.add(this.forest.root, this.snow.root)
    await progress(0.36, '让小火车驶入车站')
    this.rides = new Rides()
    await progress(0.49, '为木屋挂上花环')
    this.village = new Village(this.rides.stationFlue)
    scene.add(this.village.root, this.rides.root)
    this.director = new Director(this.rides, new CameraClearance(this.village.root, this.forest.root, this.rides))
    await progress(0.66, '装点广场上的圣诞树')
    this.tree = new ChristmasTree()
    this.sparks = new StarDust()
    scene.add(this.tree.root, this.sparks.root)
    this.setQuality(this.prefs.quality, false)
    this.sync(false)
    await progress(0.81, '点亮橱窗和街灯')
    this.update(0)
    this.render()
    await progress(0.94, '擦亮每一颗圣诞球')
    this.cacheReflection()
    this.update(0)
    this.render()
    status(1, '圣诞快乐')
    this.ready = true
    this.readyAt = this.last = performance.now()
    this.handle = requestAnimationFrame(this.animate)
  }
  private cacheReflection() {
    if (this.reflections || this.frame.quality < 1 || !this.scene.environment) return
    const visible = this.snow.root.visible
    this.snow.root.visible = false
    try {
      this.sky.update(this.frame, 0.19)
      this.tree.setReflection(this.light.capture(this.tree.root))
      this.reflections = true
    } finally {
      this.snow.root.visible = visible
      this.sky.update(this.frame, this.optics.height / 930)
    }
  }
  resize() {
    this.reframe()
    this.director.resize(innerWidth, innerHeight)
  }
  /** Adjust the render target only. A resolution change must never
   * restart a preset transition or move the subject under the pointer. */
  private reframe() {
    const q = this.frame.quality
    const ratio = baseRatio(q) * this.adaptive
    this.optics.resize(Math.max(2, innerWidth * ratio), Math.max(2, innerHeight * ratio), q, this.adaptive >= 0.85)
    this.level = ratio
  }
  sync(persist = true) {
    const s = this.prefs
    this.snow.amount = s.snowfall
    this.snow.wind = s.wind
    this.optics.glow = s.bloom
    this.sky.aurora.value = +s.aurora
    this.sound.apply()
    if (persist) storePreferences(s)
  }
  setQuality(q: Quality, persist = true) {
    this.adaptive = 1
    this.highSamples = this.lateFrames = this.span = this.count = 0
    this.prefs.quality = this.frame.quality = q
    resolveLevels(this.scene, q)
    this.light.quality(q)
    if (this.ready) this.reframe()
    else this.resize()
    if (this.ready) this.cacheReflection()
    if (persist) storePreferences(this.prefs)
  }
  private trackRate(real: number) {
    if (real > 0.35 || real <= 0) return
    this.span += Math.min(0.1, real)
    this.count++
    if (real > 0.026) this.lateFrames++
    if (this.span < 0.68) return
    this.fps = this.count / this.span
    // Repeated misses are different from a single expensive screenshot,
    // tab activation or shader compilation. Measure across the whole cue.
    const busy = this.fps < 45 && this.lateFrames >= Math.max(5, this.count * 0.23)
    const spare = this.fps > 55 && this.lateFrames <= 2
    this.span = this.count = this.lateFrames = 0
    if (this.tick < 1.35) return
    this.highSamples = spare ? this.highSamples + 1 : 0
    const floor = [0.76, 0.74, 0.7, 0.64][this.frame.quality]
    if (busy && this.adaptive > floor + 0.015) {
      const step = this.fps < 28 ? 0.226 : 0.123
      this.adaptive = Math.max(floor, this.adaptive - step)
      this.reframe()
    } else if (this.highSamples >= 12 && this.adaptive < 0.99 && !this.director.travelling) {
      this.highSamples = 0
      this.adaptive = Math.min(1, this.adaptive + 0.08)
      this.reframe()
    }
  }
  private update(dt: number) {
    const f = this.frame
    f.dt = dt
    f.time += dt
    lightingCue(
      f,
      this.previous,
      this.tree.mode !== 'off',
      this.tree.hasTopper,
      this.prefs.brightness,
      (cue, x) => {
        if (cue === 'whistle') this.rides.whistle()
        this.sound.cue(cue, x)
      },
    )
    this.previous = f.showTime
    if (this.rides.wheelMode === 'off' && !this.showing) f.wheelLight = 0
    this.rides.update(f)
    this.director.update(dt, f.showTime)
    f.eye.copy(this.camera.position)
    this.light.update(f)
    this.field.update(f)
    this.tree.update(f)
    this.village.update(f)
    this.forest.update(f)
    this.sky.update(f, this.optics.height / 930)
    this.snow.update(f, this.optics.height, this.rides.trainPosition)
    this.sparks.update(f, this.optics.height, this.camera.aspect)
    this.sound.update(this.camera, this.rides.trainPosition, this.rides.trainVelocity, dt, f.time, f.showTime)
  }
  private render() {
    this.optics.haze.update(this.frame, this.camera, this.rides.engineTransform)
    this.optics.render(this.scene, this.camera, this.director.focus)
  }
  private animate = (now: number) => {
    if (!this.active) return
    const real = Math.max(0, (now - this.last) * 0.001)
    this.last = now
    const dt = Math.min(real, 0.085)
    if (this.showing) this.frame.showTime += Math.min(0.18, real)
    this.trackRate(real)
    this.tick += dt
    this.update(dt)
    this.onFrame?.()
    this.render()
    this.handle = requestAnimationFrame(this.animate)
  }
  visibility(hide: boolean) {
    if (!this.ready) return
    if (hide && this.active) {
      this.active = false
      cancelAnimationFrame(this.handle)
      this.sound.pause()
    } else if (!hide && !this.active) {
      this.last = performance.now()
      this.active = true
      this.sound.resume()
      this.handle = requestAnimationFrame(this.animate)
    }
  }
  enter(mode: Ride) {
    this.director.ride(mode)
  }
  preset(mode: Preset) {
    this.director.preset(mode)
  }
  whistle() {
    this.rides.whistle()
    this.sound.whistle()
  }
  lightUp() {
    this.tree.cancelPreview()
    this.tree.select(null)
    this.previous = -1
    this.frame.showTime = 0
    this.director.startShow()
  }
  exit() {
    if (this.showing) {
      this.frame.showTime = -1
      this.director.preset('home')
    } else this.director.leave()
  }
  sparkle(p: Vector3) {
    this.sparks.place(p, this.frame.time)
    this.sound.place(p)
  }
  /** Render at the requested physical dimensions, independent of the live adaptive pixel ratio. */
  still(width: number, height: number, fireworks = false, headroom = 0) {
    const { optics, canvas } = this
    const w = optics.width,
      h = optics.height,
      q = optics.quality
    const out = document.createElement('canvas')
    out.width = width
    out.height = height
    const ctx = out.getContext('2d')!
    const camera = this.camera
    const saved = camera.view && { ...camera.view }
    try {
      if (headroom > 0) {
        // Shift the film gate to expose extra sky at the top of a print.
        // This does not move the camera, crop a screenshot or affect a still photo.
        const viewWidth = camera.aspect * 1000
        camera.setViewOffset(viewWidth, 1000, 0, -1000 * headroom, viewWidth, 1000)
      }
      optics.resize(width, height, Math.min(3, Math.max(2, q)) as Quality)
      this.sky.update(this.frame, height / 930)
      // For a commemorative card only, expose the same GPU shells at the
      // double burst. The weather, camera, decorations and traffic stay live.
      const f = { ...this.frame, dt: 0 }
      this.sparks.update(fireworks ? { ...f, showTime: 22.35 } : f, height, width / height)
      this.snow.update(f, height, this.rides.trainPosition)
      this.render()
      ctx.drawImage(canvas, 0, 0)
    } finally {
      if (headroom > 0) {
        camera.view = saved
        camera.updateProjectionMatrix()
      }
      optics.resize(w, h, q, this.adaptive >= 0.85)
      this.sky.update(this.frame, h / 930)
      this.sparks.update(this.frame, h, w / h)
      this.snow.update({ ...this.frame, dt: 0 }, h, this.rides.trainPosition)
      this.render()
      this.last = performance.now()
    }
    return out
  }
  info() {
    const r = this.optics.renderer.info
    return {
      fps: Math.round(this.fps * 10) / 10,
      quality: this.frame.quality,
      ratio: this.level.toFixed(2),
      size: [this.optics.width, this.optics.height],
      mode: this.director.mode,
      time: this.frame.time,
      show: this.frame.showTime,
      cpuStart: Math.round(this.readyAt),
      camera: this.camera.position.toArray(),
      objects: this.tree.count,
      selected: this.tree.selected?.id ?? null,
      moving: this.rides.trainVelocity,
      train: this.rides.trainPosition.toArray(),
      audio: [this.sound.playing, this.sound.scoreLoaded, this.sound.error],
      memory: r.memory,
      stats: r.render,
    }
  }
  /** Used by local visual tests. No synthetic frames or alternate render path. */
  advance(seconds: number) {
    for (let i = 0; i < seconds * 60; i++) {
      if (this.showing) this.frame.showTime += 1 / 60
      this.update(1 / 60)
    }
    this.last = performance.now()
    this.onFrame?.()
    this.render()
  }
  dispose() {
    cancelAnimationFrame(this.handle)
    this.active = false
    this.sound.dispose()
    this.tree.dispose()
    const materials = new Set<Material>(),
      tex = new Set<Texture>(),
      geometries = new Set<BufferGeometry>()
    this.scene.traverse((o) => {
      if (!(o instanceof Mesh) && !('geometry' in o && 'material' in o)) return
      const m = o as Mesh
      if (m instanceof InstancedMesh) m.dispose()
      geometries.add(m.geometry)
      for (const material of Array.isArray(m.material) ? m.material : [m.material]) {
        if (materials.has(material)) continue
        materials.add(material)
        for (const item of Object.values(material)) if (item instanceof Texture) tex.add(item)
        if (material instanceof ShaderMaterial) {
          for (const { value } of Object.values(material.uniforms)) if (value instanceof Texture) tex.add(value)
        }
        material.dispose()
      }
    })
    geometries.forEach((g) => g.dispose())
    tex.forEach((t) => t.dispose())
    this.light.dispose()
    this.optics.dispose()
  }
}
