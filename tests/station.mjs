export default async function ({ capture, page, wait, api }) {
  await wait(895)
  await page.keyboard.press('h')
  await wait(460)
  const points = await page.evaluate(() => {
    const w = window.wonderland,
      d = w.director
    d.mode = 'free'
    const s = w.scene.getObjectByName('North Pole Halt')
    const wp = (x, y, z) => s.localToWorld(d.camera.position.clone().set(x, y, z))
    window.platform = (x, y, z, tx, ty, tz, fov) => {
      const target = wp(tx, ty, tz)
      d.aim.copy(target)
      d.centre.copy(target)
      d.orbit.setFromVector3(wp(x, y, z).sub(target))
      d.desired.copy(d.orbit)
      d.baseFov = fov
    }
    return [s.position.toArray(), wp(0, 1, 3).toArray(), wp(0, 1, -4).toArray()]
  })
  console.log('Halt', points)
  let i = 0
  for (const args of [
    [-6, 3.6, -2.9, 0, 1.68, 2.26, 51],
    [3, 4.4, -3.7, 0, 1.63, 2.2, 47],
    [0.35, 3.55, -4.3, 0, 1.8, 2.4, 54],
    [5.88, 2.87, -2.64, 0, 1.65, 2.37, 52],
    [4.63, 4.55, -2.45, 0, 1.7, 2.45, 52],
    [7, 5.1, -3.05, 0, 1.68, 2.4, 49],
    [-3.9, 2.8, -3, 0, 1.49, 2, 56],
    [-6.1, 4, -1.45, 0, 1.94, 2.17, 55],
  ]) {
    console.log(
      await page.evaluate((args) => {
        window.platform(...args)
        const d = window.wonderland.director
        return [d.centre.toArray(), d.aim.clone().setFromSpherical(d.orbit).add(d.centre).toArray()]
      }, args),
    )
    await api('advance', 0.1)
    await capture('v' + i++)
  }
}
