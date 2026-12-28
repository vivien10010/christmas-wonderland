import type { Wonderland } from '../core/experience'
import { catalog, type Kind } from '../tree'
import { flourish, icon } from './icons'
import { defaultWish } from './keepsake'

export const menu = [
  ['decorate', 'tree', 'Decorate', '装扮圣诞树', '装扮'],
  ['train', 'train', 'Train', '圣诞火车', '火车'],
  ['wheel', 'wheel', 'Ferris Wheel', '摩天轮', '摩天轮'],
  ['snow', 'snow', 'Snowfall', '降雪', '降雪'],
  ['lights', 'garland', 'Lights', '灯光', '灯光'],
  ['camera', 'camera', 'Camera', '摄影模式', '摄影'],
  ['audio', 'audio', 'Sound', '声音', '声音'],
] as const
export type Panel = (typeof menu)[number][0] | 'card' | 'settings'
const titles = [
  ...menu,
  ['card', 'mail', 'Christmas Wishes', '圣诞祝福', '祝福'],
  ['settings', 'settings', 'Settings', '设置与操作', '设置'],
]

export const tip = (act: string, image: string, label: string, style = '', disable = false) =>
  `<button type="button" class="round ${style}" data-act="${act}" aria-label="${label}" data-tip="${label}" ${disable ? 'disabled' : ''}>${icon(image)}</button>`
export const action = (act: string, image: string, label: string, style = '', disable = false) =>
  `<button type="button" class="pill ${style}" data-act="${act}" ${disable ? 'disabled' : ''}>${image ? icon(image) : ''}<span>${label}</span></button>`
const switcher = (name: string, visible: string, flag: boolean, pic: string) =>
  `<button class="switch" data-act="switch:${name}" role="switch" aria-checked="${flag}"><span>${icon(pic)}${visible}</span><b></b></button>`
function range(input: string, name: string, value: number, min: number, max: number, step: number, label: string) {
  return `<label class="range"><span>${name}<output>${label}</output></span>
    <input aria-label="${name}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-range="${input}" style="--range:${((value - min) / (max - min)) * 100}%"></label>`
}
const pct = (n: number) => Math.round(n * 100) + '%'
export function units(k: string, n: number) {
  return k === 'angle' ? Math.round(n) + '°' : k === 'speed' ? n.toFixed(1) + ' ×' : pct(n)
}
function options(act: string, arr: string[][], selected: string, style = '') {
  return `<div class="choices ${style}">${arr.map(([value, label, pic]) => `<button data-act="${act}:${value}" class="choice" aria-pressed="${value === selected}">${pic ? icon(pic) : ''}${label}</button>`).join('')}</div>`
}
export function title() {
  return `<div class="inscription" aria-label="Merry Christmas">${flourish('first')}<span>Merry Christmas</span>${flourish('last')}</div>`
}
export function shell() {
  return `<div class="header">
    <div class="corner left">${tip('panel:card', 'mail', '写下祝福', 'glass')}${tip('panel:settings', 'settings', '设置与操作', 'glass')}</div>
    ${title()}
    <div class="corner right">${tip('hide', 'hide', '隐藏界面 · H', 'glass')}${tip('fullscreen', 'expand', '全屏', 'glass')}</div>
  </div>
  <div class="dock">
    <nav class="strip glass" aria-label="小镇工具">
      ${menu.map(([p, image, en, cn, short]) => `<button class="tool tool-${p}" data-act="panel:${p}" aria-expanded="false" aria-label="${en} · ${cn}" data-tip="${cn}">${icon(image)}<span class="en">${en}</span><span class="cn">${short}</span></button>`).join('')}
    </nav>
    <button data-act="light" class="light-up" aria-label="Light Up Christmas · 点亮圣诞">${icon('shine')}<span>Light Up Christmas<small>点亮圣诞</small></span></button>
  </div>
  <aside class="sheet glass" id="sheet" role="region" hidden></aside>
  <div class="ride-bar glass" hidden>${action('leave', 'back', '返回小镇', 'bare')}<i></i><span></span>${tip('ride-toggle', 'pause', '暂停')}${tip('horn', 'bell', '鸣笛')}${tip('save-photo', 'camera', '保存高清照片')}</div>
  <div class="show-actions">${tip('replay', 'repeat', '重新播放', 'glass')}${tip('show-exit', 'close', '退出演出', 'glass')}</div>
  <div class="progress"><div></div></div>
  <section class="dedication" aria-live="polite">${title()}<div class="recipient"></div><p></p></section>
  <div class="ending glass">${action('replay', 'repeat', '重新播放')}${action('save-card', 'download', '保存纪念图', 'gold')}${action('show-exit', 'back', '回到小镇')}</div>
  <div class="status glass" role="status" aria-live="polite"></div>
  <img class="drag-chip" alt="" draggable="false" hidden>
  `
}

