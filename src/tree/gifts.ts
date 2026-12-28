import { Group, Mesh, MeshBasicMaterial, PlaneGeometry } from 'three'
import { radial as contact } from '../core/accents'
import { Batch, Craft, V, turn } from './craft'
import { parcel } from './ornaments'
import { OrnamentShop } from './materials'
import { radial, seedRandom, tau } from './types'

// Wrapping paper and the ribbon paired with it.
const paper = [
  [0xbd0c23, 0xf3bd50],
  [0x184936, 0xddac47],
  [0xf3dfae, 0xbd0923],
  [0x82132a, 0xefc66c],
  [0xc18a36, 0xa81320],
  [0x154634, 0xe3ded1],
  [0xa90f22, 0xefd6aa],
  [0xefe8d8, 0xab762e],
]

/** Gold-piped edges, a loose loop and a pressed paper tag on the
 * front. Dimensions are relative to each parcel's own lid. */
function haberdashery(g: Craft, w: number, h: number, d: number, band: number, style: number, stacked: boolean) {
  const s = Math.min(w, d)
  const trim = band === 0xf3bd50 || band === 0xefc66c ? 0xffe4a3 : 0xefbd5b
  const offset = s * 0.061,
    top = h * 0.5
  for (const side of [-1, 1]) {
    g.box('satin', trim, V(side * offset, 0.002, 0), V(0.004, h + 0.007, d + 0.006))
    g.box('satin', trim, V(0, 0.003, side * offset), V(w + 0.008, h + 0.008, 0.004))
  }
  if (!stacked && s > 0.36) {
    for (const sign of [-1, 1]) {
      const loop = (u: number, y: number, z: number) => V(sign * u * s, top + y * s, z * s)
      g.silk(
        'satin',
        band,
        [
          loop(0, 0.062, 0.01),
          loop(0.073, 0.16, 0.074),
          loop(0.148, 0.184, 0.115),
          loop(0.198, 0.127, 0.084),
          loop(0.15, 0.062, 0.044),
          loop(0.028, 0.028, 0.015),
        ],
        0.085 * s,
        V(0.49, 0.17, -sign),
        V(0.31, 0.13, -sign),
        undefined,
        9,
      )
    }
  }
  if (s < 0.39 || style % 3 === 1) return
  const direction = style % 2 ? 1 : -1
  const x = 0.184 * w * direction,
    z = d * 0.5 + 0.011
  const pos = V(x, top - 0.13, z)
  const tilt = turn(0, 0, 0.38 * direction)
  g.box('matte', 0xe4b768, pos, V(0.099, 0.132, 0.007), tilt)
  g.box('matte', 0xffefc9, pos.clone().add(V(0, 0, 0.003)), V(0.087, 0.119, 0.006), tilt)
  const hole = V(0, 0.041, 0.007).applyQuaternion(tilt).add(pos)
  g.ring('metal', 0xd29142, hole, 0.0085, 0.003, undefined, 8, 3)
  const thread = V(0.054 * direction, top + 0.008, d * 0.5 + 0.012)
  g.pole('satin', 0xf3ca74, thread, hole, 0.003, 0.003, 4)
  g.pole('satin', 0xf3ca74, thread, V(0, top + 0.015, 0.02), 0.003, 0.003, 4)
  const seal = V(0, -0.018, 0.008).applyQuaternion(tilt).add(pos)
  const red = style % 2 ? 0x9b1020 : 0x1d533f
  g.bead('satin', red, seal, V(0.024, 0.024, 0.006))
  for (let n = 0; n < 3; n++) {
    g.box('satin', 0xffdf92, seal.clone().add(V(0, 0, 0.006)), V(0.032, 0.004, 0.002), turn(0, 0, (tau * n) / 6))
  }
}

/** Batch all presents, including their contact shadows, into a few draws. */
export function presents(shop: OrnamentShop) {
  const group = new Group()
  group.name = 'Parcels for the village'
  const random = seedRandom(176787)
  const gifts = new Craft()
  const ao = new Batch()
  const canvas = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2)
  function packet(
    a: number,
    r: number,
    y: number,
    w: number,
    h: number,
    d: number,
    paint: number,
    rot: number,
    stacked = false,
  ) {
    const product = new Craft()
    const [wrap, ribbon] = paper[paint]
    parcel(product, w, h, d, wrap, ribbon, paint % 3 === 0 || paint === 7, false, stacked)
    haberdashery(product, w, h, d, ribbon, paint + Math.round(a * 42), stacked)
    const p = radial(a, r, y + h * 0.5)
    const q = turn(0, a + rot, 0)
    const chunks = product.finish()
    for (const item of chunks) {
      gifts.layer(item.finish).push(item.geometry, 0xffffff, p, q)
      item.geometry.dispose()
    }
    if (y === 0) {
      ao.push(canvas, 0x1d2443, radial(a, r, 0.036), q, V(w * 2.4, 1, d * 2.4))
      ao.uv.push(0, 1, 1, 1, 0, 0, 1, 0)
    }
  }
  for (let i = 0; i < 19; i++) {
    const a = ((i - 0.43) * tau) / 19 + (random() - 0.5) * 0.032
    const r = 2.79 + random() * 0.183
    const w = 0.59 + random() * 0.215,
      h = 0.34 + random() * 0.31,
      d = 0.49 + random() * 0.21
    const rot = (random() - 0.5) * 0.46
    const paint = (7 * i + Math.floor(random() * 3)) % paper.length
    const stacked = i % 3 === 0 || i === 1
    packet(a, r, 0, w, h, d, paint, rot, stacked)
    if (stacked) {
      packet(a + 0.016, r + 0.043, h + 0.006, w * 0.6, 0.242, d * 0.72, (paint + 2) % paper.length, rot + 0.32)
    }
    if (i % 3 !== 2) {
      packet(
        a + 0.154 + 0.023 * Math.cos(4.1 * i),
        3.42 + 0.024 * Math.sin(3.84 * i),
        0,
        0.276 + random() * 0.074,
        0.241 + random() * 0.18,
        0.246,
        (paint + 5) % paper.length,
        -rot,
      )
    }
  }
  canvas.dispose()
  for (const { geometry, finish } of gifts.finish()) {
    const mesh = new Mesh(geometry, shop.materials[finish])
    mesh.castShadow = mesh.receiveShadow = true
    group.add(mesh)
  }
  const shadow = new Mesh(
    ao.build(),
    new MeshBasicMaterial({
      map: contact(),
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      opacity: 0.71,
    }),
  )
  shadow.renderOrder = -2
  group.add(shadow)
  return group
}
