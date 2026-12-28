import type { Design } from '../tree/types'
import type { Preferences } from './options'

export interface Postcard {
  id: string
  tree: Design
  wishes: Pick<Preferences, 'name' | 'wish' | 'wind' | 'snowfall' | 'aurora' | 'brightness' | 'bloom'>
}

// An offline gift is declarative. Never evaluate its data or interpolate it as markup.
function unwrap(): Postcard | null {
  try {
    if (typeof document === 'undefined') return null
    const tag = document.getElementById?.('winter-gift') as HTMLMetaElement | null
    if (!tag?.content || tag.content.length > 900000) return null
    const gift = JSON.parse(decodeURIComponent(tag.content))
    if (!gift || typeof gift !== 'object' || typeof gift.id !== 'string' || !/^[a-z0-9-]{5,44}$/.test(gift.id))
      return null
    if (!gift.wishes || typeof gift.wishes !== 'object' || !Array.isArray(gift.tree?.items)) return null
    return gift as Postcard
  } catch {
    return null
  }
}
export const gift = unwrap()
export function keyFor(base: string) {
  return gift ? base + '.' + gift.id : base
}

export function readRecord(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
