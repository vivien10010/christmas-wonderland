/**
 * Produce standalone, metre-scale GLBs from the full-detail in-app ornaments.
 * node scripts/ornaments.mjs          export + round-trip verification
 * node scripts/ornaments.mjs --check  verify existing files, without writing
 */
import assert from 'node:assert/strict'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const destination = new URL('../assets/ornaments/', import.meta.url)
const checkOnly = process.argv.includes('--check')
if (!checkOnly) await mkdir(destination, { recursive: true })

// Bundle the same Three revision as the project. No browser, server, network
// access, additional packages, temporary files or render context are required.
const { build } = createRequire(import.meta.resolve('vite'))('esbuild')
const source = await build({
  stdin: {
    contents: `
      export * as T from 'three'
      export { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
      export { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
      export { OrnamentShop } from './src/tree/materials.ts'
      export { catalog } from './src/tree/types.ts'
    `,
    resolveDir: root,
  },
  bundle: true,
  format: 'esm',
  write: false,
})
const url = 'data:text/javascript;base64,' + Buffer.from(source.outputFiles[0].contents).toString('base64')
const { T, GLTFExporter, GLTFLoader, OrnamentShop, catalog } = await import(url)
const exporter = new GLTFExporter()
const loader = new GLTFLoader()
const shop = new OrnamentShop()

// GLTFExporter uses FileReader for binary Blob assembly in the browser.
const previousReader = globalThis.FileReader
if (!previousReader)
  globalThis.FileReader = class {
    async readAsArrayBuffer(blob) {
      this.result = await blob.arrayBuffer()
      this.onloadend()
    }
  }

const peak = (c) => Math.max(c.r, c.g, c.b)
const vector = new T.Vector3()
const round = (n) => Number(n.toFixed(6))
const components = (v) => v.toArray().map(round)
const finiteUnit = (x) => Number.isFinite(x) && x >= 0 && x <= 1
const close = (actual, expected, label) => assert(Math.abs(actual - expected) < 1e-6, label + ' mismatch')
function sameArray(actual, expected, label) {
  assert.equal(actual.length, expected.length, label + ' length')
  for (let i = 0; i < actual.length; i++) {
    if (Math.abs(actual[i] - expected[i]) < 1e-6) continue
    assert.fail(label + ' differs at component ' + i)
  }
}

/**
 * Standard glTF emission is a material property. Partition the original light
 * string by LED hue, retaining every vertex, index and normal exactly once.
 */
function bulbs(g) {
  const groups = new Map()
  const slots = []
  const indices = []
  const colors = g.getAttribute('color')
  for (let i = 0; i < colors.count; i++) {
    const rgb = new T.Color().fromBufferAttribute(colors, i)
    const key = rgb.toArray().join(',')
    if (!groups.has(key)) groups.set(key, { rgb, old: [], faces: [] })
    const group = groups.get(key)
    slots[i] = group
    indices[i] = group.old.push(i) - 1
  }
  assert.equal(groups.size, 4)
  for (let j = 0; j < g.index.count; j += 3) {
    const a = g.index.getX(j),
      b = g.index.getX(j + 1),
      c = g.index.getX(j + 2)
    const group = slots[a]
    assert(group === slots[b] && group === slots[c], 'Each LED face must have a single hue')
    group.faces.push(indices[a], indices[b], indices[c])
  }
  return [...groups.values()].map(({ rgb, old, faces }, i) => {
    const part = new T.BufferGeometry()
    for (const name of ['position', 'normal', 'color']) {
      const attr = g.getAttribute(name)
      const array = new Float32Array(old.length * 3)
      old.forEach((vertex, n) => vector.fromBufferAttribute(attr, vertex).toArray(array, 3 * n))
      part.setAttribute(name, new T.BufferAttribute(array, 3))
    }
    part.setIndex(faces)
    const hue = rgb.multiplyScalar(1 / peak(rgb))
    return { geometry: part, finish: 'luminous', suffix: '_LED_' + (i + 1), hue }
  })
}

