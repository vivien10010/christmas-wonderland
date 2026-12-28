/** Sample both camera rigs along an entire circuit. */
import assert from 'node:assert/strict'
export default async function ({ api, page, capture, wait }) {
  await wait(900)
  await capture('welcome')
  await page.keyboard.press('h')
  await wait(450)
  await api('visibility', true)
  for (const mode of ['train', 'chase']) {
    await api('enter', mode)
    await api('advance', 3)
    let last = await page.evaluate(() => {
      const { track, train } = window.wonderland.rides
      return track.distance(train.s, 0)
    })
    const loop = await page.evaluate(() => window.wonderland.rides.track.length)
    for (const distance of [
      0, 4, 8, 12, 15, 18, 21, 24, 27, 29, 31, 33, 35, 38, 42, 46, 50, 54, 58, 61, 64, 69, 73, 77, 81, 85,
    ]) {
      const delta = (distance - last + loop) % loop
      await api('advance', delta / 1.35)
      last = distance
      await capture(mode + '-' + distance)
      const state = await page.evaluate(() => {
        const { camera, rides, frame } = window.wonderland
        const { track, train } = rides
        return {
          s: track.distance(train.s, 0),
          y: camera.position.y,
          cruise: train.velocity,
          lag: frame.dt,
          count: train.train.length,
          spans: train.train.slice(1).map((car, i) => car.center.distanceTo(train.train[i].center)),
        }
      })
      assert.equal(state.count, 5)
      assert.ok(Math.abs(state.cruise - 1.35) < 0.001)
      const error = Math.abs(((state.s - distance + 1.5 * loop) % loop) - 0.5 * loop)
      assert.ok(error < 0.7, 'Car deviates from analytic path')
      assert.ok(state.y > 0.5 && state.y < 8, 'Camera height')
      assert.ok(
        state.spans.every((g) => g > 2 && g < 2.54),
        'Coupler separation',
      )
    }
  }
  await api('exit')
  await api('advance', 2.45)
  await capture('exit')
}
