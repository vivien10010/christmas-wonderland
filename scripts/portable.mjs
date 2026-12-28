// Build one self-contained, double-clickable document from Vite's deployment output.
import { readFile, writeFile, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const inDist = (path) => resolve('dist', path)
let html = await readFile(inDist('index.html'), 'utf8')
const entry = html.match(/<script type="module"[^>]* src="(\.\/assets\/[^"]+\.js)"><\/script>/)
const style = html.match(/<link rel="stylesheet"[^>]* href="(\.\/assets\/[^"]+\.css)">/)
assert(entry && style, 'Cannot locate Vite entry files')
const css = await readFile(inDist(style[1]), 'utf8')
let script = await readFile(inDist(entry[1]), 'utf8')
assert(!css.includes('url(./') && !css.includes('url(/'), 'Please embed fonts before packaging')
const sources = (await readdir(inDist('audio'))).filter((name) => name.endsWith('.mp3'))
assert(sources.length > 0, 'No local music or sound effects')
for (const name of sources) {
  const url = './audio/' + name
  const recording = await readFile(inDist(url))
  assert(script.includes(url), 'Missing audio reference to ' + url)
  script = script.replaceAll(url, 'data:audio/mpeg;base64,' + recording.toString('base64'))
}
assert(!script.includes('./audio/'), 'Unresolved audio file')
// Carry font, library and icon attributions into both offline formats.
const rights = await Promise.all(
  (await readdir('licenses'))
    .filter((name) => name.endsWith('.txt'))
    .sort()
    .map(async (name) => name.slice(0, -4) + '\n' + (await readFile(resolve('licenses', name), 'utf8'))),
)
rights.unshift(await readFile('LICENSE', 'utf8'))
const notes =
  '<script type="text/plain" id="notices">\n' +
  rights.join('\n\n').replace(/<\/script/gi, '<\\/script') +
  '\n</script>'
if (!html.includes('id="notices"')) html = html.replace('</body>', () => notes + '\n</body>')
await writeFile(inDist('index.html'), html)
const template = html
  .replace(style[0], '<style id="winter-css">{STYLE}</style>')
  .replace(
    entry[0],
    '<meta id="winter-gift" content="{SCENE}"><script type="module" id="winter-code" data-template="{FRAME}">{SCRIPT}</script>',
  )
html = template
  .replace('{FRAME}', () => encodeURIComponent(template))
  .replace('{SCENE}', '')
  .replace('{STYLE}', () => css)
  .replace('{SCRIPT}', () => script.replace(/<\/script/gi, '<\\/script'))
assert(!html.includes('="./assets/'), 'This output has additional chunks. Bundle them before packaging.')
const path = 'Christmas Wonderland.html'
await writeFile(path, html)
// Served on demand when a visitor saves an interactive card from the web version.
await writeFile(inDist('postcard.cw'), html)
console.log('Wrote', path, (Buffer.byteLength(html) / 1048576).toFixed(2) + ' MiB')
