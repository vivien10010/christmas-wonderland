/** Inspect the dolly from the first frame until the full star appears. */
export default async function ({ api, page, capture, wait }) {
  await wait(935)
  await api('visibility', true)
  await page.keyboard.press('h')
  await wait(505)
  await api('setQuality', 3, false)
  await api('advance', 1.95)
  await api('lightUp')
  for (let t = 0; t <= 36; t++) {
    if (t) await api('advance', 0.25)
    await capture('t' + t)
  }
}
