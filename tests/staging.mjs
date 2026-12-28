/** Measure the visible contribution of the train at the staging cue, from
 * arbitrary positions on the line. Hold the townspeople and weather still. */
import assert from 'node:assert/strict'
export default async function ({ page, wait, capture, api }) {
  await wait(880)
  await api('visibility', true)
  await page.keyboard.press('h')
  await wait(540)
  await api('lightUp')
  await api('advance', 4.13)
  for (const [width, height] of [
    [960, 540],
    [720, 540],
    [375, 812],
    [1260, 540],
  ]) {
    await page.setViewportSize({ width, height })
    await wait(80)
    const result = await page.evaluate(() => {
      const w = window.wonderland,
        { train } = w.rides
      const gl = w.optics.renderer.getContext()
      w.setQuality(1, false)
      w.update(0)
      const frame = (t) => {
        train.s = t
        train.pose()
        w.render()
        const p = new Uint8Array(gl.drawingBufferWidth * gl.drawingBufferHeight * 4)
        gl.readPixels(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight, gl.RGBA, gl.UNSIGNED_BYTE, p)
        return p
      }
      const at = frame(-13.03)
      const tests = []
      for (let s = 0; s < 87; s += 3) {
        const before = frame(s)
        let pixels = 0,
          major = 0,
          left = 1,
          right = 0,
          low = 1,
          high = 0
        for (let i = 0; i < before.length; i += 4) {
          const d =
            Math.abs(before[i] - at[i]) + Math.abs(before[i + 1] - at[i + 1]) + Math.abs(before[i + 2] - at[i + 2])
          if (d > 28) {
            pixels++
            const x = ((i / 4) % gl.drawingBufferWidth) / gl.drawingBufferWidth,
              y = 1 - Math.floor(i / 4 / gl.drawingBufferWidth) / gl.drawingBufferHeight
            left = Math.min(x, left)
            right = Math.max(x, right)
            low = Math.min(y, low)
            high = Math.max(y, high)
          }
          if (d > 95) major++
        }
        tests.push({
          s,
          pixels,
          bounds: [left, right, low, high].map((t) => +t.toFixed(2)),
          pct: Math.round((pixels * 40000) / at.length) / 100,
          strong: Math.round((major * 40000) / at.length) / 100,
        })
      }
      tests.sort((a, b) => b.pixels - a.pixels)
      frame(tests[0].s)
      return tests.slice(0, 3)
    })
    console.log('Stage', width, JSON.stringify(result))
    await capture('before-' + width)
    await page.evaluate(() => {
      const w = window.wonderland,
        t = w.rides.train
      t.s = -13.03
      t.pose()
      w.render()
    })
    await capture('after-' + width)
    assert.ok(result[0].pct < 0.05 && result[0].strong < 0.01, 'Rail traffic should be out of frame at staging cue')
  }
}
