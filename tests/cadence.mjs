/** Separate frame scheduling, JS update/submit and actual GPU backlog.
 * All phases share the same page and WebGL context. No blocking readback. */
import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
export default async function ({ page, api, directory, wait }) {
  await wait(1150)
  await api('visibility', true)
  const phases = process.argv.includes('--short') ? ['high'] : ['idle', 'high', 'small', 'high']
  const report = await page.evaluate(async (phases) => {
    const w = window.wonderland,
      gl = w.optics.renderer.getContext()
    const data = []
    for (const phase of phases) {
      const raw = []
      if (phase === 'small') {
        w.optics.resize(720, 450, 0)
        w.frame.quality = 0
      }
      if (phase === 'high') w.setQuality(2, false)
      let sync = null
      await new Promise((resolve) => {
        let last, start
        const sample = (t) => {
          if (!start) {
            start = t
            last = t
          }
          const ms = t - last
          last = t
          const now = performance.now()
          const queued = sync && gl.clientWaitSync(sync, 0, 0) === gl.TIMEOUT_EXPIRED
          if (sync) gl.deleteSync(sync)
          if (phase !== 'idle') w.update(Math.min(0.085, ms * 0.001))
          const split = performance.now()
          if (phase !== 'idle') {
            w.render()
            sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
          }
          const done = performance.now()
          if (t - start > 300) raw.push([ms, split - now, done - split, t - start, queued, now - t])
          if (t - start > 13700) resolve()
          else requestAnimationFrame(sample)
        }
        requestAnimationFrame(sample)
      })
      if (sync) gl.deleteSync(sync)
      const reduce = (idx) => {
        const rows = raw.map((r) => r[idx]).sort((a, b) => a - b)
        return [0.5, 0.95, 0.99, 1].map((n) => +rows[Math.floor((rows.length - 1) * n)].toFixed(1))
      }
      const summary = {
        phase,
        count: raw.length,
        fps: +(raw.length / 13.4).toFixed(1),
        interval: reduce(0),
        update: reduce(1),
        submit: reduce(2),
        delay: reduce(5),
        queued: raw.filter((r) => r[4]).length,
        slow: raw.filter((r) => r[0] > 49).length,
        buckets: Array.from(
          { length: 13 },
          (_, i) => raw.filter((r) => Math.floor((r[3] - 300) / 1e3) === i).length,
        ),
      }
      console.log('Frame cadence', JSON.stringify(summary))
      data.push({ summary, raw })
    }
    return data
  }, phases)
  for (const { summary } of report) console.log('Report ' + JSON.stringify(summary))
  await writeFile(resolve(directory, 'times.json'), JSON.stringify(report))
  assert.ok(report.every((r) => r.summary.count > 80))
}
