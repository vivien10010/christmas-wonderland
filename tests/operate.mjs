import assert from 'node:assert/strict'
export default async function ({ api, page, capture, wait, width, height }) {
  const { mouse, keyboard } = page
  const click = async (id) =>
    page
      .locator('[data-act="' + id + '"]:visible')
      .first()
      .click({ timeout: 3500 })
  const panel = () => page.locator('#hud').getAttribute('data-panel')
  const shot = async (n) => {
    await wait(410)
    await capture(n)
  }
  const step = (t) => api('advance', t)
  const state = () =>
    page.evaluate(() => {
      const { tree, rides: r, frame, prefs: p, snow } = window.wonderland
      return {
        color: tree.color,
        light: tree.mode,
        train: r.trainRunning,
        wheel: r.wheelRunning,
        trainSpeed: r.trainSpeed,
        wheelSpeed: r.wheelSpeed,
        wheelMode: r.wheelMode,
        rate: r.trainVelocity,
        wheelRate: r.wheel.speed,
        p,
        snow: snow.root.visible,
        display: frame.wheelLight,
      }
    })
  const range = async (key, part) => {
    const el = page.locator('input[data-range="' + key + '"]')
    const b = await el.boundingBox()
    await mouse.click(b.x + b.width * part, b.y + b.height * 0.5)
    return +(await el.inputValue())
  }
  const pick = async (type) => {
    const [x, y] = await page.evaluate((type) => {
      const w = window.wonderland
      const pt = type === 'train' ? w.rides.trainPosition.clone() : w.rides.wheelPosition.clone()
      if (type === 'train') pt.y += 1
      pt.project(w.camera)
      return [(innerWidth * (pt.x + 1)) / 2, (innerHeight * (1 - pt.y)) / 2]
    }, type)
    await mouse.click(x, y)
    assert.equal(await panel(), type, type + ' 3D click')
  }
  await wait(930)
  await pick('train')
  await shot('train')
  await click('toggle')
  const decelerating = await state()
  assert.equal(decelerating.train, false)
  assert.ok(decelerating.rate > 0)
  await step(4.1)
  assert.equal((await state()).rate, 0)
  await click('horn')
  const speed = await range('speed', 0.86)
  assert.equal((await state()).trainSpeed, speed)
  await click('toggle')
  await step(4.85)
  assert.ok(Math.abs((await state()).rate - speed * 1.35) < 0.02)
  await click('enter:train')
  await step(3.4)
  await shot('driver')
  await click('ride-toggle')
  await step(5)
  assert.equal((await state()).rate, 0)
  await click('horn')
  await click('ride-toggle')
  await click('leave')
  await step(2.2)
  await click('panel:train')
  await click('enter:chase')
  await step(3.3)
  await shot('chase')
  await keyboard.press('Escape')
  await step(2.5)
  await pick('wheel')
  await click('toggle')
  await step(4.6)
  assert.equal((await state()).wheelRate, 0)
  const ws = await range('speed', 0.75)
  assert.equal((await state()).wheelSpeed, ws)
  await click('toggle')
  for (const key of ['sparkle', 'steady', 'off', 'chase']) {
    await click('wheel-mode:' + key)
    await step(0.2)
    const s = await state()
    assert.equal(s.wheelMode, key)
    assert.equal(s.display, key === 'off' ? 0 : 1)
    if (key === 'off') await capture('wheel-off')
  }
  await click('enter:wheel')
  await step(3.18)
  await shot('wheel')
  await step(12.62)
  await capture('summit')
  await click('ride-toggle')
  await step(5)
  assert.equal((await state()).wheelRate, 0)
  await click('ride-toggle')
  await click('leave')
  await step(2.2)
  await keyboard.press('0')
  await step(2.25)
  await click('panel:snow')
  for (const n of [0, 1, 3, 2]) {
    await click('snow:' + n)
    await step(1.97)
    assert.equal((await state()).p.snowfall, n)
    assert.equal((await state()).snow, !!n)
    if (n === 3 || n === 0) await capture('snow' + n)
  }
  await click('switch:aurora')
  assert.equal((await state()).p.aurora, false)
  await click('switch:aurora')
  const wind = await range('wind', 0.71)
  assert.equal((await state()).p.wind, wind)
  await click('panel:lights')
  for (const color of ['rainbow', 'rose', 'ice', 'warm']) {
    await click('color:' + color)
    await step(0.44)
    assert.equal((await state()).color, color)
    if (color !== 'warm') await capture(color)
  }
  for (const mode of ['steady', 'chase', 'off', 'twinkle']) {
    await click('light-mode:' + mode)
    assert.equal((await state()).light, mode)
  }
  for (const key of ['bloom', 'brightness']) {
    const v = await range(key, key === 'brightness' ? 0.56 : 0.39)
    assert.equal((await state()).p[key], v)
  }
  await click('panel:audio')
  for (const key of ['music', 'sounds']) {
    await click('switch:' + key)
    assert.equal((await state()).p[key], false)
    await click('switch:' + key)
    assert.equal((await state()).p[key], true)
  }
  for (const key of ['musicVolume', 'soundVolume']) {
    const v = await range(key, 0.62)
    assert.equal((await state()).p[key], v)
  }
  await shot('audio')
  const initial = await api('info')
  assert.equal(initial.audio[0] && initial.audio[1], true)
  await click('panel:camera')
  for (const key of ['aerial', 'lake', 'square', 'station', 'market', 'tree', 'orbit', 'home']) {
    await click('preset:' + key)
    await step(2.75)
    assert.equal((await api('info')).mode, key)
    if (['square', 'station', 'orbit'].includes(key)) await shot(key)
    await click('panel:camera')
  }
  await click('close')
  if (await page.evaluate(() => document.fullscreenEnabled)) {
    await click('fullscreen')
    await page.waitForFunction(() => document.fullscreenElement !== null)
    await click('fullscreen')
    await page.waitForFunction(() => document.fullscreenElement === null)
  }
  await click('hide')
  assert.ok(await page.locator('#hud').evaluate((el) => el.inert))
  await mouse.click(width * 0.5, height * 0.5)
  assert.ok(!(await page.locator('#hud').evaluate((el) => el.inert)))
  await step(0.5)
  await click('panel:settings')
  for (const q of [0, 1, 3, 2]) {
    await click('quality:' + q)
    await step(0.36)
    assert.equal((await state()).p.quality, q)
    await capture('quality' + q)
  }
  await click('home')
  await step(2.32)
  await shot('home')
  console.log('Controls verified', await state())
}
