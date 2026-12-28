/**
 * Run from the repository root with node src/tree/verify.mjs.
 * Real Three geometry, transforms and raycasts, no browser or GPU needed.
 * Only the texture canvas and storage are replaced for this CPU test.
 */
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'

// Use the compiler bundled with this project's Vite, in memory.
const { build } = createRequire(import.meta.resolve('vite'))('esbuild')
const source = await build({
  stdin: {
    contents:
      "export * as T from 'three'; export * from './src/tree/index.ts'; export { storageKey } from './src/tree/design.ts'",
    resolveDir: process.cwd(),
  },
  bundle: true,
  format: 'esm',
  write: false,
})
const moduleURL = 'data:text/javascript;base64,' + Buffer.from(source.outputFiles[0].contents).toString('base64')
const { T, ChristmasTree, catalog, storageKey } = await import(moduleURL)

const drawing = {
  beginPath() {},
  moveTo() {},
  quadraticCurveTo() {},
  stroke() {},
  save() {},
  restore() {},
  translate() {},
}
const doc = { createElement: () => ({ getContext: () => drawing }) }
let data = null,
  writes = 0
const memory = {
  getItem(key) {
    assert.equal(key, storageKey)
    return data
  },
  setItem(key, value) {
    assert.equal(key, storageKey)
    data = value
    writes++
  },
}
const previous = ['document', 'localStorage'].map((key) => Object.getOwnPropertyDescriptor(globalThis, key))
Object.defineProperty(globalThis, 'document', { configurable: true, value: doc })
Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: memory })

const tree = new ChristmasTree()
const eye = new T.Vector3(0, 6.8, 29)
const ray = (x, y, z) => new T.Raycaster(eye, new T.Vector3(x, y, z).sub(eye).normalize())
const frame = {
  time: 0,
  dt: 1 / 60,
  eye,
  quality: 2,
  treeLight: 1,
  starLight: 1,
  wheelLight: 1,
  townLight: 1,
  brilliance: 1,
  showTime: -1,
}
function advance(extra = {}) {
  frame.time += frame.dt
  tree.update({ ...frame, ...extra })
  tree.root.updateMatrixWorld(true)
}
function visibleTriangles(quality) {
  advance({ quality })
  let count = 0
  tree.root.traverseVisible((m) => {
    if (!m.isMesh) return
    const g = m.geometry
    const instances = m.isInstancedMesh ? m.count : g.isInstancedBufferGeometry ? g.instanceCount : 1
    count += (instances * (g.index?.count ?? g.attributes.position.count)) / 3
  })
  return count
}
function checkStar(visible) {
  const topper = tree.root.getObjectByName('Ornaments · topper')
  assert.equal(topper.visible, visible)
  assert.equal(topper.count, visible ? 1 : 0)
}
function saved() {
  return JSON.parse(data)
}
function snapshot(item) {
  return saved().items.find((o) => o.id === item.id)
}
function mustDispose(geometry) {
  let disposed = false
  geometry.addEventListener('dispose', () => {
    disposed = true
  })
  return () => assert(disposed, 'outdated geometry should have been disposed')
}

