import assert from 'node:assert/strict'

// Exercise the deployed static site in an empty browser profile.
export default async function ({ page, capture, wait, width, height }) {
  const url = new URL(page.url())
  console.log('Guest page', url.href)
  assert.equal(url.protocol, 'https:')
  const cover = await page.locator('meta[property="og:image"]').getAttribute('content')
  assert.equal(cover, new URL('./christmas.jpg', url).href)
  await wait(1200)
  await capture('welcome')
  await page.touchscreen.tap(Math.round(width / 2), Math.round(height * 0.22))
  await page.waitForFunction(() => {
    const { sound } = window.wonderland
    return sound.playing && sound.scoreLoaded && Object.keys(sound.samples).length === 4
  }, null, { timeout: 60000 })
  const resources = await page.evaluate(() => performance.getEntriesByType('resource').map(r =>
    [new URL(r.name).pathname, r.responseStatus, Math.ceil(r.duration), r.encodedBodySize]))
  console.log('Resources', resources)
  assert.equal(resources.filter(([path, status]) => path.endsWith('.mp3') && status === 200).length, 5)
  const assets = await page.evaluate(async (cover) => {
    const image = new Image()
    image.src = cover
    await image.decode()
    const template = await fetch('./postcard.cw')
    return [image.naturalWidth, image.naturalHeight, template.status, (await template.arrayBuffer()).byteLength]
  }, cover)
  console.log('Card', assets)
  assert.deepEqual(assets.slice(0, 3), [1280, 720, 200])
  assert.ok(assets[3] > 3000000)
  console.log('PASS guest access, cover, sound and card')
}
