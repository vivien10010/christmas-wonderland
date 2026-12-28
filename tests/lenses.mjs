export default async function ({ capture, api, page, wait }) {
  await wait(880)
  await page.keyboard.press('h')
  await wait(490)
  await page.evaluate(() => {
    const d = window.wonderland.director
    d.mode = 'free'
    d.centre.set(0, 5, 0)
    d.aim.set(0, 5, 0)
    window.setPose = (radius, height, angle, near, target, fov) => {
      d.centre.set(0, target, 0)
      d.aim.set(0, target, 0)
      d.orbit.setFromCartesianCoords(Math.sin(angle) * radius, height - target, Math.cos(angle) * radius)
      d.desired.copy(d.orbit)
      d.baseFov = fov
      d.camera.near = near
    }
  })
  for (const [mode, r, h, n, t, f] of [
    ['near', 5.3, 4.4, 0.08, 4.9, 95],
    ['mid', 8.3, 6.5, 4.35, 4.66, 74],
    ['far', 18.5, 6.1, 14.45, 5, 39.6],
    ['tall', 16, 14, 11.7, 4.25, 43.5],
    ['view', 28, 15, 0.065, 3.7, 38],
    ['high', 26, 19, 0.065, 2.8, 39.5],
  ]) {
    for (const i of [0, 3, 4, 6, 8, 9]) {
      await page.evaluate((args) => window.setPose(...args), [r, h, (i * Math.PI) / 6, n, t, f])
      await api('advance', 0.02)
      await capture(mode + '-' + i)
    }
  }
}
