export default async function ({ api, page, capture, wait }) {
  await wait(540)
  await capture('front')
  for (const mode of ['lake', 'market', 'aerial']) {
    await api('preset', mode)
    await api('advance', 2.45)
    await capture(mode)
  }
  await api('enter', 'wheel')
  await api('advance', 3.2)
  await capture('aboard')
  await api('advance', 22.7)
  await capture('wheel')
  await api('preset', 'home')
  await api('advance', 2.6)
  await api('lightUp')
  for (const [t, n] of [
    [2.86, 'dark'],
    [5.77, 'cascade'],
    [8.87, 'star'],
    [11.82, 'wheel-lit'],
    [15.7, 'windows'],
    [18.65, 'burst'],
    [22.39, 'gold'],
    [25.02, 'wish'],
  ]) {
    const now = await page.evaluate(() => window.wonderland.frame.showTime)
    await api('advance', Math.max(0, t - now))
    await capture(n)
  }
}
