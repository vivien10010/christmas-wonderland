export default async function ({ api, page, capture, wait }) {
  const activate = async (id) =>
    page
      .locator('[data-act="' + id + '"]:visible')
      .first()
      .click()
  await wait(1160)
  await capture('welcome')
  await activate('panel:decorate')
  await wait(1910)
  await capture('decorate')
  await activate('item:crystal')
  await wait(225)
  await capture('selected')
  await page.mouse.click(881, 404)
  await wait(480)
  await capture('placed')
  console.log('placed', await api('info'))
  for (const p of ['lights', 'train', 'wheel', 'snow', 'camera', 'audio', 'settings', 'card']) {
    await activate('panel:' + p)
    await wait(p === 'lights' ? 1940 : 530)
    await capture(p)
  }
}
