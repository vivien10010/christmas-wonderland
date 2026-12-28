import assert from 'node:assert/strict'
export default async function ({ page, capture, wait, api }) {
  await wait(812)
  await page.keyboard.press('h')
  await wait(400)
  await api('visibility', true)
  for (const mode of ['train', 'chase']) {
    const plan = await page.evaluate((mode) => {
      const w = window.wonderland,
        wagon = w.rides.train,
        base = 31.48
      wagon.s = base - (mode === 'train' ? 0.291 : 3.3) - 4.8
      wagon.mist.clear()
      w.director.preset('home', true)
      w.advance(0.01)
      w.enter(mode)
      return [w.director.transition.duration, !!w.director.transition.passage]
    }, mode)
    console.log('Gateway', mode, plan)
    assert.ok(plan[1])
    for (const direction of ['in', 'out']) {
      if (direction === 'out') await api('exit')
      const travel = await page.evaluate(() => window.wonderland.director.transition.duration)
      let last = 0
      for (let i = 0; i < 15; i++) {
        const end = travel * (direction === 'in' ? 0.45 + (0.55 * i) / 14 : (0.55 * i) / 14)
        const frames = Math.round(end * 60)
        await api('advance', (frames - last - 0.001) / 60)
        last = frames
        await capture(mode + '-' + direction + '-' + i)
      }
      if (direction === 'out') await api('advance', 1.98)
      else await api('advance', 0.58)
    }
  }
}
