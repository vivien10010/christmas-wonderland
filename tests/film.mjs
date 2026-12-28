/** Render the production show one real WebGL frame at a time. Supply FFmpeg on PATH.
 * The browser provides the final canvas, lighting, traffic, text and particle effects.
 * Run tests/score via the review harness first to collect the music + effects bus. */
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { once } from 'node:events'
import assert from 'node:assert/strict'

export default async function ({ page, ctx, wait, directory, width, height }) {
  const input = resolve('.review/score/show.wav')
  assert.ok(existsSync(input), 'Record the post-compressor bus first with node scripts/review.mjs score')
  const { origin } = JSON.parse(await readFile(resolve('.review/score/timing.json'), 'utf8'))
  const local = resolve('node_modules/@ffmpeg-installer/darwin-arm64/ffmpeg')
  const ffmpeg = process.env.FFMPEG_PATH || (existsSync(local) ? local : 'ffmpeg')
  const sample = process.argv.includes('--sample')
  const target = resolve(directory, 'Christmas-Wonderland.mp4')
  const frames = sample ? 150 : 1800
  const filter = 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p'
  const params = [
    '-loglevel',
    'error',
    '-y',
    '-f',
    'image2pipe',
    '-framerate',
    '60',
    '-vcodec',
    'png',
    '-i',
    'pipe:0',
    '-i',
    input,
    '-map',
    '0:v',
    '-map',
    '1:a',
    '-vf',
    filter,
    '-af',
    'volume=8.15dB,alimiter=limit=0.81:attack=5:release=65:level=false,afade=t=in:d=0.39,afade=t=out:st=27.67:d=2.28',
    '-t',
    String(frames / 60),
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '18.15',
    '-threads',
    '5',
    '-g',
    '120',
    '-color_primaries',
    'bt709',
    '-color_trc',
    'bt709',
    '-colorspace',
    'bt709',
    '-c:a',
    'aac',
    '-b:a',
    '224k',
    '-movflags',
    '+faststart',
    '-metadata',
    'title=Christmas Wonderland',
    '-metadata',
    'comment=Real-time 3D, rendered in WebGL 2',
    target,
  ]
  const video = spawn(ffmpeg, params, { stdio: ['pipe', 'ignore', 'inherit'] })
  const closed = once(video, 'close')
  video.stdin.on('error', (err) => console.error('Encoder:', err.message))
  await page.addStyleTag({
    content: `
   #hud .corner,#hud .show-actions,#hud .ending,#hud .progress,#hud .dock,#intro,#hud::before{display:none!important}
   #hud .header,#hud.performing .header{visibility:visible;opacity:var(--fade,1);translate:none;transition:none}
   #hud.closeup .header>.inscription{opacity:1}
   *,*::after,*::before{transition:none!important;animation:none!important}
 `,
  })
  await page.evaluate((origin) => {
    const w = window.wonderland
    w.visibility(true)
    w.setQuality(3, false)
    w.advance(Math.max(0, (origin ?? 1.5) - 1.5 - w.frame.time))
    window.drawFilmFrame = (n) => {
      if (n === 90) document.querySelector('.light-up').click()
      document.documentElement.style.setProperty('--fade', String(Math.min(1, Math.max(0, (138 - n) / 48))))
      w.advance(1 / 60)
      return w.frame.showTime
    }
  }, origin)
  await wait(500)
  const cdp = await ctx.newCDPSession(page)
  const clock = Date.now()
  try {
    for (let i = 0; i < frames; i++) {
      const time = await page.evaluate((i) => window.drawFilmFrame(i), i)
      if (i >= 90) assert.ok(Math.abs(time - (i - 89) / 60) < 0.001)
      const { data } = await cdp.send('Page.captureScreenshot', {
        format: 'png',
        fromSurface: true,
        optimizeForSpeed: true,
      })
      const buf = Buffer.from(data, 'base64')
      assert.ok(buf.readUInt32BE(16) === width && buf.readUInt32BE(20) === height)
      if (i % 90 === 0 || i === frames - 1) {
        console.log('Frame', i + 1, Math.round((Date.now() - clock) / 10) / 100, 'seconds elapsed')
        await writeFile(resolve(directory, 'still-' + i + '.png'), buf)
      }
      if (video.exitCode !== null) throw Error('FFmpeg stopped before all frames were written')
      if (!video.stdin.write(buf)) await once(video.stdin, 'drain')
    }
  } finally {
    video.stdin.end()
  }
  const [status] = await closed
  assert.equal(status, 0)
  console.log('Feature saved', target)
}
