import { gift, keyFor, readRecord } from './postcard'
import type { Quality } from './scene'

export interface Preferences {
  quality: Quality
  snowfall: 0 | 1 | 2 | 3
  wind: number
  aurora: boolean
  brightness: number
  bloom: number
  music: boolean
  sounds: boolean
  musicVolume: number
  soundVolume: number
  name: string
  wish: string
}

const key = keyFor('wonderland.preferences.v1')
export function readPreferences(): Preferences {
  const phone = matchMedia('(pointer: coarse)').matches || navigator.hardwareConcurrency <= 4
  const defaults: Preferences = {
    quality: phone ? 1 : 2,
    snowfall: 2,
    wind: 0.54,
    aurora: true,
    brightness: 1,
    bloom: 0.485,
    music: true,
    sounds: true,
    musicVolume: 0.48,
    soundVolume: 0.53,
    name: '',
    wish: '',
  }
  try {
    const raw = JSON.parse(readRecord(key) ?? 'null') ?? gift?.wishes ?? {}
    for (const k of Object.keys(defaults) as (keyof Preferences)[]) {
      const val = raw[k]
      if (typeof val !== typeof defaults[k]) continue
      if ((k === 'snowfall' || k === 'quality') && (!Number.isInteger(val) || val < 0 || val > 3)) continue
      if (typeof val === 'number' && (!Number.isFinite(val) || val < 0 || val > 3)) continue
      if ((k === 'wind' || k === 'soundVolume' || k === 'musicVolume' || k === 'bloom') && val > 1) continue
      if (k === 'brightness' && (val < 0.32 || val > 1.4)) continue
      if (k === 'name' || k === 'wish') defaults[k] = val.slice(0, k === 'name' ? 24 : 72)
      else Object.assign(defaults, { [k]: val })
    }
  } catch {
    /* Private mode or a non-JSON value should never interrupt the scene. */
  }
  return defaults
}
export function storePreferences(value: Preferences) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}
