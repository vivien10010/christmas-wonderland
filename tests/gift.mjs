import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { readFile } from 'node:fs/promises'
export default async function ({ api, ctx, page, capture, wait, directory }) {
  const hit = (id) =>
    page
      .locator('[data-act="' + id + '"]:visible')
      .first()
      .click({ timeout: 3900 })
  const data = () =>
    page.evaluate(() => {
      const w = window.wonderland
      const { name, wish, snowfall, wind, brightness, bloom, aurora } = w.prefs
      return { name, wish, snowfall, wind, brightness, bloom, aurora, model: w.tree.snapshot() }
    })
  const wrap = async (n) => {
    const save = page.waitForEvent('download', { timeout: 8200 })
    await hit('postcard')
    const file = await save
    assert.ok(file.suggestedFilename().endsWith('.html'))
    const dest = resolve(directory, n + '.html')
    await file.saveAs(dest)
    const html = await readFile(dest, 'utf8')
    assert.ok(html.length > 2000000 && html.includes('data:audio/mpeg;base64,'))
    assert.ok(!html.includes('有一条小路'))
    console.log('Gift HTML', n, html.length, 'bytes')
    await ctx.setOffline(true)
    await page.goto(pathToFileURL(dest).href, { waitUntil: 'domcontentloaded' })
    await page.waitForFunction(() => !!window.wonderland?.ready, null, { timeout: 9200 })
    await wait(925)
  }
  await wait(910)
  await hit('panel:decorate')
  await hit('shuffle')
  await hit('panel:lights')
  await hit('color:ice')
  await hit('panel:snow')
  await hit('snow:3')
  await hit('panel:card')
  await page.fill('#sender', '小雪 & 阿星')
  await page.fill('#wish', '愿每一盏归家的灯下，都有一条小路，通往你想念的人。')
  await wait(480)
  await capture('card')
  const plan = await data()
  await wrap('gift')
  assert.deepEqual(await data(), plan)
  await capture('inbox')
  await hit('light')
  await wait(1300)
  assert.ok((await api('info')).audio[1])
  await api('advance', 25.25)
  await wait(640)
  await capture('ending')
  assert.ok((await page.locator('.dedication').textContent()).includes('有一条小路'))
  await hit('show-exit')
  await hit('panel:card')
  await page.fill('#sender', '安宁')
  await page.fill('#wish', '愿你爱的人与事，日日可见。\n<圣诞> & "新年"快乐！✨')
  const next = await data()
  await wrap('forward')
  assert.deepEqual(await data(), next)
  await hit('panel:card')
  await wait(530)
  await capture('forwarded')
  await hit('panel:decorate')
  await hit('clear')
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => !!window.wonderland?.ready)
  assert.equal((await api('info')).objects, 0)
  await page.goto(pathToFileURL(resolve(directory, 'gift.html')).href)
  await page.waitForFunction(() => !!window.wonderland?.ready)
  // Changes made when forwarding belong to the editor of the first gift.
  assert.deepEqual(await data(), next)
  // Visiting its original file in another profile shows the original dedication.
  const guestCtx = await ctx.browser().newContext({ offline: true })
  try {
    const guest = await guestCtx.newPage()
    await guest.goto(pathToFileURL(resolve(directory, 'gift.html')).href)
    await guest.waitForFunction(() => !!window.wonderland?.ready)
    const fresh = await guest.evaluate(() => [
      window.wonderland.prefs.name,
      window.wonderland.prefs.wish,
      window.wonderland.tree.snapshot(),
    ])
    assert.deepEqual(fresh, [plan.name, plan.wish, plan.model])
  } finally {
    await guestCtx.close()
  }
  console.log('Independent trees and wishes preserved')
}
