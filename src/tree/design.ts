import { gift, keyFor, readRecord } from '../core/postcard'
import { MathUtils, Vector3 } from 'three'
import {
  catalog,
  garlandDistance,
  isCrown,
  isWrap,
  radial,
  radius,
  seedRandom,
  sizes,
  starY,
  tau,
  wireY,
  type Design,
  type Kind,
  type Mount,
  type Placed,
} from './types'

export const storageKey = keyFor('christmas-wonderland.tree.v1')

export function locate(p: Placed, sites: Mount[], target = new Vector3()) {
  if (isCrown(p.kind)) return target.set(0, starY, 0)
  const m = sites[p.site]
  const { drop, offset, radius: extent } = sizes[p.kind]
  const d = m.r + offset * p.scale
  // Scaling a low ornament must never push it through a parcel or the ground.
  const y = Math.max(0.915 + extent * p.scale, m.y - p.scale * drop)
  return target.set(d * Math.sin(m.a), y, d * Math.cos(m.a))
}

export function restore(sites: Mount[]): Design | null {
  try {
    const value = readRecord(storageKey)
    const data = value ? (JSON.parse(value) as Design) : gift?.tree
    if (!data) return null
    if (
      !Array.isArray(data.items) ||
      !['warm', 'rainbow', 'ice', 'rose'].includes(data.color) ||
      !['steady', 'twinkle', 'chase', 'off'].includes(data.mode)
    )
      return null
    const ids = new Set<number>()
    const seats = new Set<number>()
    let crown = false
    const items: Placed[] = []
    for (const p of data.items) {
      if (
        !p ||
        !Number.isSafeInteger(p.id) ||
        p.id < 1 ||
        p.id >= Number.MAX_SAFE_INTEGER ||
        ids.has(p.id) ||
        !catalog.some((c) => c.kind === p.kind) ||
        !Number.isInteger(p.site) ||
        !Number.isFinite(p.angle) ||
        !Number.isFinite(p.scale)
      )
        continue
      if (isCrown(p.kind)) {
        if (crown) continue
        crown = true
      } else {
        if (!sites[p.site]) continue
        const index = p.site + (isWrap(p.kind) ? sites.length : 0)
        if (seats.has(index)) continue
        seats.add(index)
      }
      ids.add(p.id)
      items.push({
        id: p.id,
        kind: p.kind,
        site: p.site,
        scale: MathUtils.clamp(p.scale, 0.55, 1.8),
        angle: MathUtils.clamp(p.angle, -180, 180),
      })
    }
    return { color: data.color, mode: data.mode, items }
  } catch {
    return null
  }
}