function decorations(w: Wonderland, kit: Kind | null, images: Record<Kind, string>) {
  const { tree } = w
  const selected = tree.selected
  const find = (kind: Kind) => catalog.find((o) => o.kind === kind)!
  const model = (kind: Kind) => {
    const entry = find(kind)
    return `<button class="bauble" aria-label="${entry.name}" aria-pressed="${kind === kit}" data-kind="${kind}" data-act="item:${kind}" title="${entry.name}"><img draggable="false" src="${images[kind]}" alt="${entry.name}"></button>`
  }
  return `<div class="edit-menu">
      ${tip('undo', 'undo', '撤销', '', !tree.canUndo)}${tip('redo', 'redo', '重做', '', !tree.canRedo)}
      ${action('shuffle', 'shuffle', '随机', 'mini')}${action('clear', 'delete', '清空', 'mini', !tree.count && tree.mode === 'off')}${action('save', 'save', '保存', 'mini gold')}
    </div>
    <div class="palette">
      <div class="ornament-grid">${catalog
        .slice(0, 12)
        .map((o) => model(o.kind))
        .join('')}</div>
      <div class="ornament-grid extras">${catalog
        .slice(12)
        .map((o) => model(o.kind))
        .join('')}</div>
    </div>
    <div class="instructions">${kit ? `<b>${find(kit).name}</b> · 点按树枝挂上，或再次点选取消` : selected ? `<b>${find(selected.kind).name}</b> · 拖动可更换位置` : '将饰品拖到树上，或选好后点按树枝'}</div>
    ${
      selected && !kit
        ? `<div class="adjust">
        ${range('size', '大小', selected.scale, 0.55, 1.8, 0.05, pct(selected.scale))}
        ${range('angle', '角度', selected.angle, -180, 180, 1, units('angle', selected.angle))}
        <div class="row">${action('deselect', 'check', '完成', 'gold')}${action('remove', 'delete', '取下', 'danger')}</div>
      </div>`
        : `<div class="edit-footer">${action('panel:lights', 'garland', '灯串样式', 'bare')}${action('centre', 'tree', '对准树心', 'bare')}</div>`
    }`
}

