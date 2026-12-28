/** Verify return trips after orbiting behind the tree and through different stations. */
import assert from 'node:assert/strict'
export default async function ({ page, capture, wait, api }) {
  await wait(940)
  await page.keyboard.press('h')
  await wait(450)
  await api('visibility', true)
  const advance = (t) => api('advance', t)
  const sample = () =>
    page.evaluate(() => {
      const d = window.wonderland.director
      return { mode: d.mode, position: d.camera.position.toArray(), near: d.camera.near, fov: d.camera.fov }
    })
  for (const [from, to] of [
    ['tree', 'wheel'],
    ['station', 'train'],
    ['market', 'chase'],
    ['home', 'wheel'],
  ]) {
    await api('preset', from)
    await advance(2.7)
    if (from === 'tree') {
      await page.evaluate(() => window.wonderland.director.drag(-Math.min(innerWidth, innerHeight) * 0.916, 12))
      await advance(2)
    }
    const state = await sample()
    await capture(from + '-origin')
    await api('enter', to)
    await advance(0.016)
    const start = await sample()
    assert.ok(Math.abs(state.near - start.near) < 0.1, 'Near plane continuity')
    await advance(0.93)
    for (let i = 0; i < 22; i++) {
      await advance(0.1)
      if (['home', 'tree'].includes(from) || i % 2 === 0) await capture(from + '-' + i)
    }
    await advance(0.46)
    await api('exit')
    for (let i = 0; i < 27; i++) {
      await advance(0.1)
      if (from === 'home' || from === 'tree') await capture(from + '-back-' + i)
    }
    await advance(1.3)
    const final = await sample()
    console.log('Return', from, to, state, final)
    assert.equal(state.mode, final.mode)
    assert.ok(final.position.every((x, i) => Math.abs(x - state.position[i]) < 0.002))
    assert.ok(Math.abs(final.fov - state.fov) < 0.001)
    assert.ok(Math.abs(final.near - state.near) < 0.001)
    await capture(from + '-return')
  }
}
