import { Box3, Raycaster, Vector3 } from 'three'
import type { Wonderland } from '../core/experience'

type Kind = 'card' | 'snowman' | 'deer' | 'clock'
function area(kind: Kind, x: number, y: number, z: number, w: number, h: number, d: number) {
  const p = new Vector3(x, y, z)
  const box = new Box3().setFromCenterAndSize(p, new Vector3(w, h, d))
  return { kind, box, p }
}
const helpers = [
  area('card', -4.193, 0.71, 5.383, 0.73, 1.49, 0.77),
  area('snowman', -5.35, 1.15, 4.87, 1.23, 2.34, 1.04),
  area('deer', 8.11, 0.863, 5.47, 1.83, 1.94, 1.07),
  area('deer', 6.69, 0.6, 5.94, 1.34, 1.24, 1.01),
  area('clock', -9.45, 5.816, -4.35, 2.84, 1.78, 2.84),
]
const position = new Vector3()
export function pickNeighbour(ray: Raycaster, world: Wonderland) {
  let nearest: (typeof helpers)[number] | null = null
  let distance = Infinity
  for (const helper of helpers) {
    const point = ray.ray.intersectBox(helper.box, position)
    if (!point) continue
    const d = point.distanceTo(ray.ray.origin)
    if (d < distance && d >= world.camera.near) {
      distance = d
      nearest = helper
    }
  }
  return nearest ? { ...nearest, distance } : null
}

export function greet(world: Wonderland, which: NonNullable<ReturnType<typeof pickNeighbour>>) {
  const { kind, p } = which
  if (kind === 'card' || !world.village.interact(kind, world.frame.time)) return
  if (kind === 'clock') {
    world.sound.chime(p)
    const face = world.frame.eye.clone().sub(p)
    face.y = 0
    face.normalize().multiplyScalar(1.38).add(p)
    world.sparks.place(face, world.frame.time)
  } else {
    const point = p.clone()
    point.y = kind === 'snowman' ? 1.98 : p.y + 0.42
    world.sparkle(point)
  }
}
