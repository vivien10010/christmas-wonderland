/** Check line fitting in the real opening, finale and exported print. */
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
export default async function ({ api, page, wait, capture, directory }) {
  const hit = async (id) =>
    page
      .locator('[data-act="' + id + '"]:visible')
      .first()
      .click({ timeout: 5200 })
  const name = '在远方数着雪花的你和身边所有可爱的朋友们✨'
  const message =
    '走过灯火温柔的长街，看雪落在屋顶，听见小火车的汽笛。\n愿你想念的每一个人都平安，回家的每一步都有星光相伴。\nMerry Christmas!'
  const print = async (tag) => {
    const projection = () => page.evaluate(() => window.wonderland.camera.projectionMatrix.toArray())
    const before = await projection()
    const waitFile = page.waitForEvent('download', { timeout: 18000 })
    await hit('save-card')
    const dl = await waitFile
    await dl.saveAs(resolve(directory, tag + '.png'))
    await wait(250)
    if (tag !== 'plain') assert.deepEqual(await projection(), before)
  }
  await wait(1000)
  await hit('panel:card')
  await page.fill('#sender', name)
  await page.fill('#wish', message)
  const expected = await page.inputValue('#wish')
  await wait(480)
  await capture('letter')
  await print('plain')
  await hit('light')
  await api('advance', 26.2)
  await wait(690)
  assert.equal(await page.locator('.dedication p').textContent(), expected.trim())
  assert.ok((await page.locator('.recipient').textContent()).includes(name))
  await api('visibility', true)
  for (const [width, height] of [
    [320, 568],
    [393, 852],
    [680, 905],
    [768, 1024],
    [568, 320],
    [844, 390],
    [1024, 768],
    [1440, 900],
    [2560, 1080],
  ]) {
    await page.setViewportSize({ width, height })
    await wait(280)
    await api('advance', 0.0667)
    const bounds = await page.evaluate(() => {
      const d = document.querySelector('.dedication'),
        p = d.querySelector('p')
      const box = d.getBoundingClientRect(),
        font = (parseFloat(getComputedStyle(p).fontSize) * box.height) / d.offsetHeight
      return { x: box.x, y: box.y, bottom: box.bottom / innerHeight, font: +font.toFixed(2), max: box.right }
    })
    await capture('wish-' + width)
    console.log('Type', width, bounds)
    assert.ok(bounds.font >= 10.25, 'dedication should remain large enough to read')
    assert.ok(bounds.x >= -1 && bounds.max <= width + 1 && bounds.bottom < 0.38)
    if ([320, 768, 844, 1440].includes(width)) await print('photo-' + width)
  }
}