const festive: Kind[] = [
  'red',
  'gold',
  'red',
  'gold',
  'red',
  'gold',
  'red',
  'bell',
  'silver',
  'red',
  'star',
  'flake',
  'bow',
]
const assortment: Kind[] = [
  'red',
  'gold',
  'silver',
  'bow',
  'ginger',
  'bell',
  'deer',
  'crystal',
  'cane',
  'star',
  'gift',
  'flake',
  'red',
  'gold',
]
export function decorate(sites: Mount[], surprise = false): Design {
  const random = seedRandom(surprise ? Math.floor(Math.random() * 4294967296) : 0xb71fca15)
  const crown: Kind = surprise ? (['topper', 'sunburst', 'iceStar'] as const)[Math.floor(random() * 3)] : 'topper'
  const items: Placed[] = [{ kind: crown, id: 1, scale: 1, angle: 0, site: -1 }]
  const occupied: { p: Vector3; r: number }[] = []
  const q = new Vector3()
  const taken = new Set<number>()
  function at(kind: Kind, a: number, y: number, scale: number, angle: number) {
    const target = radial(a, radius(y, a) + sizes[kind].offset * scale, y)
    const p: Placed = { id: items.length + 1, kind, site: 0, scale, angle }
    let which = -1,
      best = 0.154
    const r = sizes[kind].radius * scale
    for (let i = 0; i < sites.length; i++) {
      const site = sites[i]
      if (taken.has(i) || Math.abs(site.y - y - sizes[kind].drop * scale) > 0.42) continue
      p.site = i
      locate(p, sites, q)
      if (q.y < 1.02 || q.y > 8.93) continue
      let score = target.distanceToSquared(q)
      if (score > best) continue
      score += 0.63 * Math.max(0, r + 0.062 - garlandDistance(q.y, site.a)) ** 2
      if (score > best || occupied.some((o) => o.p.distanceToSquared(q) < (r + o.r + 0.101) ** 2)) continue
      best = score
      which = i
    }
    if (which >= 0) {
      p.site = which
      items.push(p)
      taken.add(which)
      occupied.push({ p: locate(p, sites), r })
    }
  }
  if (!surprise) {
    // A staggered ribbon of crimson bows leads the eye from the gifts to the star.
    for (const [a, y, k, rot] of [
      [-0.73, 1.93, 1.03, -13],
      [0.53, 2.93, 1.1, 8],
      [-0.23, 4.1, 1.1, 5],
      [-1.03, 5.23, 0.96, -11],
      [0.61, 6.02, 0.93, -6],
      [-0.13, 7.73, 0.83, 11],
      [2.3, 2.28, 0.98, 9],
      [3.4, 3.69, 1.05, -7],
      [-1.99, 5.32, 1, -6],
      [2.52, 6.94, 0.85, 8],
    ])
      at('bow', a, y, k, rot)
  }
  const palette = surprise ? assortment : festive
  for (let t = -0.32; t < 7.67;) {
    const a = t * tau
    const y = (wireY(t) + wireY(t + 1)) * 0.5 + (random() - 0.5) * 0.18
    const kind = palette[Math.floor(random() * palette.length)]
    const scale = (0.89 + 0.33 * random()) * (1 - 0.019 * y)
    at(kind, a, y, scale, Math.round((random() - 0.5) * 32) || 0)
    t += (0.68 + 0.27 * random()) / Math.hypot(0.96, tau * (radius(y, a) + 0.22))
  }
  for (let j = 0; j < 37; j++) {
    const kind: Kind = surprise
      ? assortment[j % assortment.length]
      : (['red', 'gold', 'star', 'silver'][j % 4] as Kind)
    at(kind, random() * tau, 1 + random() * 7.56, 0.7 + random() * 0.22, random() * 12 - 6)
  }
  if (!surprise) balanceBaubles(items, sites)
  if (surprise) {
    for (const [i, kind] of (['ribbon', 'lights'] as const).entries()) {
      const y = 2.09 + i * 3.24 + random() * 1.7
      const site = sites.findIndex((s) => Math.abs(s.y - y) < 0.12)
      if (site >= 0) items.push({ id: items.length + 1, kind, site, scale: 1, angle: 0 })
    }
  }
  return {
    items,
    color: surprise ? (['warm', 'rainbow', 'rose', 'ice'] as const)[Math.floor(random() * 4)] : 'warm',
    mode: surprise && random() < 0.27 ? 'chase' : 'twinkle',
  }
}

/** Keep recurring glass finishes apart, including pairs that only overlap
 * in the three-quarter view. Small offsets in projected depth break rows. */
function balanceBaubles(items: Placed[], sites: Mount[]) {
  const placed: { pos: Vector3; kind: Kind }[] = []
  const finishes = ['red', 'gold', 'silver', 'crystal'] as const
  for (const o of items) {
    if (!['red', 'gold', 'silver'].includes(o.kind)) continue
    const pos = locate(o, sites)
    const wanted = o.kind
    const score = { red: 0, gold: 0.045, silver: 0.48, crystal: 0.78 }
    let best = Infinity
    for (const kind of finishes) {
      let cost = score[kind] + (wanted === kind ? 0 : 0.158)
      for (const other of placed) {
        if (other.kind !== kind) continue
        const p = other.pos
        const d = Math.hypot(p.x - pos.x, p.y - pos.y, (p.z - pos.z) * 0.49)
        cost += Math.exp(-2 * d * d) * 2.53
      }
      if (cost < best) {
        best = cost
        o.kind = kind
      }
    }
    placed.push({ pos, kind: o.kind })
  }
}
