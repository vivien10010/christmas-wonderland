/** Capture the application's post-compressor bus, without opening a microphone
 * or a system recording device. The resulting mix belongs to the real show. */
import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
export default async function ({ page, directory, wait, capture }) {
  await wait(840)
  await page.mouse.click(38, 177)
  await page.waitForFunction(() => window.wonderland.sound.scoreLoaded, undefined, { timeout: 9000 })
  await page.waitForFunction(() => Object.keys(window.wonderland.sound.samples).length === 4, undefined, {
    timeout: 9000,
  })
  const rate = await page.evaluate(async () => {
    const w = window.wonderland
    const context = w.sound.ctx
    const module = `
    class Capture extends AudioWorkletProcessor{
      constructor(){super();this.samples=0;this.chunk=new Float32Array(16384)}
      process(channels){
        const input=channels[0]
        if(input.length<1)return true
        const left=input[0],right=input[1]||left
        for(let i=0;i<left.length;i++){
          this.chunk[this.samples++]=left[i]
          this.chunk[this.samples++]=right[i]
        }
        if(this.samples===this.chunk.length){
          this.port.postMessage({frame:currentFrame+left.length-8192,data:this.chunk},[this.chunk.buffer])
          this.samples=0
          this.chunk=new Float32Array(16384)
        }
        return true
      }
    }
    registerProcessor('winter',Capture)
   `
    await context.audioWorklet.addModule('data:text/javascript;charset=utf-8,' + encodeURIComponent(module))
    const recorder = new AudioWorkletNode(context, 'winter', { channelCount: 2, numberOfOutputs: 0 })
    const audio = (window.mix = { blocks: [], start: -1, whistle: -1, end: 0, events: [], recorder })
    const begin = w.lightUp.bind(w),
      sound = w.sound.cue.bind(w.sound)
    w.lightUp = () => {
      audio.start = context.currentTime
      audio.origin = w.frame.time
      begin()
    }
    w.sound.cue = (event, x) => {
      audio.events.push([event, context.currentTime - audio.start, x])
      if (event === 'whistle') audio.whistle = context.currentTime
      sound(event, x)
    }
    recorder.port.onmessage = (e) => {
      audio.blocks.push(e.data)
      audio.end = (e.data.frame + 8192) / context.sampleRate
    }
    w.sound.master.connect(recorder)
    return context.sampleRate
  })
  await wait(1820)
  await page.locator('.light-up').click()
  await page.waitForFunction(() => window.mix.end - window.mix.start > 28.84, null, { timeout: 39000 })
  const report = await page.evaluate(() => {
    const { blocks, start, whistle, events, recorder } = window.mix
    const { master, ctx } = window.wonderland.sound
    master.disconnect(recorder)
    const rate = ctx.sampleRate,
      first = Math.round((start - 1.5) * rate),
      frames = rate * 30
    const stereo = new Float32Array(frames * 2)
    let previous = blocks[0].frame,
      missing = 0
    for (const { data, frame } of blocks) {
      if (frame !== previous) missing += frame - previous
      previous = frame + data.length / 2
      const a = Math.max(0, first - frame),
        b = Math.min(data.length / 2, first + frames - frame)
      if (b > a) stereo.set(data.subarray(a * 2, b * 2), (frame + a - first) * 2)
    }
    window.samples = new Uint8Array(stereo.buffer)
    let peak = 0,
      power = 0
    for (const s of stereo) {
      peak = Math.max(Math.abs(s), peak)
      power += s * s
    }
    return {
      rate,
      origin: window.mix.origin,
      first,
      frames,
      missing,
      peak,
      rms: Math.sqrt(power / stereo.length),
      whistle: whistle - start,
      events,
    }
  })
  console.log('Sound', report)
  assert.ok(report.peak > 0.015 && report.rms > 0.001 && report.missing === 0)
  assert.ok(Math.abs(report.whistle - 13) < 0.125)
  for (const cue of ['star', 'start', 'lamp', 'lift', 'whistle', 'burst'])
    assert.ok(report.events.some((e) => e[0] === cue))
  const samples = []
  for (let offset = 0; offset < report.frames * 2 * 4; offset += 524288) {
    const bytes = await page.evaluate((offset) => {
      const data = window.samples.subarray(offset, offset + 524288)
      let s = ''
      for (let i = 0; i < data.length; i += 16384) s += String.fromCharCode(...data.subarray(i, i + 16384))
      return btoa(s)
    }, offset)
    samples.push(Buffer.from(bytes, 'base64'))
  }
  const buf = Buffer.concat(samples)
  const file = Buffer.alloc(44 + buf.length)
  file.write('RIFF', 0)
  file.writeUInt32LE(36 + buf.length, 4)
  file.write('WAVEfmt ', 8)
  file.writeUInt32LE(16, 16)
  file.writeUInt16LE(3, 20)
  file.writeUInt16LE(2, 22)
  file.writeUInt32LE(rate, 24)
  file.writeUInt32LE(rate * 8, 28)
  file.writeUInt16LE(8, 32)
  file.writeUInt16LE(32, 34)
  file.write('data', 36)
  file.writeUInt32LE(buf.length, 40)
  buf.copy(file, 44)
  await writeFile(resolve(directory, 'show.wav'), file)
  await writeFile(resolve(directory, 'timing.json'), JSON.stringify(report, null, 2))
  await capture('curtain')
}
