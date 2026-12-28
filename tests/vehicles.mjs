export default async function ({ api, page, capture, wait }) {
  await wait(440)
  await capture('front')
  for (const [mode, t, name] of [
    ['chase', 3, 'chase'],
    ['train', 3, 'driver'],
    ['chase', 6.5, 'bridge'],
    ['train', 6, 'forest'],
    ['chase', 4, 'portal'],
    ['train', 2.8, 'tunnel'],
    ['chase', 4, 'sunrise'],
    ['train', 16, 'station'],
    ['wheel', 3.15, 'low'],
    [null, 10, 'mid'],
    [null, 12, 'summit'],
  ]) {
    if (mode) await api('enter', mode)
    await api('advance', t)
    await capture(name)
  }
}
