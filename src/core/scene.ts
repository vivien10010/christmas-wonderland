import type { Object3D, Vector3 } from 'three'
export type Quality = 0 | 1 | 2 | 3
export interface Frame {
  time: number // absolute elapsed seconds since launch
  dt: number // seconds, clamped
  eye: Vector3 // camera world location
  quality: Quality
  treeLight: number // 0..1 bottom-up fraction
  starLight: number // 0..1
  wheelLight: number // 0..1 sequential fade
  townLight: number // 0..1 sequential fade
  brilliance: number // 0..1.4 UI brightness, default 1
  showTime: number // -1 for normal, 0..26 for ceremony
}
export interface Part {
  root: Object3D
  update(f: Frame): void
}
export interface Shot {
  eye: Vector3
  target: Vector3
  fov?: number
}
