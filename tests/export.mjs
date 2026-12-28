import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { readFile } from 'node:fs/promises'

export default async function ({ capture, page, api, wait, directory, width, height }) {
  const click = async (id) =>
    page
      .locator('[data-act="' + id + '"]:visible')
      .first()
      .click({ timeout: 4500 })
  const get = async (id, filename) => {
    const ready = page.waitForEvent('download', { timeout: 31000 })
    await click(id)
    const dl = await ready,
      path = resolve(directory, filename + '.png')
    await dl.saveAs(path)
    const file = await readFile(path)
    const w = file.readUInt32BE(16),
      h = file.readUInt32BE(20)
    console.log('Downloaded', dl.suggestedFilename(), file.length, w, h)
    assert.ok(Math.max(w, h) >= 2250 && file.length > 105000)
    assert.ok(Math.abs(w / h - width / height) < 0.002)
    await wait(180)
  }
  await wait(990)
  await capture('welcome')
  await click('panel:camera')
  await get('save-photo', 'photo')
  await click('panel:card')
  await page.fill('#sender', '小雪')
  await page.fill('#wish', '愿我们每一个想念的人，都能在灯火里重逢。')
  await capture('writing')
  await get('save-card', 'card')
  await page.waitForFunction(() => window.wonderland.sound.scoreLoaded, undefined, { timeout: 6000 })
  assert.ok((await api('info')).audio[0])
  await click('panel:card')
  await click('panel:decorate')
  await click('clear')
  await click('save')
  await wait(450)
  assert.equal((await api('info')).objects, 0)
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => window.wonderland?.ready)
  await wait(940)
  assert.equal((await api('info')).objects, 0)
  await capture('restored')
  await click('panel:decorate')
  await click('shuffle')
  await click('close')
  await api('advance', 2)
  await click('panel:card')
  assert.equal(await page.inputValue('#sender'), '小雪')
  assert.equal(await page.inputValue('#wish'), '愿我们每一个想念的人，都能在灯火里重逢。')
  await click('light')
  await api('advance', 26.5)
  await wait(640)
  await capture('end')
  await get('save-card', 'end-card')
  await click('show-exit')
  await wait(1200)
  await capture('return')
}
