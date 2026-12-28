/** Count submitted triangles by scenery section, using Three's own draw range. */
import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
export default async function ({ page, api, directory }) {
  await api('visibility', true)
  const report = await page.evaluate(() => {
    const w = window.wonderland
    let submitted = {},
      meshes = []
    const levels = []
    for (const [key, root] of Object.entries({
      terrain: w.field.root,
      mountains: w.peaks,
      forest: w.forest.root,
      village: w.village.root,
      train: w.rides.root,
      wondertree: w.tree.root,
    })) {
      root.traverse((node) => {
        if (!node.isMesh) return
        const fn = node.onBeforeRender
        node.onBeforeRender = function (renderer, scene, camera, g, ...args) {
          const first = g.drawRange.start,
            count = Math.min(g.drawRange.count, (g.index?.count || g.attributes.position.count) - first)
          const triangles = ((node.isInstancedMesh ? node.count : 1) * count) / 3
          submitted[key] = (submitted[key] || 0) + triangles
          meshes.push([key, node.name || node.parent.name || node.material.name, triangles])
          fn.call(this, renderer, scene, camera, g, ...args)
        }
      })
    }
    for (const level of [0, 1, 2, 3]) {
      w.setQuality(level, false)
      submitted = {}
      meshes = []
      w.advance(0.06)
      levels.push({ level, submitted, meshes: meshes.sort((a, b) => b[2] - a[2]), stats: { ...w.info().stats } })
    }
    return levels
  })
  for (const item of report) {
    console.log('Budget', item.level, JSON.stringify(item.submitted))
    if (!item.level) console.log('Top objects', JSON.stringify(item.meshes.slice(0, 24)))
  }
  await writeFile(resolve(directory, 'budget.json'), JSON.stringify(report, null, 2))
}
