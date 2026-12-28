/** Exploratory contact sheet. Hold traffic and weather steady across alternative camera framings. */
export default async function ({ page, capture, api, wait }) {
  await wait(955)
  await api('visibility', true)
  await api('setQuality', 3, false)
  await api('advance', 0.4)
  await capture('initial')
  for (const [key, x, y, z, target, fov] of [
    ['left', -5.4, 7.59, 28.65, 4.02, 36.9],
    ['left2', -8.49, 8.38, 28.6, 3.97, 36.23],
    ['left3', -11.6, 8.79, 27.2, 3.93, 36.79],
    ['right', 4.5, 7.6, 29.1, 3.97, 37.25],
    ['right2', 7.32, 8.3, 28.6, 4.04, 37],
    ['right3', 10.63, 8.6, 27.4, 4.04, 36.62],
    ['raise', -2.74, 8.26, 29, 4.08, 37.2],
    ['open', -4.1, 6.9, 29.05, 4.01, 36.62],
    ['steady', -1.65, 6.26, 29.55, 4.02, 36.6],
  ]) {
    await page.evaluate(
      ([x, y, z, target, fov]) => {
        const w = window.wonderland,
          d = w.director
        d.centre.set(0, target, 0)
        d.aim.copy(d.centre)
        d.orbit.setFromCartesianCoords(x, y - target, z)
        d.desired.copy(d.orbit)
        d.baseFov = fov
        w.update(0)
        w.render()
      },
      [x, y, z, target, fov],
    )
    await capture(key)
  }
}
