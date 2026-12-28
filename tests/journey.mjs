import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
export default async function ({ api, page, capture, wait, directory }) {
  const hit = (id) =>
    page
      .locator('[data-act="' + id + '"]:visible')
      .first()
      .click({ timeout: 5200 })
  const at = (t) => page.waitForFunction((t) => window.wonderland.frame.showTime >= t, t, { timeout: 32000 })
  await wait(1000)
  await hit('panel:card')
  await page.fill('#sender', '北辰')
  await page.fill('#wish', '愿你在每一次落雪时，都能遇见喜欢的人。')
  await hit('light')
  await at(0.89)
  await hit('replay')
  assert.ok((await api('info')).show < 0.5)
  await at(1)
  await hit('show-exit')
  assert.equal((await api('info')).show, -1)
  await wait(1730)
  await page.evaluate(() => {
    const w = window.wonderland
    const old = w.onFrame
    window.records = []
    w.onFrame = () => {
      old()
      const f = w.frame
      if (f.showTime < 0 || f.showTime > 26.1) return
      window.records.push({
        ms: performance.now(),
        show: f.showTime,
        dt: f.dt,
        tree: f.treeLight,
        town: f.townLight,
        wheel: f.wheelLight,
        star: f.starLight,
        train: w.rides.trainVelocity,
        visible: w.sparks.shells.visible,
        eye: f.eye.toArray(),
      })
    }
  })
  await hit('light')
  for (const [sec, name] of [
    [2.92, 'midnight'],
    [5.5, 'lower'],
    [7.94, 'star'],
    [10.66, 'spiral'],
    [13.48, 'whistle'],
    [15.8, 'windows'],
    [18.56, 'fireworks'],
    [22.25, 'gold'],
    [24.46, 'note'],
    [26.64, 'finale'],
  ]) {
    await at(sec)
    await capture(name)
  }
  const data = await page.evaluate(() => window.records)
  await writeFile(resolve(directory, 'timing.json'), JSON.stringify(data))
  const near = (t) => data.find((f) => f.show >= t)
  console.log(
    'Duration',
    ((near(26).ms - data[0].ms) / 1000).toFixed(3),
    's',
    data.length,
    'frames',
    Math.round(data.length / 26),
    'fps',
  )
  assert.ok(near(2.9).town < 0.002 && near(2.9).tree < 0.002)
  assert.ok(near(5).tree > 0.2 && near(5).tree < 0.8)
  assert.ok(near(7.93).star > 1.54)
  assert.ok(near(11).wheel > 0.45 && near(11).wheel < 0.8)
  assert.ok(near(12.6).train === 0 && near(13.6).train > 0)
  assert.ok(near(15.63).town > 0.42 && near(15.63).town < 0.75)
  assert.ok(near(18.65).visible)
  assert.ok(await page.locator('.ending').isVisible())
  assert.ok((await page.locator('.recipient').textContent()).includes('北辰'))
  await hit('replay')
  await at(1.3)
  await page.keyboard.press('Escape')
  await wait(1700)
  assert.equal((await api('info')).show, -1)
  await capture('return')
}
