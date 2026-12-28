import type { Frame } from './scene'
import { mix, smooth } from './math'
import { bursts } from '../world/sparks'

export const duration = 26
export type Cue = 'star' | 'start' | 'whistle' | 'lamp' | 'lift' | 'burst'

/** One master clock for machinery, illumination, fireworks and sound. */
export function lightingCue(
  f: Frame,
  previous: number,
  treeOn: boolean,
  starOn: boolean,
  brightness: number,
  onCue: (cue: Cue, x?: number) => void,
) {
  const t = f.showTime
  f.brilliance = brightness
  if (t < 0) {
    f.starLight = +starOn
    f.treeLight = +treeOn
    f.wheelLight = f.townLight = 1
    return
  }
  f.brilliance = mix(brightness, 1, smooth(0, 2.4, t))
  const residual = 1 - smooth(0.12, 2.79, t)
  f.treeLight = residual * +treeOn + smooth(3.08, 7.5, t)
  f.starLight = residual * +starOn + smooth(7.25, 7.94, t) * (1 + 0.83 * Math.exp(-((t - 7.93) ** 2) / 0.29))
  f.wheelLight = residual + smooth(9.3, 12.45, t)
  f.townLight = residual + smooth(13.81, 17.44, t)
  const cue = (time: number, name: Cue, x?: number) => {
    if (previous < time && t >= time) onCue(name, x)
  }
  cue(3.08, 'start')
  cue(7.4, 'star')
  cue(12.99, 'whistle')
  cue(14.24, 'lamp')
  for (const shell of bursts) {
    cue(shell.at - 0.72, 'lift', shell.x)
    cue(shell.at + 0.19, 'burst', shell.x)
  }
}
