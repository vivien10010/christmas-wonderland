import assert from 'node:assert/strict'
export default async function ({ api, page, capture, wait }) {
  const hit = async (id) =>
    page
      .locator('[data-act="' + id + '"]:visible')
      .first()
      .tap({ timeout: 2600 })
  const size = async (width, height) => {
    await page.setViewportSize({ width, height })
    await wait(320)
  }
  for (const [width, height] of [
    [320, 568],
    [360, 640],
    [390, 844],
    [428, 926],
    [768, 1024],
    [820, 1180],
    [568, 320],
    [667, 375],
    [844, 390],
    [932, 430],
    [1024, 768],
    [1366, 768],
  ]) {
    const p = width + 'x' + height
    await size(width, height)
    await api('advance', 1.86)
    assert.ok(await page.locator('.light-up').isVisible(), p + ' light appeared')
    await capture(p + '-home')
    await hit('panel:decorate')
    await api('advance', 2.25)
    await wait(365)
    await capture(p + '-edit')
    const q = await page.evaluate(() => {
      const rect = document.querySelector('#sheet').getBoundingClientRect()
      const camera = window.wonderland.camera
      const view = camera.view
      return {
        width: innerWidth,
        height: innerHeight,
        sheet: [rect.left, rect.right, rect.top, rect.bottom],
        view: [view.offsetX, view.offsetY],
      }
    })
    console.log('Layout', p, q)
    await hit('item:deer')
    await hit('close')
    await api('advance', 2.25)
    if ([320, 568, 768, 932, 1024].includes(width)) {
      for (const key of ['camera', 'train', 'wheel', 'settings', 'card', 'lights', 'snow', 'audio']) {
        await hit('panel:' + key)
        await wait(115)
        if (key === 'card' || key === 'lights') await capture(p + '-' + key)
        const o = await page.locator('#sheet').evaluate((el) => el.scrollWidth - el.clientWidth)
        if (o > 1) console.warn('sheet overflow', p, key, o)
        await hit('close')
      }
    }
  }
}
