import assert from 'node:assert/strict'
export default async function ({ capture, api, page, wait }) {
  await wait(890)
  await page.keyboard.press('h')
  await wait(490)
  for (const key of ['market', 'square', 'lake', 'station', 'aerial']) {
    await api('preset', key)
    await api('advance', 2.45)
    await capture(key)
  }
  for (const k of ['home', 'tree']) {
    await api('preset', k)
    await api('advance', 2.3)
    const rotate = async () =>
      page.evaluate(() =>
        window.wonderland.director.drag((-Math.min(innerWidth, innerHeight) * Math.PI) / 6 / 3.55, 0),
      )
    for (let i = 0; i < 12; i++) {
      const { camera } = await api('info')
      assert.ok(camera.every(Number.isFinite))
      await capture(k + '-' + i)
      await rotate()
      await api('advance', 0.85)
    }
  }
}
