// Project exterior geometry into the swept volume of each fairground ride.
import assert from 'node:assert/strict'
export default async function ({ page, api }) {
  await api('visibility', true)
  await api('advance', 0.05)
  const report = await page.evaluate(() => {
    const w = window.wonderland,
      { wheel, track } = w.rides
    w.scene.updateMatrixWorld(true)
    const eye = wheel.center.clone()
    const p = eye.clone(),
      lp = eye.clone(),
      m = wheel.inverse.clone(),
      i = wheel.inverse.clone()
    const ring = 4.25,
      axle = wheel.suspensions[0].matrix.elements[14]
    const exterior = {},
      coach = {}
    const coord = (vec) => vec.toArray().map((i) => Number(i.toFixed(2)))
    let count = 0
    function add(map, key, p) {
      const a = (map[key] ??= { hits: 0, examples: [] })
      const pos = coord(p)
      if (!a.low || a.low[1] > pos[1]) a.low = pos
      if (a.hits++ < 3 || a.hits % 17 === 0) a.examples.push(pos)
    }
    // Dense samples cover the swept volume down to 6 cm along the rail.
    const rails = Array.from({ length: Math.ceil(track.length / 0.06) }, (_, n) => track.point(n * 0.06))
    const trackCells = new Map()
    for (const p of rails)
      for (let x = -1; x <= 1; x++)
        for (let z = -1; z <= 1; z++) {
          const key = (Math.floor(p.x) + x) * 10000 + Math.floor(p.z) + z
          if (!trackCells.has(key)) trackCells.set(key, [])
          trackCells.get(key).push(p)
        }
    function test(node, p, instance) {
      ++count
      const key = node.name || node.parent.name || node.material.name
      // Local cabin spans y -0.83...0.035, depth +/-0.50 and width 0.93.
      lp.copy(p).applyMatrix4(wheel.inverse)
      if (Math.abs(lp.z - axle) < 0.501) {
        const near = Math.hypot(Math.max(0, Math.abs(lp.x) - 0.47), Math.max(0, Math.abs(lp.y + 0.398) - 0.433))
        const far = Math.hypot(Math.abs(lp.x) + 0.47, Math.abs(lp.y + 0.398) + 0.433)
        if (near <= ring && far >= ring) add(exterior, key, p)
      }
      if (p.y > 0.28 && p.y < 3.1) {
        const road = trackCells.get(Math.floor(p.x) * 10000 + Math.floor(p.z))
        if (road?.some((v) => p.y - v.y > 0.1 && p.y - v.y < 2.08 && Math.hypot(p.x - v.x, p.z - v.z) < 0.59))
          add(coach, key + (node.isInstancedMesh ? instance : ''), p)
      }
    }
    for (const root of [w.village.root, w.tree.root, w.forest.root, w.rides.root])
      root.traverseVisible((node) => {
        if (!node.isMesh || node.material.transparent || node.isSkinnedMesh || node.name.includes('shadow')) return
        let isCar = false,
          isRail = false,
          isStructure = false
        for (let a = node; a && a !== root; a = a.parent) {
          if (a === wheel.base) isStructure = true
          if (a.name?.includes('Nord Express')) isCar = true
          if (/track|rail|sleep|ballast|bridge|tunnel|viaduct/i.test(a.name)) isRail = true
        }
        if (isCar || isRail) return
        for (let n = 0; n < (node.isInstancedMesh ? node.count : 1); n++) {
          m.copy(node.matrixWorld)
          if (node.isInstancedMesh) {
            node.getMatrixAt(n, i)
            m.multiply(i)
            if (Math.abs(m.elements[12]) > 22 || Math.abs(m.elements[14]) > 16) continue
          }
          const pos = node.geometry.getAttribute('position')
          for (let k = 0; k < pos.count; k++) {
            p.fromBufferAttribute(pos, k).applyMatrix4(m)
            if (isStructure) {
              if (p.y > 0.29 && p.y < 2.9) {
                const road = trackCells.get(Math.floor(p.x) * 10000 + Math.floor(p.z))
                if (
                  road?.some((v) => p.y - v.y > 0.09 && p.y - v.y < 2.19 && Math.hypot(p.x - v.x, p.z - v.z) < 0.62)
                )
                  add(coach, node.name, p)
              }
              continue
            }
            test(node, p, n)
          }
        }
      })
    return { count, exterior, coach, len: track.length, axle }
  })
  console.log('Swept envelopes', JSON.stringify(report))
  assert.ok(report.count > 100000)
  assert.deepEqual(report.exterior, {})
  assert.deepEqual(report.coach, {})
}
