/** Browser acceptance checks, using a fresh disposable profile. */
import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
const run = process.argv[2] || 'probe'
const directory = resolve('.review', run + (process.argv.find((x) => x.startsWith('--tag='))?.slice(6) || ''))
await mkdir(directory, { recursive: true })
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || 'chrome',
  headless: true,
  chromiumSandbox: true,
  args: ['--enable-gpu', '--ignore-gpu-blocklist', '--disable-background-timer-throttling'],
})
const flags = Object.fromEntries(
  process.argv
    .slice(3)
    .filter((x) => x.startsWith('--'))
    .map((x) => {
      const [key, v] = x.slice(2).split('=')
      return [key, v ?? '1']
    }),
)
const dimensions = (flags.size || process.env.SIZE || '1440x900').split('x').map(Number)
const [width, height] = dimensions
const ctx = await browser.newContext({
  viewport: { width, height },
  deviceScaleFactor: +(flags.dpr || process.env.DPR || 1),
  locale: 'zh-CN',
  acceptDownloads: true,
  hasTouch: !!flags.touch || process.env.TOUCH === '1',
  isMobile: !!flags.touch,
})
const page = await ctx.newPage()
// Keep a screenshot series on the same source revision while Vite watches for edits.
if (process.env.URL === undefined) await page.routeWebSocket('ws://127.0.0.1:5173/**', () => {})
const errors = []
page.on('pageerror', (e) => {
  errors.push(e.stack)
  console.error('PAGE ERROR', e.stack)
})
page.on('console', (m) => {
  if (m.type() === 'error' || /INVALID_OPERATION|framebuffer is incomplete/i.test(m.text())) errors.push(m.text())
  if (!['debug', 'verbose'].includes(m.type())) console.log(m.type(), m.text().slice(0, 2400))
})
const wait = (ms) => page.waitForTimeout(ms)
const capture = async (name) => {
  await page.screenshot({ path: resolve(directory, name + '.png'), timeout: 30000 })
  console.log('screenshot', name)
}
const api = (method, ...args) =>
  page.evaluate(([method, ...args]) => window.wonderland[method](...args), [method, ...args])
try {
  console.log(
    'WebGL',
    await page.evaluate(() => {
      const gl = document.createElement('canvas').getContext('webgl2')
      const ext = gl?.getExtension('WEBGL_debug_renderer_info')
      return gl
        ? [
            gl.getParameter(ext?.UNMASKED_RENDERER_WEBGL || gl.RENDERER),
            gl.getParameter(gl.MAX_TEXTURE_SIZE),
            !!gl.getExtension('EXT_color_buffer_float'),
          ]
        : null
    }),
  )
  if (run !== 'probe') {
    const url = flags.offline
      ? 'Christmas Wonderland.html'
      : flags.prod
        ? 'http://127.0.0.1:4173/'
        : flags.url || process.env.URL || 'http://127.0.0.1:5173/'
    const fileProtocol = url.startsWith('file:') || !url.startsWith('http')
    if (flags.offline) await ctx.setOffline(true)
    await page.goto(fileProtocol && !url.startsWith('file:') ? pathToFileURL(resolve(url)).href : url, {
      waitUntil: 'domcontentloaded',
    })
    await page.waitForFunction(
      () => !!window.wonderland?.ready || document.querySelector('#intro')?.dataset.error,
      null,
      { timeout: 45000 },
    )
    if (!(await page.evaluate(() => window.wonderland?.ready))) throw Error('Application could not start')
    await page.evaluate(() => document.fonts.ready)
    console.log('Start', await api('info'))
    if (existsSync('./tests/' + run + '.mjs')) {
      const { default: test } = await import('../tests/' + run + '.mjs')
      await test({ api, ctx, page, capture, wait, errors, width, height, directory })
    } else {
      await wait(1200)
      await capture('front')
      for (const name of process.argv.slice(3).filter((x) => !x.startsWith('--'))) {
        await api('preset', name)
        await wait(2400)
        await capture(name)
      }
    }
    console.log('End', await api('info'))
    await writeFile(resolve(directory, 'errors.json'), JSON.stringify(errors, null, 2))
    if (errors.length) process.exitCode = 1
  }
} catch (e) {
  console.error(e)
  await capture('failure').catch(() => {})
  process.exitCode = 1
} finally {
  await browser.close()
}
