/** The performance controller may change framebuffers but never the camera,
 * decoration model, editor, weather, selected quality or photo resolution. */
import assert from 'node:assert/strict'
export default async function ({ page, api, wait, capture }) {
  await wait(1150)
  await api('visibility', true)
  await api('setQuality', 2, false)
  await api('advance', 1.95)
  const load = async (fps, seconds) =>
    page.evaluate(
      ([fps, seconds]) => {
        const w = window.wonderland
        w.tick = Math.max(w.tick, 5)
        for (let i = 0; i < Math.ceil(seconds * fps); i++) w.trackRate(1 / fps)
        w.update(0)
        w.render()
        return {
          ratio: w.adaptive,
          size: w.info().size,
          msaa: w.optics.sceneBuffer.samples,
          eye: w.camera.position.toArray(),
          turn: w.camera.quaternion.toArray(),
          mode: w.director.mode,
          transition: w.director.transition?.elapsed,
          quality: w.frame.quality,
          projection: w.camera.projectionMatrix.toArray(),
          tree: w.tree.count,
        }
      },
      [fps, seconds],
    )
  await api('preset', 'lake')
  await api('advance', 0.71)
  const first = await load(60, 1)
  assert.ok(first.transition !== undefined)
  await load(8, 0.1)
  const lone = await load(60, 1)
  assert.equal(lone.ratio, 1)
  const stressed = await load(21, 1.8)
  assert.ok(stressed.ratio < 0.85)
  assert.equal(stressed.msaa, 0)
  assert.equal(stressed.quality, 2)
  for (const field of ['eye', 'turn', 'mode', 'projection', 'transition', 'tree'])
    assert.deepEqual(first[field], stressed[field], field)
  await api('advance', 2)
  await capture('pond')
  await api('preset', 'home')
  await api('advance', 3.5)
  await capture('adaptive')
  const photo = await page.evaluate(() => {
    const w = window.wonderland,
      pic = w.still(2200, 1375)
    return [pic.width, pic.height, w.optics.sceneBuffer.samples]
  })
  assert.deepEqual(photo, [2200, 1375, 0])
  const temporary = await load(60, 4)
  assert.equal(temporary.ratio, stressed.ratio)
  const recovered = await load(60, 35)
  assert.equal(recovered.ratio, 1)
  assert.equal(recovered.msaa, first.msaa)
  await capture('recovered')
  await api('lightUp')
  await api('advance', 4.08)
  const show = await load(60, 0.7)
  const dark = await load(19, 2)
  assert.equal(dark.mode, 'show')
  assert.ok(dark.ratio < 0.85)
  for (const field of ['eye', 'projection', 'turn', 'tree']) assert.deepEqual(show[field], dark[field])
  await capture('branches')
  await api('advance', 18.27)
  await capture('fireworks')
  await page.keyboard.press('Escape')
  console.log('PASS adaptive resolution', first.size, stressed.size, recovered.size)
}
