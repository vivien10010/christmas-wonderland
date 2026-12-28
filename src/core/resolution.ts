import { BufferAttribute, type BufferGeometry, type Object3D } from 'three'
import type { Quality } from './scene'

/** The levels share the same positions, colours and normals. Their complete
 * element lists live in one immutable GPU buffer, even during live changes. */
export function indexLevels(geometry: BufferGeometry, low: number[], mid: number[]) {
  const source = geometry.index!
  const indices =
    geometry.attributes.position.count > 65535
      ? new Uint32Array(source.count + low.length + mid.length)
      : new Uint16Array(source.count + low.length + mid.length)
  indices.set(source.array, 0)
  indices.set(mid, source.count)
  indices.set(low, source.count + mid.length)
  geometry.setIndex(new BufferAttribute(indices, 1))
  const full = [0, source.count]
  geometry.userData.near = full
  geometry.userData.levels = [[source.count + mid.length, low.length], [source.count, mid.length], full, full]
  geometry.setDrawRange(0, source.count)
}
export function resolveLevels(root: Object3D, quality: Quality) {
  root.traverse((item) => {
    if (!('geometry' in item)) return
    const geo = item.geometry as BufferGeometry
    const resolution = geo.userData.levels?.[quality]
    if (resolution) geo.setDrawRange(resolution[0], resolution[1])
  })
}

/** Reconnect an existing indexed height grid. All cells share every edge
 * vertex with their neighbours, including the boundary of a denser region. */
export function coarseGrid(nx: number, nz: number, keepX: (i: number) => boolean, keepZ: (j: number) => boolean) {
  const out: number[] = []
  let prev = 0
  for (let j = 1; j <= nz; j++) {
    if (j !== nz && !keepZ(j)) continue
    let left = 0
    for (let i = 1; i <= nx; i++) {
      if (i !== nx && !keepX(i)) continue
      const a = prev * (nx + 1),
        b = j * (nx + 1)
      out.push(a + left, b + left, a + i, b + left, b + i, a + i)
      left = i
    }
    prev = j
  }
  return out
}