function portableMaterial(finish, hue) {
  if (finish === 'luminous' || finish === 'ice') {
    const color = hue?.clone() ?? (finish === 'ice' ? new T.Color(0.47, 0.78, 1) : new T.Color(1, 0.48, 0.075))
    return new T.MeshStandardMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      metalness: 0.09,
      roughness: 0.33,
      emissive: color.multiplyScalar(hue ? 0.54 : 0.44),
    })
  }
  const mat = shop.materials[finish].clone()
  if (finish === 'metal' || finish === 'glass') {
    // Avoid narrow, clipped highlights in unfamiliar studio environments.
    mat.metalness = finish === 'metal' ? 0.73 : 0.12
    mat.roughness = finish === 'metal' ? 0.209 : 0.118
    mat.clearcoat = 0.63
    mat.clearcoatRoughness = 0.16
    mat.ior = 1.5
  }
  return mat
}

function modelFor(item) {
  const scene = new T.Scene()
  scene.name = 'Christmas Wonderland'
  const model = new T.Group()
  model.name = 'CW_' + item.kind
  model.userData = { kind: item.kind, nameZh: item.name, nameEn: item.en }
  scene.add(model)
  let vertices = 0,
    triangles = 0
  const originalBounds = new T.Box3()
  for (const { geometry, finish } of shop.parts(item.kind)) {
    // Do not use the centred & resized gallery thumbnail transform.
    vertices += geometry.attributes.position.count
    triangles += geometry.index.count / 3
    geometry.computeBoundingBox()
    originalBounds.union(geometry.boundingBox)
    const parts =
      item.kind === 'lights' && finish === 'luminous' ? bulbs(geometry) : [{ geometry: geometry.clone(), finish }]
    for (const part of parts) {
      const g = part.geometry
      const colors = g.attributes.color.array
      const maximum = Math.max(...colors)
      // COLOR_0 is linear and bounded. Apply a single gain per material,
      // preserving the ratios between facets, instead of clipping channels.
      if (maximum > 1) for (let i = 0; i < colors.length; i++) colors[i] /= maximum
      assert(colors.every(finiteUnit))
      const material = portableMaterial(part.finish, part.hue)
      material.name = item.kind + '_' + part.finish + (part.suffix ?? '')
      const mesh = new T.Mesh(g, material)
      mesh.name = 'CW_' + material.name
      model.add(mesh)
    }
  }
  return { scene, vertices, triangles, originalBounds }
}

function validateContainer(bytes) {
  assert.equal(bytes.readUInt32LE(0), 0x46546c67, 'GLB magic')
  assert.equal(bytes.readUInt32LE(4), 2, 'GLB version')
  assert.equal(bytes.readUInt32LE(8), bytes.length)
  const size = bytes.readUInt32LE(12)
  assert.equal(size % 4, 0)
  assert.equal(bytes.readUInt32LE(16), 0x4e4f534a)
  const json = JSON.parse(bytes.subarray(20, 20 + size).toString('utf8'))
  assert.equal(json.asset.version, '2.0')
  assert.equal(json.buffers.length, 1)
  assert(!json.buffers[0].uri && !json.images, 'The export must be self-contained')
  assert(!json.extensionsRequired?.length)
  const binary = 20 + size
  assert.equal(bytes.readUInt32LE(binary + 4), 0x004e4942)
  assert.equal(bytes.readUInt32LE(binary) + binary + 8, bytes.length)
  for (const v of json.bufferViews) {
    assert.equal((v.byteOffset ?? 0) % 4, 0)
    assert((v.byteOffset ?? 0) + v.byteLength <= json.buffers[0].byteLength)
  }
}

function meshes(scene) {
  const all = []
  scene.traverse((o) => {
    if (o.isMesh) all.push(o)
  })
  return all
}

function describeMaterial(m) {
  return {
    name: m.name,
    metallic: round(m.metalness),
    roughness: round(m.roughness),
    alpha: round(m.opacity),
    emissiveLinear: components(m.emissive),
    ...(m.clearcoat > 0 ? { clearcoat: round(m.clearcoat), clearcoatRoughness: round(m.clearcoatRoughness) } : {}),
  }
}

