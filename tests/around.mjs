/** Orbit the cameras at natural browsing height. Check for piercing roofs or occluded views. */
import assert from 'node:assert/strict'
export default async function ({ api, page, capture, wait }) {
  await wait(950)
  await page.keyboard.press('h')
  await wait(520)
  await api('visibility', true)
  const steps = 16
  for (const shot of ['market', 'station', 'lake', 'square']) {
    await api('preset', shot)
    await api('advance', 2.75)
    const height = []
    for (let n = 0; n < steps; n++) {
      await page.evaluate(
        (steps) =>
          window.wonderland.director.drag((-Math.min(innerHeight, innerWidth) * 2 * Math.PI) / (3.55 * steps), 0),
        steps,
      )
      await api('advance', 0.79)
      const frame = await api('info')
      assert.equal(frame.mode, 'free')
      assert.ok(frame.camera.every(Number.isFinite))
      height.push(+frame.camera[1].toFixed(2))
      await capture(shot + '-' + n)
    }
    console.log(shot, height)
    assert.ok(Math.max(...height) > 7.8 && Math.min(...height) < 4, 'No lift or return')
  }
}
