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
    ['n', 5.12, 6.45, 0.32, 4.45, 104],
    ['f', 5.45, 6.85, 0.85, 4.24, 102],
    ['g', 6.35, 5.78, 1.75, 4.55, 91],
    ['t', 7.35, 5.5, 3.25, 4.91, 82],
    ['k', 9, 7.18, 5.2, 5, 73],
    ['w', 12.6, 6.54, 8.29, 5.25, 57],
  ]) {
    for (const i of [3, 4, 6, 7, 8, 9]) {
      await page.evaluate((args) => window.setPose(...args), [r, h, (i * Math.PI) / 6, n, t, f])
      await api('advance', 0.02)
      await capture(mode + '-' + i)
    }
  }
}
