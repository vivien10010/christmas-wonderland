import { Camera, Vector3 } from 'three'
import type { Preferences } from '../core/options'
import type { Cue } from '../core/score'
import { sequence } from '../core/math'

const fireplace = new Vector3(-1.25, 0.86, -4.42)
const origin = new Vector3(0, 5, 0)
const scoreURL = './audio/winter-nocturne.mp3'
const foley = {
  whistle: './audio/whistle.mp3',
  firework: './audio/firework.mp3',
  fireplace: './audio/fireplace.mp3',
  carriage: './audio/carriage.mp3',
}
type Source = keyof typeof foley

/** Equal-power overlap avoids a tick where the file wraps. Only the decoded
 * copy is modified. The full first attack is retained on the initial pass. */
function loop(c: AudioContext, src: AudioBuffer, output: AudioNode, seconds: number) {
  const seam = Math.min(Math.floor(src.sampleRate * seconds), Math.floor(src.length / 4))
  for (let i = 0; i < src.numberOfChannels; i++) {
    const a = src.getChannelData(i)
    for (let j = 0; j < seam; j++) {
      const angle = ((j / seam) * Math.PI) / 2
      a[src.length - seam + j] = a[src.length - seam + j] * Math.cos(angle) + a[j] * Math.sin(angle)
    }
  }
  const b = c.createBufferSource()
  b.buffer = src
  b.loop = true
  b.loopStart = seam / src.sampleRate
  b.loopEnd = src.duration
  b.connect(output)
  b.start()
  return b
}
async function readSound(c: AudioContext, url: string) {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Missing sound')
  return c.decodeAudioData(await response.arrayBuffer())
}

function ramp(p: AudioParam, value: number, ctx: AudioContext, time = 0.084) {
  p.setTargetAtTime(value, ctx.currentTime, time)
}