async function readback(bytes, reference) {
  validateContainer(bytes)
  const data = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)
  const { scene } = await loader.parseAsync(data, '')
  const actual = meshes(scene)
  const expected = meshes(reference.scene)
  assert.equal(actual.length, expected.length)
  let vertices = 0,
    triangles = 0
  const materials = []
  for (const m of actual) {
    const counterpart = expected.find((o) => o.name === m.name)
    assert(counterpart, 'Missing source mesh for ' + m.name)
    const g = m.geometry,
      original = counterpart.geometry
    const count = g.attributes.position.count
    for (const name of ['position', 'normal', 'color']) {
      const a = g.getAttribute(name)
      assert.equal(a.count, count)
      assert.equal(a.itemSize, 3)
      sameArray(a.array, original.getAttribute(name).array, m.name + ' ' + name)
    }
    assert(g.attributes.color.array.every(finiteUnit))
    for (let j = 0; j < count; j++)
      close(vector.fromBufferAttribute(g.attributes.normal, j).length(), 1, 'normal length')
    assert.equal(g.index.count % 3, 0)
    assert(g.index.array.every((i) => i < count))
    sameArray(g.index.array, original.index.array, m.name + ' indices')
    vertices += count
    triangles += g.index.count / 3
    const mat = m.material,
      source = counterpart.material
    assert(mat.isMeshStandardMaterial && mat.vertexColors)
    assert.equal(mat.side, source.side)
    assert.equal(mat.transparent, source.transparent)
    assert(finiteUnit(mat.opacity) && finiteUnit(mat.metalness) && finiteUnit(mat.roughness))
    assert(mat.emissive.toArray().every(finiteUnit))
    assert.deepEqual(describeMaterial(mat), describeMaterial(source))
    materials.push(describeMaterial(mat))
  }
  assert.equal(vertices, reference.vertices)
  assert.equal(triangles, reference.triangles)
  const bounds = new T.Box3().setFromObject(scene, true)
  for (const key of ['min', 'max'])
    close(bounds[key].distanceTo(reference.originalBounds[key]), 0, 'raw bounding box')
  const sizeMeters = components(bounds.getSize(vector))
  assert(sizeMeters.every((v) => v > 0))
  for (const mesh of [...actual, ...expected]) {
    mesh.geometry.dispose()
    mesh.material.dispose()
  }
  return { vertices, triangles, sizeMeters, materials }
}

try {
  const items = []
  for (const item of catalog) {
    const file = item.kind + '.glb'
    const path = new URL(file, destination)
    const reference = modelFor(item)
    if (!checkOnly) {
      const glb = await exporter.parseAsync(reference.scene, { binary: true, onlyVisible: true })
      await writeFile(path, new Uint8Array(glb))
    }
    const bytes = await readFile(path)
    const report = await readback(bytes, reference)
    items.push({ ...item, file, bytes: bytes.length, ...report })
    console.log(
      file.padEnd(16),
      report.vertices,
      'vertices /',
      report.triangles,
      'triangles /',
      report.sizeMeters.join(' × '),
      'm',
    )
  }
  assert.equal(items.length, 17)
  const sum = (field) => items.reduce((acc, item) => acc + item[field], 0)
  const manifest = {
    project: 'Christmas Wonderland',
    format: 'glTF 2.0',
    unit: 'metre',
    up: '+Y',
    front: '+Z',
    totals: { files: items.length, bytes: sum('bytes'), vertices: sum('vertices'), triangles: sum('triangles') },
    items,
  }
  const index = new URL('index.json', destination)
  if (checkOnly) assert.deepEqual(JSON.parse(await readFile(index, 'utf8')), manifest)
  else await writeFile(index, JSON.stringify(manifest, null, 2) + '\n')
  console.log('GLTFLoader round trip passed.', manifest.totals)
} finally {
  shop.dispose()
  if (!previousReader) delete globalThis.FileReader
}
