import { MathUtils, Vector3 } from 'three'

export const catalog = [
  { kind: 'red', name: '绯红金属球', en: 'Ruby' },
  { kind: 'gold', name: '鎏金镜面球', en: 'Gold' },
  { kind: 'silver', name: '银白玻璃球', en: 'Pearl' },
  { kind: 'crystal', name: '水晶雪球', en: 'Crystal' },
  { kind: 'bow', name: '丝绒蝴蝶结', en: 'Velvet bow' },
  { kind: 'bell', name: '圣诞铃铛', en: 'Bells' },
  { kind: 'ginger', name: '姜饼人', en: 'Gingerbread' },
  { kind: 'cane', name: '拐杖糖', en: 'Candy cane' },
  { kind: 'flake', name: '六角雪花', en: 'Snowflake' },
  { kind: 'star', name: '小金星', en: 'Star' },
  { kind: 'deer', name: '驯鹿玩偶', en: 'Reindeer' },
  { kind: 'gift', name: '迷你礼盒', en: 'Present' },
  { kind: 'lights', name: '彩色灯串', en: 'Fairy lights' },
  { kind: 'ribbon', name: '香槟金丝带', en: 'Gold ribbon' },
  { kind: 'topper', name: '金色五角星', en: 'Golden star' },
  { kind: 'sunburst', name: '八芒星冠', en: 'Sunburst' },
  { kind: 'iceStar', name: '冰晶星冠', en: 'Ice crown' },
] as const
export type Kind = (typeof catalog)[number]['kind']
export type LightColor = 'warm' | 'rainbow' | 'ice' | 'rose'
export type LightMode = 'steady' | 'twinkle' | 'chase' | 'off'
export interface Ornament {
  id: number
  kind: Kind
  scale: number
  angle: number
}
export interface Placed extends Ornament {
  site: number
}
export interface Design {
  color: LightColor
  mode: LightMode
  items: Placed[]
}
export interface Mount {
  a: number
  y: number
  r: number
}
export function isCrown(kind: Kind) {
  return kind === 'topper' || kind === 'sunburst' || kind === 'iceStar'
}
export function isWrap(kind: Kind) {
  return kind === 'ribbon' || kind === 'lights'
}
export const tau = Math.PI * 2
export const treeTip = 9.48
export const starY = 9.92
export type Random = () => number

/** Same branch layout at every render quality, so a saved ornament never changes branch. */
export function seedRandom(seed: number): Random {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

export function radial(a: number, r: number, y: number) {
  return new Vector3(Math.sin(a) * r, y, Math.cos(a) * r)
}

/** Envelope for the curved garland wire and the invisible pointer target. */
export function radius(y: number, a: number) {
  const v = MathUtils.clamp((treeTip - y) / (treeTip - 0.86), 0, 1)
  const r = 0.116 + 2.88 * Math.pow(v, 0.91)
  return r + (0.03 + 0.04 * v) * (Math.sin(6 * a + y * 0.67) * 0.54 + Math.cos(3 * a - y * 0.9) * 0.46)
}

export const sizes: Record<Kind, { radius: number; drop: number; offset: number }> = {
  red: { radius: 0.215, drop: 0.356, offset: 0.194 },
  gold: { radius: 0.213, drop: 0.354, offset: 0.194 },
  silver: { radius: 0.203, drop: 0.343, offset: 0.184 },
  crystal: { radius: 0.215, drop: 0.356, offset: 0.192 },
  bow: { radius: 0.35, drop: 0.102, offset: 0.15 },
  bell: { radius: 0.255, drop: 0.185, offset: 0.18 },
  ginger: { radius: 0.25, drop: 0.3, offset: 0.16 },
  cane: { radius: 0.24, drop: 0.255, offset: 0.16 },
  flake: { radius: 0.249, drop: 0.298, offset: 0.14 },
  star: { radius: 0.23, drop: 0.275, offset: 0.14 },
  deer: { radius: 0.265, drop: 0.276, offset: 0.2 },
  gift: { radius: 0.225, drop: 0.275, offset: 0.226 },
  lights: { radius: 0.13, drop: 0, offset: 0.2 },
  ribbon: { radius: 0.16, drop: 0, offset: 0.235 },
  topper: { radius: 0.6, drop: 0, offset: 0 },
  sunburst: { radius: 0.61, drop: 0, offset: 0 },
  iceStar: { radius: 0.63, drop: 0, offset: 0 },
}

export const turns = 8.25
export const pitch = 0.958
export function wireY(t: number) {
  return 1.3 + t * pitch - (0.202 - 0.013 * t) * Math.cos(tau * 5 * t - 0.45 + Math.sin(t * tau * 0.75) * 0.52)
}
export function wire(t: number) {
  const y = wireY(t),
    a = t * tau
  return radial(a, radius(y, a) + 0.122 - 0.006 * t, y)
}

export function garlandDistance(y: number, a: number) {
  const u = a / tau
  const t = Math.round((y - 1.3) / pitch - u) + u
  return t < 0 || t > turns ? 5 : Math.abs(wireY(t) - y)
}