/** Camera-relative stereo sources. Local recordings, live chimes, moving steam and wind. */
export class Soundstage {
  private ctx?: AudioContext
  private master!: DynamicsCompressorNode
  private fx!: GainNode
  private room!: ConvolverNode
  private music!: GainNode
  private recording?: AudioBufferSourceNode
  private ambience!: GainNode
  private wheels?: AudioBufferSourceNode
  private rolling!: GainNode
  private samples: Partial<Record<Source, AudioBuffer>> = {}
  private train!: StereoPannerNode
  private stove!: StereoPannerNode
  private trainBus!: GainNode
  private fireBus!: GainNode
  private trainHiss!: GainNode
  private random = sequence(618257)
  private bed!: AudioBuffer
  private beat = 0
  private side = 0
  private pop = 0
  private nextBell = 16
  private previousUpdate = -1
  private relative = new Vector3()
  private right = new Vector3()
  private distance = new Vector3()
  private musicPending = false
  private showVolume = 1
  error = ''
  constructor(private prefs: Preferences) {}
  get playing() {
    return this.ctx?.state === 'running'
  }
  get scoreLoaded() {
    return !!this.recording
  }
  /** This is called synchronously by a pointer or keyboard event, including on iOS. */
  unlock() {
    if (!this.ctx) {
      try {
        this.setup()
      } catch {
        this.error = '此浏览器未能启动音频'
        return
      }
    }
    this.resume()
    if (!this.recording && !this.musicPending && this.prefs.music && !this.error) void this.loadScore()
  }
  private async loadScore() {
    this.musicPending = true
    const c = this.ctx!
    try {
      const src = await readSound(c, scoreURL)
      if (c.state !== 'closed') this.recording = loop(c, src, this.music, 1.18)
    } catch {
      this.error = '未能读取冬夜配乐，请使用完整版或启动 Vite'
    } finally {
      this.musicPending = false
    }
  }
  private async loadEffects(c: AudioContext) {
    await Promise.all(
      (Object.keys(foley) as Source[]).map(async (name) => {
        try {
          const buffer = await readSound(c, foley[name])
          if (c.state === 'closed') return
          this.samples[name] = buffer
          if (name === 'carriage') this.wheels = loop(c, buffer, this.rolling, 0.43)
          if (name === 'fireplace') {
            const embers = c.createGain()
            embers.gain.value = 0.91
            embers.connect(this.fireBus)
            loop(c, buffer, embers, 0.62)
          }
        } catch {
          /* Short synthesized cues are available while samples load or if absent. */
        }
      }),
    )
  }
  private play(name: Source, bus: AudioNode, level: number, rate = 1) {
    const buffer = this.samples[name]
    if (!buffer) return false
    const c = this.ctx!,
      source = c.createBufferSource(),
      gain = c.createGain()
    source.buffer = buffer
    source.playbackRate.value = rate
    gain.gain.value = level
    source.connect(gain)
    gain.connect(bus)
    source.start()
    return true
  }
  private setup() {
    const c = (this.ctx = new AudioContext({ latencyHint: 'interactive' }))
    const end = (this.master = c.createDynamicsCompressor())
    end.threshold.value = -12
    end.knee.value = 14
    end.ratio.value = 3
    end.attack.value = 0.015
    end.release.value = 0.28
    end.connect(c.destination)
    const fx = (this.fx = c.createGain()),
      music = (this.music = c.createGain())
    fx.connect(end)
    music.connect(end)
    this.room = c.createConvolver()
    const tail = c.createBuffer(2, Math.floor(c.sampleRate * 1.55), c.sampleRate)
    for (let ch = 0; ch < 2; ch++) {
      const a = tail.getChannelData(ch)
      for (let i = 0; i < a.length; i++) a[i] = (2 * this.random() - 1) * (1 - i / a.length) ** 4
    }
    this.room.buffer = tail
    const wet = c.createGain()
    wet.gain.value = 0.17
    this.room.connect(wet)
    wet.connect(fx)
    const out = (gain: GainNode, pan: StereoPannerNode) => {
      gain.connect(pan)
      pan.connect(fx)
      pan.connect(this.room)
    }
    this.train = c.createStereoPanner()
    this.stove = c.createStereoPanner()
    this.fireBus = c.createGain()
    this.trainBus = c.createGain()
    this.trainBus.gain.value = 0.36
    this.fireBus.gain.value = 0.13
    out(this.trainBus, this.train)
    out(this.fireBus, this.stove)
    this.bed = c.createBuffer(1, Math.round(c.sampleRate * 4.1), c.sampleRate)
    const samples = this.bed.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = this.random() * 2 - 1
    this.ambience = this.noise(this.fx, 285, 0.063, 0, 0, 0, 0.74, 'lowpass')
    this.noise(this.fx, 568, 0.011, 0, 0, 0, 0.74, 'bandpass')
    this.noise(this.fireBus, 740, 0.071, 0, 0, 0, 0.65, 'lowpass')
    this.trainHiss = this.noise(this.trainBus, 1860, 0.015, 0, 0, 0, 0.78, 'bandpass')
    this.rolling = c.createGain()
    this.rolling.gain.value = 0
    this.rolling.connect(this.trainBus)
    this.apply()
    void this.loadEffects(c)
  }
  apply() {
    const c = this.ctx
    if (!c) return
    ramp(this.fx.gain, this.prefs.sounds ? this.prefs.soundVolume * 0.89 : 0, c)
    ramp(this.music.gain, this.prefs.music ? this.prefs.musicVolume * 1.64 * this.showVolume : 0, c, 0.19)
  }
  private noise(
    bus: AudioNode,
    freq: number,
    volume: number,
    dur: number,
    delay = 0,
    attack = 0.009,
    q = 1,
    type: BiquadFilterType = 'bandpass',
  ) {
    const c = this.ctx!,
      s = c.createBufferSource(),
      f = c.createBiquadFilter(),
      g = c.createGain()
    s.buffer = this.bed
    s.loop = true
    f.type = type
    f.frequency.value = freq
    f.Q.value = q
    const at = c.currentTime + delay
    if (dur > 0) {
      g.gain.setValueAtTime(0.00001, at)
      g.gain.linearRampToValueAtTime(volume, at + attack)
      g.gain.exponentialRampToValueAtTime(0.00001, at + dur)
    } else g.gain.value = volume
    s.connect(f)
    f.connect(g)
    g.connect(bus)
    s.start(at, this.random() * 3.3)
    if (dur > 0) s.stop(at + dur + 0.012)
    return g
  }
  private tone(
    bus: AudioNode,
    pitch: number,
    endPitch: number,
    volume: number,
    dur: number,
    delay = 0,
    attack = 0.005,
  ) {
    const c = this.ctx!,
      o = c.createOscillator(),
      g = c.createGain()
    const at = c.currentTime + delay
    o.frequency.setValueAtTime(pitch, at)
    o.frequency.exponentialRampToValueAtTime(endPitch, at + dur)
    g.gain.setValueAtTime(0.00001, at)
    g.gain.linearRampToValueAtTime(volume, at + attack)
    g.gain.exponentialRampToValueAtTime(0.00001, at + dur)
    o.connect(g)
    g.connect(bus)
    o.start(at)
    o.stop(at + dur + 0.03)
  }
  private spot(pan: number) {
    const p = this.ctx!.createStereoPanner()
    p.pan.value = Math.max(-1, Math.min(1, pan))
    p.connect(this.fx)
    p.connect(this.room)
    return p
  }
  private bell(f: number, gain: number, pan: number, delay = 0) {
    if (!this.ctx || !this.prefs.sounds) return
    const p = this.spot(pan)
    for (const [ratio, amplitude, ring] of [
      [1, 0.12, 2.17],
      [2.007, 0.038, 1.22],
      [2.71, 0.027, 0.96],
      [4.181, 0.012, 0.97],
      [5.35, 0.012, 0.45],
    ]) {
      this.tone(p, ratio * f, ratio * f * 0.999, gain * amplitude, ring, delay)
    }
    this.noise(p, 3700, gain * 0.051, 0.071, delay)
  }
  place(point: Vector3) {
    this.bell(
      1143 + this.random() * 148,
      0.41,
      this.relative.copy(point).sub(this.distance).normalize().dot(this.right) * 0.67,
    )
  }
  chime(at: Vector3) {
    const pan = this.relative.copy(at).sub(this.distance).normalize().dot(this.right)
    this.bell(432, 0.69, pan)
    this.bell(432, 0.51, pan, 0.826)
  }
  whistle() {
    const c = this.ctx
    if (!c || !this.prefs.sounds) return
    const b = this.trainBus
    if (this.play('whistle', b, 0.86, 0.996 + this.random() * 0.023)) return
    for (const [delay, duration] of [
      [0, 0.78],
      [0.94, 0.37],
    ]) {
      const tt = c.currentTime + delay
      for (const [hz, amp] of [
        [443, 0.153],
        [549, 0.099],
        [670, 0.069],
        [893, 0.024],
        [1326, 0.009],
      ]) {
        const g = c.createGain(),
          o = c.createOscillator()
        o.frequency.setValueAtTime(hz * 0.84, tt)
        o.frequency.exponentialRampToValueAtTime(hz, tt + 0.11)
        o.frequency.linearRampToValueAtTime(hz * 1.015, tt + duration * 0.72)
        o.frequency.exponentialRampToValueAtTime(hz * 0.91, tt + duration)
        g.gain.setValueAtTime(0, tt)
        g.gain.linearRampToValueAtTime(amp, tt + 0.09)
        g.gain.linearRampToValueAtTime(amp * 0.83, tt + duration * 0.76)
        g.gain.exponentialRampToValueAtTime(0.00001, tt + duration + 0.095)
        o.connect(g)
        g.connect(b)
        o.start(tt)
        o.stop(tt + duration + 0.14)
      }
      this.noise(b, 2260, 0.21, duration + 0.31, delay, 0.065)
    }
  }
  cue(name: Cue, x = 0) {
    if (!this.ctx || !this.prefs.sounds) return
    if (name === 'whistle') {
      this.whistle()
      return
    }
    if (name === 'burst') {
      const p = this.spot(x / 20)
      const hit = this.play('firework', p, 0.34 + this.random() * 0.17, 0.79 + this.random() * 0.53)
      this.noise(p, 179 + this.random() * 85, hit ? 0.25 : 0.54, 2.12, 0.012, 0.044, 0.8, 'lowpass')
      this.noise(p, 1540, hit ? 0.087 : 0.16, 0.43, 0, 0.005)
      this.tone(p, 82 + this.random() * 24, 36, hit ? 0.055 : 0.099, 1.24)
      for (let k = 0; k < 9; k++)
        this.noise(
          p,
          2200 + this.random() * 4120,
          0.018 + this.random() * 0.046,
          0.07 + this.random() * 0.16,
          0.15 + this.random() * 0.79,
        )
    } else if (name === 'lift') {
      const p = this.spot(x / 21)
      this.noise(p, 1260 + this.random() * 712, 0.045, 0.76, 0, 0.27)
      this.noise(p, 3760, 0.018, 0.59, 0.12, 0.14)
    } else {
      this.bell(name === 'star' ? 922 : 731, name === 'star' ? 0.6 : 0.33, 0)
      for (let j = 0; j < 8; j++)
        this.bell(1280 + this.random() * 1940, 0.069, (this.random() - 0.5) * 1.54, this.random() * 0.81)
    }
  }
  update(camera: Camera, trainPos: Vector3, speed: number, dt: number, time: number, showTime: number) {
    const c = this.ctx
    if (!c || c.state !== 'running') return
    const height = showTime >= 0 && showTime < 26 ? 1.25 : 1
    if (height !== this.showVolume) {
      this.showVolume = height
      this.apply()
    }
    if (!this.prefs.sounds) return
    this.distance.copy(camera.position)
    this.right.setFromMatrixColumn(camera.matrixWorld, 0)
    const n = c.currentTime
    if (n - this.previousUpdate > 0.063) {
      this.previousUpdate = n
      for (const [q, g, p, loss] of [
        [trainPos, this.trainBus, this.train, 10],
        [fireplace, this.fireBus, this.stove, 5.2],
      ] as const) {
        const v = this.relative.copy(q).sub(camera.position)
        ramp(g.gain, Math.min(1.1, loss / (loss * 0.44 + v.length())), c)
        ramp(p.pan, v.normalize().dot(this.right) * 0.86, c)
      }
      ramp(this.ambience.gain, 0.067 + 0.025 * Math.sin(0.34 * time) + 0.012 * Math.sin(time * 1.51), c, 0.32)
      ramp(this.trainHiss.gain, 0.011 + 0.01 * speed, c, 0.21)
      if (this.wheels) {
        // Four exhaust beats per revolution of a 0.268 unit driving wheel.
        // The steady-speed recording has three beats per second.
        ramp(this.wheels.playbackRate, Math.max(0.35, (4 * speed) / (3 * 2 * Math.PI * 0.268)), c, 0.064)
        ramp(this.rolling.gain, Math.min(0.52, (showTime >= 0 ? 0.205 : 0.266) * speed), c, 0.064)
      }
    }
    this.beat += dt * speed
    if (this.beat > 0.474) {
      this.beat %= 0.474
      this.side = 1 - this.side
      const v = Math.min(1, speed * 0.95) * (this.wheels ? 0.21 : 1)
      this.noise(this.trainBus, 731 + this.random() * 124, 0.13 * v, 0.36, 0.02, 0.042, 0.6, 'lowpass')
      this.noise(this.trainBus, 2045, 0.073 * v, 0.124, 0.03, 0.009)
      this.tone(this.trainBus, this.side ? 156 : 176, 93, 0.051 * v, 0.123, 0.064)
      this.noise(this.trainBus, 1359, 0.054 * v, 0.09, 0.11)
    }
    this.pop -= dt
    this.nextBell -= dt
    if (this.pop <= 0) {
      this.pop = 0.042 + this.random() ** 2 * 0.53
      if (!this.samples.fireplace)
        this.noise(
          this.fireBus,
          1300 + this.random() * 4470,
          0.16 + this.random() * 0.21,
          0.043 + this.random() * 0.18,
          0,
          0.002,
          0.52,
        )
    }
    if (this.nextBell < 0 && showTime < 0) {
      this.nextBell = 18 + this.random() * 22
      this.bell(866, 0.12, this.relative.copy(origin).sub(camera.position).normalize().dot(this.right))
    }
  }
  pause() {
    if (this.ctx?.state === 'running') void this.ctx.suspend()
  }
  resume() {
    const ctx = this.ctx
    if (ctx && ctx.state !== 'running' && ctx.state !== 'closed') void ctx.resume().catch(() => {})
  }
  dispose() {
    this.recording?.stop()
    this.master?.disconnect()
    void this.ctx?.close()
  }
}
