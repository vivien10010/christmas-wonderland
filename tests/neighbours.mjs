import assert from 'node:assert/strict'
export default async function ({ page, capture, api, wait }) {
  const tap = async (x, y, z) => {
    const q = await page.evaluate(
      ([x, y, z]) => {
        const w = window.wonderland
        const p = w.camera.position.clone().set(x, y, z).project(w.camera)
        return [(1 + p.x) * innerWidth * 0.5, (1 - p.y) * innerHeight * 0.5]
      },
      [x, y, z],
    )
    await page.mouse.click(...q)
  }
  await wait(880)
  await tap(-4.193, 1.16, 5.372)
  await wait(460)
  assert.equal(await page.locator('#hud').getAttribute('data-panel'), 'card')
  await capture('mail')
  await page.keyboard.press('Escape')
  for (const [kind, x, y, z] of [
    ['clock', -9.17, 5.816, -3.09],
    ['snowman', -5.34, 1.58, 4.91],
    ['deer', 8.18, 0.96, 5.36],
  ]) {
    await tap(x, y, z)
    await wait(kind === 'deer' ? 790 : 287)
    await capture(kind)
    const signal = await page.evaluate((k) => window.wonderland.village.life.touched[k], kind)
    console.log(kind, signal)
    assert.ok(signal > 0)
  }
  await api('preset', 'market')
  await api('advance', 2.64)
  await wait(540)
  await tap(-5.34, 1.58, 4.91)
  await wait(300)
  await capture('hat')
}