export function panelMarkup(p: Panel, w: Wonderland, kit: Kind | null, images: Record<Kind, string>) {
  const { prefs: s, rides: r, tree: t } = w
  const [, pic, en, zh] = titles.find((item) => item[0] === p)!
  const heading = `<header class="sheet-title"><div>${icon(pic)}<div><h2>${en}</h2><small>${zh}</small></div></div>${tip('close', 'close', '收起面板')}</header>`
  let html = ''
  if (p === 'decorate') html = decorations(w, kit, images)
  if (p === 'train' || p === 'wheel') {
    const train = p === 'train',
      running = train ? r.trainRunning : r.wheelRunning
    const speed = train ? r.trainSpeed : r.wheelSpeed
    html = `<div class="row">
      ${action('toggle', running ? 'pause' : 'play', running ? (train ? '停车' : '暂停') : '启动', 'gold')}
      ${train ? action('horn', 'bell', '鸣笛') : action('enter:wheel', 'wheel', '乘坐摩天轮')}
      </div>
      ${range('speed', train ? '行驶速度' : '旋转速度', speed, 0.4, 2, 0.1, units('speed', speed))}
      ${
        train
          ? `<h3>乘车视角</h3><div class="row">${action('enter:train', 'train', '车头视角')}${action('enter:chase', 'camera', '跟拍视角')}</div>`
          : `<h3>轮廓灯</h3>${options(
              'wheel-mode',
              [
                ['chase', '追逐'],
                ['steady', '常亮'],
                ['sparkle', '闪烁'],
                ['off', '关闭'],
              ],
              r.wheelMode,
            )}`
      }`
  }
  if (p === 'snow') {
    html = `<h3>雪量</h3>${options(
      'snow',
      [
        ['0', '无雪'],
        ['1', '小雪'],
        ['2', '中雪'],
        ['3', '浪漫大雪'],
      ],
      String(s.snowfall),
      'snow-modes',
    )}
      ${range('wind', '风力', s.wind, 0, 1, 0.01, pct(s.wind))}
      ${switcher('aurora', '极光', s.aurora, 'moon')}`
  }
  if (p === 'lights') {
    const themes = [
      ['warm', '香槟金'],
      ['rainbow', '缤纷'],
      ['ice', '冰蓝'],
      ['rose', '玫瑰'],
    ]
    html = `<h3>圣诞树灯色</h3>
      <div class="swatches">${themes.map(([color, label]) => `<button class="swatch" aria-pressed="${t.color === color}" data-act="color:${color}"><b class="${color}"></b>${label}</button>`).join('')}</div>
      <h3>灯串节奏</h3>${options(
        'light-mode',
        [
          ['steady', '常亮'],
          ['twinkle', '闪烁'],
          ['chase', '流动'],
          ['off', '关闭'],
        ],
        t.mode,
      )}
      ${range('brightness', '小镇亮度', s.brightness, 0.35, 1.4, 0.01, pct(s.brightness))}
      ${range('bloom', '柔光', s.bloom, 0, 1, 0.01, pct(s.bloom))}
      ${action('panel:decorate', 'tree', '装扮圣诞树', 'wide')}`
  }
  if (p === 'camera') {
    html = `<h3>选择机位</h3>
      ${options(
        'preset',
        [
          ['home', '小镇全景', 'home'],
          ['tree', '树前特写', 'tree'],
          ['aerial', '高空俯瞰', 'scene'],
          ['market', '圣诞集市', 'home'],
          ['lake', '冰湖木桥', 'wheel'],
          ['station', '火车站', 'train'],
          ['square', '广场漫步', 'forest'],
          ['orbit', '自动环绕', 'spin'],
        ],
        w.director.mode,
        'views',
      )}
      <div class="row">${action('save-photo', 'camera', '高清照片', 'gold')}${action('panel:card', 'mail', '圣诞贺卡')}</div>
      <p class="note">照片只保留三维画面，贺卡可写入名字和祝福。</p>`
  }
  if (p === 'audio') {
    html = `${switcher('music', '冬夜序曲', s.music, 'audio')}
      ${range('musicVolume', '音乐音量', s.musicVolume, 0, 1, 0.01, pct(s.musicVolume))}
      ${switcher('sounds', '环境与动作音效', s.sounds, 'sound')}
      ${range('soundVolume', '音效音量', s.soundVolume, 0, 1, 0.01, pct(s.soundVolume))}
      <p class="note">${w.sound.error || '沿铁轨靠近火车，或到树后听听炉火声。'}</p>`
  }
  if (p === 'settings') {
    html = `<h3>渲染画质</h3>${options(
      'quality',
      [
        ['0', '低'],
        ['1', '中'],
        ['2', '高'],
        ['3', '极致'],
      ],
      String(s.quality),
    )}
      <dl class="shortcuts">
        <div><dt>旋转镜头</dt><dd>拖动</dd></div>
        <div><dt>远近</dt><dd>滚轮 · 双指缩放</dd></div>
        <div><dt>平移</dt><dd>右键拖动 · 双指滑动</dd></div>
        <div><dt>隐藏或显示界面</dt><dd>H · 轻点恢复</dd></div>
        <div><dt>退出乘坐或演出</dt><dd>Esc</dd></div>
      </dl>
      <p class="note">点红邮筒写祝福，轻点钟面、雪人和小鹿，看看小镇的回应。</p>
      ${action('home', 'home', '返回初始机位', 'wide')}`
  }
  if (p === 'card') {
    html = `<label class="field">送给<input type="text" id="sender" placeholder="名字（选填）" autocomplete="off" maxlength="24"></label>
      <label class="field">祝福<textarea id="wish" rows="3" placeholder="${defaultWish}" maxlength="72"></textarea></label>
      <p class="note">祝福将在演出尾声浮现。互动贺卡会把你的树、雪景和祝福装入一个可离线打开的文件。</p>
      <div class="row">${action('light', 'shine', '点亮圣诞', 'gold')}${action('save-card', 'camera', '保存图片')}</div>
      ${action('postcard', 'mail', '保存互动贺卡 · HTML', 'wide')}`
  }
  return heading + html
}