try {
  assert.equal(catalog.length, 17)
  assert(tree.hasTopper && tree.count > 0 && !tree.canUndo && !tree.canRedo)
  const initial = tree.count
  const lod = [0, 1, 2, 3].map(visibleTriangles)
  assert(lod[0] < lod[2] && lod[2] < lod[3])
  for (const { kind } of catalog) {
    const model = tree.thumbnail(kind)
    const size = new T.Box3().setFromObject(model, true).getSize(new T.Vector3())
    assert(Math.abs(Math.max(size.x, size.y) - 1.8) < 0.001, kind + ' thumbnail framing')
  }

  // Strings have their own switch. Removing a topper keeps the other work.
  tree.setLights('ice', 'off')
  advance({ treeLight: 0 })
  checkStar(true)
  const star = tree.pick(ray(0, 9.92, 0))
  assert.equal(star.kind, 'topper')
  tree.select(star.id)
  tree.remove()
  advance({ starLight: 0 })
  assert.equal(tree.hasTopper, false)
  checkStar(false)
  assert.equal(tree.count, initial - 1)
  tree.undo()
  advance()
  checkStar(true)
  tree.clear()
  advance({ treeLight: 0, starLight: 0 })
  checkStar(false)
  assert(!tree.hasTopper && tree.count === 0 && tree.mode === 'off')

  // The light-up show is transient, including a temporary star on a bare fir.
  const beforeShow = data
  advance({ showTime: 9, treeLight: 1, starLight: 1 })
  checkStar(true)
  assert(!tree.hasTopper && tree.count === 0)
  advance({ treeLight: 0, starLight: 0 })
  checkStar(false)
  assert.equal(beforeShow, data)
  tree.undo()
  assert.equal(tree.count, initial)
  tree.redo()
  assert.equal(tree.count, 0)
  assert(!tree.hit(ray(10, 5, 0)))
  assert.equal(tree.place(ray(10, 5, 0), 'red'), null)

  for (const { kind } of catalog) {
    const pointer = ray(0.21, 4.7, 2.1)
    const preview = tree.preview(pointer, kind)
    assert(preview && tree.count === 0)
    const pos = tree.place(pointer, kind)
    assert(pos && pos.distanceTo(preview) < 1e-6)
    assert.equal(tree.count, 1)
    assert.equal(tree.selected.kind, kind)
    const id = tree.selected.id
    assert.equal(tree.pick(ray(...pos.toArray()))?.id, id, kind + ' hit test')
    const previousGeometry = ['lights', 'ribbon'].includes(kind)
      ? mustDispose(tree.root.getObjectByName('Hand-wrapped ' + kind).geometry)
      : null
    const startWrites = writes
    for (let i = 0; i < 15; i++) tree.transform(1 + i * 0.03, i * 2, false)
    assert.equal(writes, startWrites)
    tree.transform(1.42, 28, true)
    previousGeometry?.()
    assert.equal(writes, startWrites + 1)
    assert.equal(snapshot(tree.selected).scale, 1.42)
    tree.undo()
    assert.equal(tree.selected.scale, 1)
    tree.redo()
    assert.equal(tree.selected.angle, 28)
    const moving = ray(-0.81, 2.6, 2.2)
    assert(tree.preview(moving, kind, id))
    tree.cancelPreview()
    assert.equal(tree.count, 1)
    assert(tree.place(moving, kind, id))
    assert.equal(tree.selected.id, id)
    assert.equal(snapshot(tree.selected).angle, 28)
    assert.equal(tree.count, 1)
    tree.remove()
    assert.equal(tree.count, 0)
  }

  // Raycasts from all sides, plus a full drag on a branch with perspective.
  for (let j = 0; j < 12; j++) {
    const angle = (j * Math.PI) / 6
    eye.set(19 * Math.sin(angle), 5.4, 19 * Math.cos(angle))
    const pos = tree.place(ray(0, 4, 0), 'red')
    assert(pos && pos.dot(eye) > 0)
    assert.equal(tree.pick(ray(...pos.toArray()))?.id, tree.selected.id)
    tree.remove()
  }
  eye.set(0, 6.8, 29)
  tree.randomize()
  tree.setLights('rainbow', 'chase')
  assert(tree.save())
  const written = saved()
  const copy = new ChristmasTree()
  assert(copy.save())
  assert.deepEqual(saved(), written)
  copy.dispose()

  // Broken JSON and unavailable storage must not block editing in memory.
  data = '{'
  const recovered = new ChristmasTree()
  assert.equal(recovered.count, initial)
  recovered.dispose()
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    get() {
      throw Error('Storage is disabled')
    },
  })
  const noDisk = new ChristmasTree()
  noDisk.clear()
  assert(noDisk.count === 0 && !noDisk.save())
  noDisk.undo()
  assert.equal(noDisk.count, initial)
  noDisk.dispose()
  console.log('Tree passed ✓ 17 models, 12 angles, snapping, history, storage, disposal, temporary show star.')
  console.log('Visible triangles by quality at the opening distance:', lod.join(' / '))
} finally {
  tree.dispose()
  for (const [i, key] of ['document', 'localStorage'].entries()) {
    if (previous[i]) Object.defineProperty(globalThis, key, previous[i])
    else delete globalThis[key]
  }
}
