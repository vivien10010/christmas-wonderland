import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
export default async function ({ page, api, wait, directory, width, height }) {
  const initial = await api('info')
  const hardware = await page.evaluate(() => {
    const gl = window.wonderland.optics.renderer.getContext(),
      ext = gl.getExtension('WEBGL_debug_renderer_info')
    return {
      renderer: gl.getParameter(ext?.UNMASKED_RENDERER_WEBGL || gl.RENDERER),
      client: [innerWidth, innerHeight],
      dpr: devicePixelRatio,
      engine: navigator.userAgent.match(/(Chrome|Chromium)\/[\d.]+/)?.[0],
      hdr: window.wonderland.optics.hdr,
      mode: location.protocol === 'file:' ? 'offline' : 'served',
    }
  })
  const output = { hardware, readyMs: initial.cpuStart, bench: [] }
  // Measure the RAF interval separately from image readback, with the full dock
  // visible, music and moving traffic and snow. Stay still on the initial shot.
  await wait(905)
  await page.mouse.click(21, height * 0.53)
  await page.waitForFunction(() => window.wonderland.sound.scoreLoaded)
  for (const quality of [2, 0, 1, 3]) {
    await api('setQuality', quality, false)
    await wait(2180)
    const r = await page.evaluate(async () => {
      const w = window.wonderland,
        timestamps = []
      const end = new Promise((resolve) => {
        function frame(now) {
          timestamps.push(now)
          if (now - timestamps[0] >= 6000) resolve()
          else requestAnimationFrame(frame)
        }
        requestAnimationFrame(frame)
      })
      await end
      const times = timestamps
        .slice(1)
        .map((t, i) => t - timestamps[i])
        .sort((a, b) => a - b)
      const one = (n) => Math.round(n * 10) / 10
      const info = w.info()
      return {
        quality: info.quality,
        size: info.size,
        msaa: w.optics.sceneBuffer.samples,
        frames: times.length,
        fps: one((1000 * times.length) / (timestamps.at(-1) - timestamps[0])),
        p50ms: one(times[Math.floor(times.length * 0.5)]),
        p95ms: one(times[Math.floor(times.length * 0.95)]),
        maxMs: one(times.at(-1)),
        slowFrames: times.filter((t) => t >= 50).length,
        calls: info.stats.calls,
        triangles: info.stats.triangles,
        points: info.stats.points,
        geometries: info.memory.geometries,
        textures: info.memory.textures,
        programs: w.optics.renderer.info.programs.length,
        audio: info.audio,
      }
    })
    console.log('Bench', JSON.stringify(r))
    assert.equal(r.quality, quality)
    assert.ok(r.frames > 25 && r.calls > 24 && r.triangles > 200000)
    assert.deepEqual(r.audio, [true, true, ''])
    output.bench.push(r)
  }
  await writeFile(resolve(directory, 'data.json'), JSON.stringify(output, null, 2) + '\n')
}
