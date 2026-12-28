import assert from 'node:assert/strict'
export default async function ({ api, page, capture, wait }) {
  await wait(850)
  await page.keyboard.press('h')
  await wait(450)
  await page.evaluate(() => {
    const world = window.wonderland
    world.visibility(true)
    world.enter('wheel')
  })
  let previous = 0
  for (const sec of [
    1.5, 2, 2.4, 2.8, 3.5, 5, 7, 10, 13, 17, 21, 26, 32, 38, 43, 48, 52, 57, 62, 66, 69, 72, 75, 79, 82,
  ]) {
    await api('advance', sec - previous)
    await capture('t' + Math.round(10 * sec))
    previous = sec
  }
  const current = await api('info')
  assert.equal(current.mode, 'wheel')
  await api('exit')
  await api('advance', 3.2)
  await capture('exit')
}
