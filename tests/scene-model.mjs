/**
 * With npm run dev active: node scripts/review.mjs scene-model [--check]
 * Export takes place inside the live page using the same Three module.
 * --check reads the delivered model without modifying assets/scene/.
 */
import assert from 'node:assert/strict'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'

const { build } = createRequire(import.meta.resolve('vite'))('esbuild')
const checkOnly = process.argv.includes('--check')
const folder = resolve('assets/scene')
const filename = 'Christmas-Wonderland.glb'
const output = resolve(folder, filename)

function inspect(file) {
  assert(file.length < 50_000_000, 'Scene exceeded the 50 MB budget')
  assert.equal(file.toString('ascii', 0, 4), 'glTF')
  assert.equal(file.readUInt32LE(4), 2)
  assert.equal(file.readUInt32LE(8), file.length)
  assert.equal(file.toString('ascii', 16, 20), 'JSON')
  const end = 20 + file.readUInt32LE(12)
  const doc = JSON.parse(file.toString('utf8', 20, end))
  assert.equal(doc.asset.version, '2.0')
  assert.equal(file.toString('ascii', end + 4, end + 8), 'BIN\0')
  assert.equal(end + 8 + file.readUInt32LE(end), file.length)
  assert.equal(doc.buffers.length, 1)
  assert(!doc.buffers[0].uri)
  assert(!doc.extensionsRequired?.length)
  assert(doc.images.length >= 5 && doc.images.every((i) => i.bufferView !== undefined && !i.uri))
  for (const view of doc.bufferViews) {
    assert((view.byteOffset ?? 0) + view.byteLength <= doc.buffers[0].byteLength)
    assert.equal((view.byteOffset ?? 0) % 4, 0)
  }
  const legal = (x) => Number.isFinite(x) && x >= 0 && x <= 1
  for (const m of doc.materials) {
    const p = m.pbrMetallicRoughness
    assert(p && (p.baseColorFactor ?? []).every(legal), m.name)
    assert(legal(p.metallicFactor ?? 1) && legal(p.roughnessFactor ?? 1), m.name)
    assert((m.emissiveFactor ?? []).every(legal), m.name)
  }
  const names = doc.nodes.map((n) => n.name)
  for (const name of [
    'The village Christmas tree',
    'Parcels for the village',
    'Eight-turn champagne lights',
    'Nordic village',
    'Bageri',
    'Café Noël',
    'Hot cocoa',
    'Clock tower',
    'Étoile • Ferris wheel',
    'Main axle',
    'Nord Express • No. 25',
    'engine',
    'tender',
    'saloon',
    'parcels',
    'observation',
    'North Pole Halt',
    'Continuous steel rails, timber and windrows',
    'The Snow Pass • viaduct and vaulted tunnel',
    'Fresh powder · sleigh tracks and footprints',
  ])
    assert(names.includes(name), 'missing ' + name)
  const references = doc.nodes.filter((n) => n.mesh !== undefined).map((n) => n.mesh)
  assert(references.length > doc.meshes.length + 250, 'Expected shared geometry')
  return {
    filename,
    format: 'glTF 2.0',
    units: 'm',
    up: '+Y',
    bytes: file.length,
    nodes: doc.nodes.length,
    uniqueMeshes: doc.meshes.length,
    meshNodes: references.length,
    materials: doc.materials.length,
    embeddedImages: doc.images.length,
    extensions: doc.extensionsUsed ?? [],
    requiredExtensions: doc.extensionsRequired ?? [],
    children: doc.scenes[doc.scene].nodes.map((n) => doc.nodes[n].name),
  }
}

export default async function ({ api, page, directory, errors }) {
  await api('visibility', true)
  const src = await page.evaluate(
    () => performance.getEntriesByType('resource').find((x) => /\/three\.js\?/.test(x.name))?.name,
  )
  assert(src, 'Run against the Vite dev server')
  const helper = await build({
    entryPoints: ['scripts/scene-runtime.mjs'],
    bundle: true,
    format: 'esm',
    write: false,
    plugins: [
      {
        name: 'live-three',
        setup(b) {
          b.onResolve({ filter: /^three$/ }, () => ({ path: src, external: true }))
        },
      },
    ],
  })
  await page.route('**/__scene-export.mjs', (route) =>
    route.fulfill({ contentType: 'text/javascript', body: helper.outputFiles[0].text }),
  )
  await page.evaluate(async () => {
    window.scenePack = await import('/__scene-export.mjs')
  })
  let before
  const temp = resolve(directory, filename)
  if (!checkOnly) {
    const [data, info] = await Promise.all([
      page.waitForEvent('download', { timeout: 120000 }),
      page.evaluate((name) => window.scenePack.exportModel(window.wonderland, name), filename),
    ])
    before = info
    console.log('Source scene', before)
    await data.saveAs(temp)
  }
  const file = await readFile(checkOnly ? output : temp)
  const summary = inspect(file)
  await page.route('**/__scene.glb', (route) => route.fulfill({ contentType: 'model/gltf-binary', body: file }))
  const after = await page.evaluate(() => window.scenePack.readModel(window.wonderland, '/__scene.glb'))
  if (before) assert.deepEqual(after, before, 'Source and GLTFLoader geometry differ')
  assert.equal(summary.meshNodes, after.meshCount)
  Object.assign(summary, after)
  console.log('GLTFLoader verified', summary)

  // Each image comes directly from WebGL after rendering the GLB alone.
  for (const name of ['overview', 'square', 'platform']) {
    const image = await page.evaluate((view) => window.scenePack.renderView(window.wonderland, view), name)
    await writeFile(resolve(directory, name + '.png'), Buffer.from(image.split(',')[1], 'base64'))
    console.log('Rendered GLB', name)
  }
  assert.deepEqual(errors, [])
  const manifest = JSON.stringify(summary, null, 2) + '\n'
  if (checkOnly) {
    assert.deepEqual(JSON.parse(await readFile(resolve(folder, 'index.json'), 'utf8')), summary)
  } else {
    await mkdir(folder, { recursive: true })
    await writeFile(output, file)
    await writeFile(resolve(folder, 'index.json'), manifest)
    await writeFile(resolve(folder, 'preview.png'), await readFile(resolve(directory, 'overview.png')))
  }
}
