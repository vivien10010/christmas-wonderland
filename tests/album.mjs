/** Verify every local print, gallery navigation, original-size link and offline return. */
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
export default async function ({ page, capture, ctx }) {
  await ctx.setOffline(true)
  await page.goto(pathToFileURL(resolve('screenshots/index.html')).href)
  await page.evaluate(() => document.fonts.ready)
  const check = async (expected) => {
    await page.waitForFunction((i) => Number(document.querySelector('#number').textContent) === i, expected, {
      timeout: 3000,
    })
    await page.locator('#print').evaluate((img) => img.decode())
    const info = await page.evaluate(() => {
      const img = document.querySelector('#print'),
        r = img.getBoundingClientRect()
      return {
        width: img.naturalWidth,
        height: img.naturalHeight,
        clip:
          r.left < 0 ||
          r.right > innerWidth + 0.5 ||
          r.top < 0 ||
          r.bottom > innerHeight + 0.5 ||
          document.body.scrollWidth > innerWidth,
        src: img.src === document.querySelector('#source').href,
      }
    })
    assert.ok(!info.clip && info.src && info.width >= 780 && info.height >= 1080)
  }
  await check(1)
  await capture('start')
  for (let i = 2; i <= 16; i++) {
    await page.keyboard.press('ArrowRight')
    await check(i)
  }
  await page.locator('#next').click()
  await check(1)
  await page.locator('#prev').click()
  await check(16)
  await page.setViewportSize({ width: 390, height: 844 })
  await capture('tall')
  await page.goto(pathToFileURL(resolve('screenshots/index.html')).href + '#12')
  await check(12)
  await capture('mobile')
  await page.mouse.move(275, 410)
  await page.mouse.down()
  await page.mouse.move(74, 408)
  await page.mouse.up()
  await check(13)
  if (await page.evaluate(() => navigator.maxTouchPoints > 0)) {
    const session = await ctx.newCDPSession(page)
    const move = (type, x) =>
      session.send('Input.dispatchTouchEvent', { type, touchPoints: x ? [{ x, y: 370, id: 2 }] : [] })
    await move('touchStart', 86)
    await move('touchMove', 161)
    await move('touchMove', 294)
    await move('touchEnd')
    await check(12)
    await session.detach()
  }
  assert.equal(ctx.pages().length, 1)
  await page.setViewportSize({ width: 568, height: 320 })
  await page.keyboard.press('Home')
  await check(1)
  await capture('compact')
  await page.getByText('进入小镇').click()
  await page.waitForFunction(() => window.wonderland?.ready, null, { timeout: 9500 })
  console.log('PASS 16 prints, offline opening and page navigation')
}
