/** Only the disposable browser context is modified during these checks. */
import assert from 'node:assert/strict'
export default async function ({ page, capture, wait, api }) {
  const ready = async () => {
    await page.waitForFunction(() => !!window.wonderland?.ready, undefined, { timeout: 15000 })
    await wait(925)
  }
  const hit = (id) =>
    page
      .locator('[data-act="' + id + '"]:visible')
      .first()
      .click()
  await ready()
  await hit('panel:decorate')
  await hit('clear')
  await hit('panel:snow')
  await hit('snow:0')
  await hit('close')
  // Ask the browser to lose and restore only this temporary page's graphics context.
  const restoring = await page.evaluate(() => {
    const w = window.wonderland
    const ext = w.optics.renderer.getContext().getExtension('WEBGL_lose_context')
    if (!ext) return false
    w.canvas.addEventListener('webglcontextlost', () => setTimeout(() => ext.restoreContext(), 760), { once: true })
    ext.loseContext()
    return true
  })
  if (restoring) {
    await page.waitForFunction(() => document.querySelector('#intro .caption')?.textContent.includes('中断'))
    await page.waitForEvent('domcontentloaded', { timeout: 12000 })
    await ready()
    assert.equal((await api('info')).objects, 0)
    assert.equal(await page.evaluate(() => window.wonderland.snow.root.visible), false)
    await capture('reconnected')
  }
  await page.evaluate(() => {
    localStorage.setItem('christmas-wonderland.tree.v1', '{')
    localStorage.setItem(
      'wonderland.preferences.v1',
      JSON.stringify({ quality: 600, snowfall: null, wind: -3, brightness: 1024 }),
    )
  })
  await page.reload()
  await ready()
  const initial = await api('info')
  assert.ok(initial.objects > 48 && initial.quality <= 3)
  assert.equal(await page.evaluate(() => window.wonderland.prefs.brightness), 1)
  await page.addInitScript(() => {
    const prototype = WebGL2RenderingContext.prototype
    const ext = prototype.getExtension
    const all = prototype.getSupportedExtensions
    const limited = (name) => /EXT_color_buffer_(half_)?float/i.test(name)
    prototype.getExtension = function (name) {
      return limited(name) ? null : ext.call(this, name)
    }
    prototype.getSupportedExtensions = function () {
      return all.call(this).filter((s) => !limited(s))
    }
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Restricted storage', 'SecurityError')
      },
    })
  })
  await page.reload()
  await ready()
  const fallback = await api('info')
  assert.equal(fallback.objects, initial.objects)
  assert.equal(await page.evaluate(() => !!window.wonderland.optics.hdr), false)
  await capture('fallback')
  await hit('panel:decorate')
  await hit('clear')
  await hit('undo')
  await hit('save')
  assert.equal((await api('info')).objects, initial.objects)
  assert.ok((await page.locator('.status').textContent()).includes('本地存储'))
  await api('advance', 2.35)
  await capture('private')
  await hit('close')
  await hit('light')
  await api('advance', 18.44)
  await wait(640)
  await capture('mid-show')
  await hit('show-exit')
  console.log('Graphics recovery', restoring, 'Corrupt preferences, private storage and standard buffers passed')
}
