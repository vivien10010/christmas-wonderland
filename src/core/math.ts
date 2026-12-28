export const TAU = 2 * Math.PI
export const sat = (x: number) => Math.max(0, Math.min(1, x))
export const mix = (x: number, y: number, a: number) => x + (y - x) * a
export const ease = (x: number) => x * x * (3 - 2 * x)
export const smooth = (lo: number, hi: number, x: number) => ease(sat((x - lo) / (hi - lo)))
export function sequence(seed = 1) {
  return () => {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const random = sequence(66103)
const table = Float32Array.from({ length: 65536 }, random)
function v(x: number, z: number) {
  return table[((z & 255) << 8) + (x & 255)]
}
export function noise(x: number, z: number) {
  const i = Math.floor(x),
    j = Math.floor(z),
    a = ease(x - i),
    b = ease(z - j)
  return mix(mix(v(i, j), v(i + 1, j), a), mix(v(i, j + 1), v(i + 1, j + 1), a), b)
}
export function fbm(x: number, z: number) {
  return (
    noise(x, z) * 0.52 +
    noise(2.04 * x, 2.04 * z) * 0.26 +
    noise(4.22 * x, 4.22 * z) * 0.14 +
    noise(8.38 * x, 8.38 * z) * 0.08
  )
}
