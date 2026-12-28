import {
  ArrowLeft,
  BellRing,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  CloudSnow,
  Download,
  EyeOff,
  Eye,
  FerrisWheel,
  Fullscreen,
  Heart,
  HelpCircle,
  House,
  ImageDown,
  Images,
  Leaf,
  Lightbulb,
  Maximize,
  MessageCircleHeart,
  Minimize,
  MoonStar,
  MountainSnow,
  Music2,
  Orbit,
  Pause,
  Pencil,
  Play,
  Plus,
  Redo2,
  RotateCcw,
  RotateCw,
  Save,
  Settings2,
  Shuffle,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  Trash2,
  Trees,
  Undo2,
  Volume2,
  VolumeX,
  Wind,
  X,
  ZoomIn,
  ZoomOut,
  type IconNode,
} from 'lucide'

const library: Record<string, IconNode> = {
  close: X,
  hide: EyeOff,
  eye: Eye,
  expand: Maximize,
  shrink: Minimize,
  trainRide: Fullscreen,
  spin: Orbit,
  wheel: FerrisWheel,
  cloud: CloudSnow,
  snow: Snowflake,
  lights: Lightbulb,
  camera: Camera,
  audio: Music2,
  play: Play,
  pause: Pause,
  repeat: RotateCcw,
  quiet: VolumeX,
  sound: Volume2,
  home: House,
  forest: Trees,
  moon: MoonStar,
  undo: Undo2,
  redo: Redo2,
  shuffle: Shuffle,
  delete: Trash2,
  save: Save,
  bell: BellRing,
  check: Check,
  settings: SlidersHorizontal,
  left: ChevronLeft,
  right: ChevronRight,
  sparks: Sparkles,
  wind: Wind,
  back: ArrowLeft,
  album: Images,
  heart: Heart,
  photo: ImageDown,
  download: Download,
  zoom: ZoomIn,
  zoomout: ZoomOut,
  edit: Pencil,
  plus: Plus,
  reset: RotateCw,
  scene: MountainSnow,
  leaf: Leaf,
  help: HelpCircle,
  tool: Settings2,
  message: MessageCircleHeart,
}
export const gleam =
  '<path fill="currentColor" stroke="none" d="M12 0C13.2 9.3 14.7 10.8 24 12 14.7 13.2 13.2 14.7 12 24 10.8 14.7 9.3 13.2 0 12 9.3 10.8 10.8 9.3 12 0Z"/>'
const custom: Record<string, string> = {
  tree: `<path d="m12 1 1 2 2.2.32-1.63 1.56.4 2.2L12 6l-2 1.08.4-2.2-1.62-1.56L11 3Z"/>
    <path d="M9 7.1 5.9 11h2.54l-4 4h3.17l-4.08 4H20.5l-4-4h3l-3.9-4h2.6L15 7.1M10.5 19v3H14v-3"/><path d="M9.5 11.6c1.98 1.48 3.29 1.72 6.1 1.68M8.15 16.55c2.6-.24 4.67-.94 6.1-1.85" stroke-width=".92"/>`,
  train: `<path d="M2 16.1h20l-1-2h-1.25V11a1.6 1.6 0 0 0-1.6-1.6h-7.6V6.1H3.4v10M2.2 6.1h9.25M5.8 9h2.45v3H5.8zM10.6 9v6.9M13 9.4V7.6h2V9m1.2 0V5.6h2.25v3.8M15.5 5.6h3.7M20.6 16.1l1.85 3.5h-2.32M15.4 3.25c-1.9-.14-1.5-1.46-3.55-1.17"/>
    <circle cx="6.5" cy="18.8" r="2.25"/><circle cx="12.1" cy="18.8" r="2.25"/><circle cx="17.4" cy="18.8" r="1.8"/><path d="M6.5 18.8h5.6"/>`,
  wheel:
    `<circle cx="12" cy="10.4" r="8"/><circle cx="12" cy="10.4" r="1.4"/><path d="M7 22h10m-9 0 4-10.2L16 22M12 2.5V9M4 10.4h6.3m3.4 0H20m-13.7-5.7 4.5 4.5m2.4 2.4 4.45 4.45M6.3 16.05l4.5-4.45m2.4-2.4 4.45-4.5"/>
    ` +
    Array.from(
      { length: 8 },
      (_, i) =>
        `<circle transform="rotate(` +
        i * 45 +
        ` 12 10.4)" cx="12" cy="2.4" r="1.23" fill="var(--deep,#102037)" stroke-width="1.1"/>`,
    ).join(''),
  garland: `<path d="M1 5c6.8 5.75 14.9 5.6 22 0M5 7.7l-1.4 3.12M12 9.35v4M19 7.7l1.4 3.12"/>
    <path d="M4.6 11.4c2.33 1.42-.46 5.1-3.22 5.6-.89-2.76.13-7.22 3.22-5.6ZM19.4 11.4c-2.33 1.42.46 5.1 3.22 5.6.89-2.76-.13-7.22-3.22-5.6ZM12 13.5c-3.86 0-1.97 5.85 0 7.34 1.97-1.49 3.86-7.34 0-7.34Z"/>`,
  mail: `<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 6.5 4.55m11.5-4.5-6.5 4.5M4 17l4.5-3.5m11.5 3.5-4.5-3.5"/><path d="M12 11c-2.8-3.1-4.7.78 0 3.58 4.7-2.8 2.8-6.68 0-3.58Z" fill="currentColor" stroke-width=".6"/>`,
  glint: gleam,
  shine: `<path d="M9 3Q9.8 11 17 12Q9.8 12.8 9 21Q8.1 12.8 1 12Q8.1 11 9 3Z" fill="currentColor" stroke="none"/>
    <path d="M18 1q.5 4 4.5 4.5Q18.5 6 18 10q-.5-4-4.4-4.5Q17.5 5 18 1ZM18.6 14.5q.5 3.4 3.8 3.9-3.3.5-3.8 4-.5-3.5-3.8-4 3.3-.5 3.8-3.9Z" stroke-width="1.15"/>`,
}

export function icon(name: string, className = '') {
  const svg =
    custom[name] ??
    library[name]
      ?.map(
        ([tag, attrs]) =>
          '<' +
          tag +
          ' ' +
          Object.entries(attrs)
            .map(([a, b]) => a + '="' + b + '"')
            .join(' ') +
          '/>',
      )
      .join('')
  if (!svg) throw new Error('Missing icon ' + name)
  return (
    '<svg aria-hidden="true" class="glyph ' +
    className +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">' +
    svg +
    '</svg>'
  )
}
export function flourish(side: string) {
  return (
    '<svg class="flourish ' +
    side +
    '" aria-hidden="true" viewBox="0 0 108 46" fill="none">' +
    '<path d="M2 27q12 2 35-1M65 25q17-1 36-15M65 25q15 .5 24-2" stroke="currentColor" stroke-width=".8"/>' +
    '<g transform="translate(39,14) scale(.9)">' +
    gleam +
    '</g><g transform="translate(64,6) scale(.36)">' +
    gleam +
    '</g><g transform="translate(22,17) scale(.22)">' +
    gleam +
    '</g><circle cx="34" cy="35" r="1.2" fill="currentColor"/><circle cx="57" cy="4" r="1" fill="currentColor"/></svg>'
  )
}
