/** Measure the automatic show without pixel readback or control polling during play. */
import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
export default async function ({ page, wait, directory, width, height }) {
  await wait(1360)
  await page.mouse.click(25, height * 0.47)
  await page.waitForFunction(() => window.wonderland.sound.scoreLoaded)
  await wait(1200)
  const rows = await page.evaluate(async () => {
    const w = window.wonderland
    const frames = [],
      tick = w.onFrame
    const run = new Promise((resolve) => {
      let previous = performance.now()
      w.onFrame = () => {
        tick()
        const now = performance.now()
        if (w.frame.showTime >= 0) frames.push([w.frame.showTime, now - previous, w.frame.dt * 1000, w.level])
        previous = now
        if (w.frame.showTime >= 26) {
          w.onFrame = tick
          resolve(frames)
        }
      }
    })
    document.querySelector('.light-up').click()
    return await run
  })
  const summarize = (from, to) => {
    const delta = rows
      .filter(([t]) => t >= from && t < to)
      .map((f) => f[1])
      .sort((a, b) => a - b)
    const mean = delta.reduce((a, b) => a + b, 0) / delta.length
    const dec = (t) => Math.round(10 * t) / 10
    return {
      count: delta.length,
      fps: dec(1000 / mean),
      p50: dec(delta[Math.floor(delta.length * 0.5)]),
      p95: dec(delta[Math.floor(delta.length * 0.95)]),
      max: dec(delta.at(-1)),
      hiccups: delta.filter((t) => t > 50).length,
    }
  }
  const stats = await page.evaluate(() => window.wonderland.info())
  const result = {
    width,
    height,
    quality: stats.quality,
    buffer: stats.size,
    summary: summarize(0.15, 26),
    dolly: summarize(0.15, 7),
    spiral: summarize(7, 12.8),
    whistle: summarize(12.8, 17.25),
    fireworks: summarize(17.25, 26),
  }
  console.log('Report ' + JSON.stringify(result))
  await writeFile(resolve(directory, 'pacing.json'), JSON.stringify({ result, rows }))
  assert.ok(stats.show >= 26 && rows.length >= 150)
  await page.keyboard.press('Escape')
}
