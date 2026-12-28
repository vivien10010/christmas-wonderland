import {
  AdditiveBlending,
  DataTexture,
  LinearFilter,
  Mesh,
  MeshBasicMaterial,
  NormalBlending,
  Object3D,
  PlaneGeometry,
  RGBAFormat,
} from 'three'

let feather: DataTexture
const disc = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2)
export function radial() {
  if (feather) return feather
  const pixels = new Uint8Array(128 * 128 * 4)
  for (let y = 0; y < 128; y++)
    for (let x = 0; x < 128; x++) {
      const r = ((x - 63.5) ** 2 + (y - 63.5) ** 2) / 4096
      const o = (128 * y + x) * 4
      pixels[o] = pixels[o + 1] = pixels[o + 2] = 255
      pixels[o + 3] = Math.round(255 * Math.max(0, (Math.exp(-4 * r) - 0.0183) / 0.9817))
    }
  feather = new DataTexture(pixels, 128, 128, RGBAFormat)
  feather.magFilter = feather.minFilter = LinearFilter
  feather.needsUpdate = true
  return feather
}

/** A small, feathered contact shadow or bounce of light on the surface of the snow. */
export function pool(
  parent: Object3D,
  x: number,
  z: number,
  width: number,
  depth: number,
  color: number,
  opacity: number,
  additive = false,
  y = 0.032,
) {
  const mesh = new Mesh(
    disc,
    new MeshBasicMaterial({
      map: radial(),
      color,
      opacity,
      transparent: true,
      depthWrite: false,
      blending: additive ? AdditiveBlending : NormalBlending,
    }),
  )
  mesh.position.set(x, y, z)
  mesh.scale.set(width, 1, depth)
  mesh.renderOrder = additive ? -1 : -2
  parent.add(mesh)
  return mesh
}
