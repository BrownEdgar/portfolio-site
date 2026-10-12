import { readCssDuration, readCssToken } from '@/shared/lib/css-token'

import { FLIP_SAFETY_TIMEOUT_MS } from '../constants'
import s from './flip-clone.module.css'

interface FlipRect {
  top: number
  left: number
  width: number
  height: number
}

const getRect = (element: Element): FlipRect => {
  const rect = element.getBoundingClientRect()
  return { top: rect.top, left: rect.left, width: rect.width, height: rect.height }
}

// Классический приём FLIP: клон размещается по целевой рамке "to", но трансформацией визуально
// совпадает с рамкой "from" — анимируется только transform, без реального изменения layout (раздел 4.9)
const toInverseTransform = (from: FlipRect, to: FlipRect): string => {
  const dx = from.left - to.left
  const dy = from.top - to.top
  const scaleX = from.width / to.width
  const scaleY = from.height / to.height
  return `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})`
}

// Ждёт transitionend нужного свойства с таймаутом-страховкой — на случай пропущенного события
const waitForTransitionEnd = (
  element: HTMLElement,
  property: string,
  durationMs: number,
): Promise<void> =>
  new Promise((resolve) => {
    let settled = false
    const finish = () => {
      if (settled) return
      settled = true
      element.removeEventListener('transitionend', handleTransitionEnd)
      window.clearTimeout(timeoutId)
      resolve()
    }
    const handleTransitionEnd = (event: TransitionEvent) => {
      if (event.target === element && event.propertyName === property) finish()
    }
    element.addEventListener('transitionend', handleTransitionEnd)
    const timeoutId = window.setTimeout(finish, durationMs + FLIP_SAFETY_TIMEOUT_MS)
  })

interface FlyCloneParams {
  src: string
  from: FlipRect
  to: FlipRect
  // Тень целевого элемента — без неё в момент подмены клона на реальный элемент видно резкий "скачок" тени
  boxShadow: string
}

// Клон не убирает себя сам — вызывающая сторона должна убрать его в той же синхронной пачке, что
// возвращает видимость реального элемента, иначе между ними будет кадр без картинки ("мигание")
const flyClone = async ({
  src,
  from,
  to,
  boxShadow,
}: FlyCloneParams): Promise<HTMLImageElement> => {
  const clone = document.createElement('img')
  clone.src = src
  clone.alt = ''
  clone.className = s.clone
  clone.style.top = `${to.top}px`
  clone.style.left = `${to.left}px`
  clone.style.width = `${to.width}px`
  clone.style.height = `${to.height}px`
  clone.style.boxShadow = boxShadow
  clone.style.transform = toInverseTransform(from, to)
  document.body.appendChild(clone)

  const duration = readCssDuration('--duration-flip')
  const easing = readCssToken('--ease-standard')

  // Двойной rAF: иначе браузер схлопывает начальный transform и переход к identity в один кадр
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  })

  clone.style.willChange = 'transform'
  clone.style.transition = `transform ${duration}ms ${easing}`
  clone.style.transform = 'none'

  await waitForTransitionEnd(clone, 'transform', duration)
  return clone
}

let flipInProgress = false

// Блокировка повторных кликов на время перехода (раздел 4.9)
export const isFlipInProgress = (): boolean => flipInProgress

interface RunOpenFlipParams {
  coverRect: FlipRect
  coverSrc: string
  heroElement: HTMLElement
  overlayElement: HTMLElement
}

// Открытие: клон летит от обложки к рамке hero; «разбегание» соседних обложек — реактивный CSS-класс в CoverStack
export const runOpenFlip = async ({
  coverRect,
  coverSrc,
  heroElement,
  overlayElement,
}: RunOpenFlipParams): Promise<void> => {
  flipInProgress = true

  overlayElement.style.opacity = '0'
  heroElement.style.visibility = 'hidden'

  const heroRect = getRect(heroElement)
  const clone = await flyClone({
    src: coverSrc,
    from: coverRect,
    to: heroRect,
    boxShadow: getComputedStyle(heroElement).boxShadow,
  })

  const fadeDuration = readCssDuration('--duration-base')
  const easing = readCssToken('--ease-standard')
  overlayElement.style.transition = `opacity ${fadeDuration}ms ${easing}`
  overlayElement.style.opacity = '1'
  await waitForTransitionEnd(overlayElement, 'opacity', fadeDuration)

  // Возврат видимости hero и удаление клона — в одной синхронной пачке, без промежуточного кадра
  overlayElement.style.removeProperty('transition')
  overlayElement.style.removeProperty('opacity')
  heroElement.style.removeProperty('visibility')
  clone.remove()
  flipInProgress = false
}

interface RunCloseFlipParams {
  overlayElement: HTMLElement
  heroElement: HTMLElement
  coverElement: HTMLElement
}

// Закрытие — зеркально: клон летит от hero к обложке, оверлей параллельно гаснет (раздел 4.9)
export const runCloseFlip = async ({
  overlayElement,
  heroElement,
  coverElement,
}: RunCloseFlipParams): Promise<void> => {
  flipInProgress = true

  const heroRect = getRect(heroElement)
  const coverRect = getRect(coverElement)
  const heroSrc = heroElement.getAttribute('src') ?? ''
  heroElement.style.visibility = 'hidden'

  const fadeDuration = readCssDuration('--duration-base')
  const easing = readCssToken('--ease-standard')
  overlayElement.style.transition = `opacity ${fadeDuration}ms ${easing}`
  overlayElement.style.opacity = '0'

  const [clone] = await Promise.all([
    flyClone({
      src: heroSrc,
      from: heroRect,
      to: coverRect,
      boxShadow: getComputedStyle(coverElement).boxShadow,
    }),
    waitForTransitionEnd(overlayElement, 'opacity', fadeDuration),
  ])

  clone.remove()
  flipInProgress = false
}

// Упрощённый мобильный переход (раздел 4.9): без клона и геометрии, просто кросс-фейд оверлея
export const runOpenFade = async (overlayElement: HTMLElement): Promise<void> => {
  flipInProgress = true

  overlayElement.style.opacity = '0'

  // Двойной rAF: иначе переход от 0 до 1 схлопнется в один кадр
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  })

  const fadeDuration = readCssDuration('--duration-base')
  const easing = readCssToken('--ease-standard')
  overlayElement.style.transition = `opacity ${fadeDuration}ms ${easing}`
  overlayElement.style.opacity = '1'
  await waitForTransitionEnd(overlayElement, 'opacity', fadeDuration)

  overlayElement.style.removeProperty('transition')
  overlayElement.style.removeProperty('opacity')
  flipInProgress = false
}

export const runCloseFade = async (overlayElement: HTMLElement): Promise<void> => {
  flipInProgress = true

  const fadeDuration = readCssDuration('--duration-base')
  const easing = readCssToken('--ease-standard')
  overlayElement.style.transition = `opacity ${fadeDuration}ms ${easing}`
  overlayElement.style.opacity = '0'
  await waitForTransitionEnd(overlayElement, 'opacity', fadeDuration)

  flipInProgress = false
}
