/** User-drag orbit, sampled at 60Hz for changes of heading and vertical speed. */
import assert from 'node:assert/strict'
export default async function ({ api, page }) {
  await api('visibility', true)
  const rows = await page.evaluate(() => {
    const d = window.wonderland.director,
      cam = d.camera
    const q = cam.quaternion.clone()
    const rows = []
    for (const mode of ['home', 'tree', 'lake', 'square', 'market', 'station', 'aerial']) {
      d.preset(mode, true)
      d.update(0, -1)
      const y0 = cam.position.y
      let last = y0,
        peak = 0,
        step = 0,
        index = 0,
        first = 0,
        lo = last,
        hi = last,
        prior = 0,
        kick = 0
      const frames = 720
      for (let i = 0; i < frames; i++) {
        d.drag((-Math.min(innerHeight, innerWidth) * Math.PI * 2) / 3.55 / frames, 0)
        q.copy(cam.quaternion)
        d.update(1 / 60, -1)
        const angle = (cam.quaternion.angleTo(q) * 180) / Math.PI
        if (angle > peak) {
          peak = angle
          index = i
        }
        let y = cam.position.y
        const delta = y - last
        if (i === 0) first = y - y0
        kick = Math.max(kick, Math.abs(delta - prior))
        step = Math.max(step, Math.abs(delta))
        lo = Math.min(lo, y)
        hi = Math.max(hi, y)
        last = y
        prior = delta
      }
      for (let i = 0; i < 100; i++) d.update(1 / 60, -1)
      rows.push({ mode, lo, hi, index, first, peak, step, kick, end: cam.position.y - y0 })
    }
    return rows
  })
  for (const row of rows) {
    console.log(
      row.mode,
      ...['lo', 'hi', 'first', 'end', 'peak', 'step', 'kick'].map((k) => k + '=' + row[k].toFixed(3)),
    )
    assert.ok(row.peak < 1.3 && row.step < 0.32, 'An abrupt camera rise or turn')
    assert.ok(Math.abs(row.first) < 0.04 && Math.abs(row.end) < 0.05, 'Manual handoff or return drift')
  }
}
