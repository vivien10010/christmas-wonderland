import { Wonderland } from './core/experience'
import { Controls } from './interface/controls'
import './interface/style.css'

const view = document.querySelector<HTMLCanvasElement>('#view')!
const intro = document.querySelector<HTMLElement>('#intro')!
const caption = intro.querySelector<HTMLElement>('.caption')!
const bar = intro.querySelector<HTMLElement>('.light-track i')!

function failed(error: unknown) {
  console.error(error)
  intro.classList.remove('alight')
  intro.dataset.error = 'true'
  caption.textContent = '无法开启三维画面。请启用硬件加速，并使用支持 WebGL 2 的浏览器。'
}
async function start() {
  const world = new Wonderland(view)
  const life = new AbortController()
  const { signal } = life
  const wake = () => world.sound.unlock()
  window.addEventListener('pointerdown', wake, { once: true, signal })
  window.addEventListener('pointerup', wake, { once: true, signal })
  await world.start((progress, msg) => {
    bar.style.width = 100 * progress + '%'
    caption.textContent = msg
  })
  window.removeEventListener('pointerdown', wake)
  window.removeEventListener('pointerup', wake)
  const controls = new Controls(world)
  // A small local testing surface, used by scripts/review.mjs.
  Object.assign(window, { wonderland: world })
  intro.classList.add('alight')
  view.addEventListener(
    'webglcontextlost',
    (e) => {
      e.preventDefault()
      world.visibility(true)
      intro.classList.remove('alight')
      caption.textContent = '显卡连接中断，正在恢复画面…'
    },
    { signal },
  )
  view.addEventListener('webglcontextrestored', () => location.reload(), { once: true, signal })
  if (import.meta.hot)
    import.meta.hot.dispose(() => {
      life.abort()
      controls.dispose()
      world.dispose()
    })
}
void start().catch(failed)
