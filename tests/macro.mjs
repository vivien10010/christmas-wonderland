export default async function ({ api, page, wait, capture }) {
  await wait(920)
  await page.keyboard.press('h')
  await wait(500)
  await api('visibility', true)
  await api('setQuality', 3, false)
  await api('preset', 'tree')
  await api('advance', 2)
  const f = async (x, y, z, fov = 40) =>
    page.evaluate(
      ([x, y, z, fov]) => {
        const w = window.wonderland,
          d = w.director
        d.transition = null
        d.baseFov = fov
        d.centre.set(0, y, 0)
        d.aim.copy(d.centre)
        d.desired.setFromVector3(d.aim.clone().set(x, 0.45, z))
        d.orbit.copy(d.desired)
        w.advance(0.21)
      },
      [x, y, z, fov],
    )
  await f(0, 4.95, 5.27)
  await capture('baubles')
  await f(1.39, 2.3, 5.3)
  await capture('lower')
  await f(0.93, 9.34, 4.46)
  await capture('star')
  await f(0, 0.67, 6.96)
  await capture('parcels')
  await page.evaluate(() => window.wonderland.tree.clear())
  await f(0, 4.73, 5.5)
  await capture('spruce')
}
