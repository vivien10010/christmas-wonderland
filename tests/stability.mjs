import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
export default async function ({ page, api, directory, wait, capture }) {
  await wait(800)
  const button = (id) => page.locator('[data-act="' + id + '"]:visible').first()
  const click = async (id) => button(id).click({ timeout: 4200 })
  await click('panel:decorate')
  await api('advance', 2.45)
  await wait(420)
  await api('visibility', true)
  const info = () =>
    page.evaluate(() => {
      const { renderer } = window.wonderland.optics
      return {
        ...renderer.info.memory,
        programs: renderer.info.programs.length,
        contextLost: renderer.getContext().isContextLost(),
      }
    })
  const data = []
  for (let i = 0; i < 7; i++) {
    const result = await page.evaluate((i) => {
      const w = window.wonderland,
        t = w.tree
      for (const q of [1, 0, 2, 3, 2]) {
        w.setQuality(q, false)
        t.randomize()
        w.advance(0.035)
        t.clear()
        w.advance(0.035)
        t.undo()
        w.advance(0.035)
        t.redo()
        w.advance(0.035)
        t.undo()
        t.setLights(['warm', 'rainbow', 'ice', 'rose'][(q + i) % 4], 'chase')
        w.advance(0.016)
      }
      t.clear()
      w.advance(0.061)
      const sample = w.still(768, 480)
      return [t.count, t.history.length, sample.width, sample.height]
    }, i)
    assert.equal(result[0], 0)
    assert.ok(result[1] <= 81)
    assert.deepEqual(result.slice(2), [768, 480])
    await click('shuffle')
    await click('close')
    await click('panel:decorate')
    await api('advance', 3)
    await click('clear')
    await api('advance', 0.33)
    data.push(await info())
    console.log('Resource test', i, data[i])
  }
  assert.equal(data.at(-1).contextLost, false)
  for (const key of ['geometries', 'textures', 'programs']) {
    assert.ok(data.at(-1)[key] <= data[2][key] + 2, 'Unbounded resource count for ' + key)
  }
  await click('undo')
  await api('advance', 2.5)
  await capture('after')
  await writeFile(resolve(directory, 'memory.json'), JSON.stringify(data, null, 2) + '\n')
}
