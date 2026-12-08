<template>
  <section ref="root" class="mr-deck" aria-label="Продукты">
    <article
      v-for="(card, index) in ordered"
      :key="card.id"
      class="card"
      :class="{ front: card.id === frontId }"
      :data-id="card.id"
      :style="{ '--paper': card.color, '--ink': card.ink, '--layer': index }"
    >
      <div class="head" :class="{ split: card.art }">
        <div class="copy">
          <h2 class="name">{{ titleOf(card) }}</h2>
          <p class="lead">{{ card.lead }}</p>
          <div class="stack">
            <p class="note">{{ card.note }}</p>
            <div class="meta">
              <div class="bubbles">
                <span v-for="tag in card.tags" :key="tag" class="bubble">{{ tag }}</span>
              </div>
            </div>
          </div>
        </div>
        <CardFigure
          v-if="card.art"
          class="art"
          :key="`${card.id}-${plays[card.id] || 0}`"
          :kind="card.art"
          :run="card.id === frontId && (plays[card.id] || 0) > 0"
        />
        <a
          class="open no-icon"
          :href="cardHref(card.href)"
          :target="card.same ? undefined : '_blank'"
          :rel="card.same ? undefined : 'noopener noreferrer'"
          :aria-label="card.same ? `Открыть «${titleOf(card)}»` : `Открыть сайт «${titleOf(card)}» в новом окне`"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>
      <svg v-if="card.id === frontId" class="ring" aria-hidden="true">
        <rect />
      </svg>
      <button
        type="button"
        class="face"
        :aria-pressed="card.id === frontId"
        :aria-label="`Показать «${titleOf(card)}»`"
        @click="bring(card.id)"
        @keydown="onKey"
      />
    </article>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { withBase } from 'vitepress'
import CardFigure from './CardFigure.vue'

type Art = 'track' | 'focus' | 'ultra' | 'fun' | 'bugfix' | 'honest' | 'aktiv'

interface Card {
  id: string
  lines: string[]
  lead: string
  note: string
  tags: string[]
  href: string
  same?: boolean
  color: string
  ink: string
  art?: Art
}

const paper = '#00ff88'
const ink = '#002816'

const cards: Card[] = [
  {
    id: 'honest',
    lines: ['Честная', 'цифра'],
    lead: 'Риски под контролем.',
    note: 'Купить, продать или усилить бизнес.\nБыстрые и точные чекапы.',
    tags: ['Чекап от 25 000 ₽'],
    href: 'https://0err.ru/',
    color: paper,
    ink,
    art: 'honest',
  },
  {
    id: 'track',
    lines: ['Ранскеил', 'Трек'],
    lead: 'Расти каждый день.',
    note: 'Куда придёт месяц и сколько нужно сегодня.\nЧто брать на рынке. Что дал каждый драйвер.',
    tags: ['Бесплатно', '44 рынка', '1307 драйверов'],
    href: 'https://track.runscale.ru/',
    color: paper,
    ink,
    art: 'track',
  },
  {
    id: 'focus',
    lines: ['Ранскеил', 'Фокус'],
    lead: 'Срочная помощь владельцу.',
    note: 'HADI-циклы: чекапы, авто-задачи, потоки данных, лайн ревью и ретроспектива. Разбор полётов каждую неделю.',
    tags: ['Тест-драйв', 'Быстрый старт'],
    href: 'https://ultra.runscale.ru/?product=focus',
    color: paper,
    ink,
    art: 'focus',
  },
  {
    id: 'ultra',
    lines: ['Ранскеил', 'Ультра'],
    lead: 'Бизнес-машина.',
    note: 'Инженеры Ранскеил внутри бизнеса. Непрерывные чекапы, сигналы вовремя, авто-задачи и планы, которые сбываются.',
    tags: ['Контуры роста', 'Контроль рисков'],
    href: 'https://ultra.runscale.ru/?product=ultra',
    color: paper,
    ink,
    art: 'ultra',
  },
  {
    id: 'fun',
    lines: ['Ранскеил', 'Фан'],
    lead: 'Игровая бизнес-машина.',
    note: 'Прогноз выручки, состояние аппаратов, кассовая дисциплина и задачи команды работают как единая система. Не нужно проверять камеры или гадать, как закроется месяц.',
    tags: ['Быстрый старт', 'без ручного управления'],
    href: 'https://fun.runscale.ru/',
    color: paper,
    ink,
    art: 'fun',
  },
  {
    id: 'aktiv',
    lines: ['Актив'],
    lead: 'Терминал инвестора.',
    note: 'Система привлечения новых инвесторов. Интерактивный портфель и калькулятор, авто-стратегии и точки входа, анализ рисков и поддержка советника.',
    tags: ['PDF-отчёт', 'CRM-синхронизация'],
    href: '/aktiv/index',
    same: true,
    color: paper,
    ink,
    art: 'aktiv',
  },
  {
    id: 'bugfix',
    lines: ['Багфикс'],
    lead: 'Выбрать проблему. Забрать решение.',
    note: 'Найти и починить всё, что тормозит рост.',
    tags: ['Бесплатно', 'Чит-коды'],
    href: 'https://x.gderost.ru/bugfix/',
    color: paper,
    ink,
    art: 'bugfix',
  },
]

const order = ref(cards.map((card) => card.id))
const plays = ref<Record<string, number>>({})
const root = ref<HTMLElement | null>(null)
const frontId = computed(() => order.value[0])
const ordered = computed(() => order.value.map((id) => cards.find((card) => card.id === id)!))

let motion = 0
let fitObserver: ResizeObserver | null = null
const travelEase = 'cubic-bezier(0.22, 1, 0.36, 1)'

function titleOf(card: Card) {
  return card.lines.join(' ')
}

function cardHref(href: string) {
  return href.startsWith('/') ? withBase(href) : href
}

function reduced() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function frame() {
  return new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
}

function wait(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms))
}

function fitFigures() {
  const deck = root.value
  if (!deck) return
  const figure = deck.querySelector<SVGElement>('.fig.ultra, .fig.fun')
  const head = figure?.closest<HTMLElement>('.head')
  const card = figure?.closest<HTMLElement>('.card')
  const title = head?.querySelector<HTMLElement>('.name')
  const arrow = head?.querySelector<HTMLElement>('.open')
  if (!figure || !head || !card || !title || !arrow) return
  const headStyle = getComputedStyle(head)
  const padX = parseFloat(headStyle.paddingLeft) + parseFloat(headStyle.paddingRight)
  const padY = parseFloat(headStyle.paddingTop) + parseFloat(headStyle.paddingBottom)
  const gap = parseFloat(headStyle.columnGap) || 0
  const figGap = parseFloat(getComputedStyle(figure).getPropertyValue('--fig-gap')) || 0
  const vw = parseFloat(figure.style.getPropertyValue('--vw'))
  const vh = parseFloat(figure.style.getPropertyValue('--vh'))
  if (!vw || !vh) return
  const narrow = window.matchMedia('(max-width: 860px)').matches
  const free = narrow
    ? head.clientWidth - padX
    : head.clientWidth - padX - title.offsetWidth - arrow.offsetWidth - gap * 2 - figGap
  const maxH = narrow ? 72 : card.clientHeight - padY
  const height = Math.max(narrow ? 48 : 1, Math.min(maxH, (free * vh) / vw))
  deck.style.setProperty('--fig-h', `${height}px`)
  fitCardRow()
}

function fitCardRow() {
  const deck = root.value
  if (!deck) return
  if (!window.matchMedia('(max-width: 860px)').matches) {
    deck.style.removeProperty('--row-h')
    return
  }
  let max = 0
  deck.querySelectorAll<HTMLElement>('.card').forEach((card) => {
    const bubbles = card.querySelector('.bubbles')
    const fig = card.querySelector('.fig')
    if (!bubbles || !fig) return
    const top = card.getBoundingClientRect().top
    const box = bubbles.getBoundingClientRect()
    const figBox = fig.getBoundingClientRect()
    const content = card.dataset.id === 'aktiv'
      ? box.top - top + figBox.height
      : box.bottom - top + figBox.height
    if (content > max) max = content
  })
  if (!max) return
  deck.style.setProperty('--row-h', `${Math.ceil(max + 16)}px`)
}

function showFront() {
  const deck = root.value
  if (!deck) return
  if (deck.getBoundingClientRect().top >= 12) return
  deck.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
}

function place(id: string) {
  order.value = [id, ...order.value.filter((item) => item !== id)]
  showFront()
  const card = cards.find((item) => item.id === id)
  if (!card?.art) return
  plays.value = { ...plays.value, [id]: (plays.value[id] || 0) + 1 }
}

function clearMotion(deck: HTMLElement) {
  deck.style.height = ''
  deck.querySelectorAll<HTMLElement>('.card').forEach((el) => {
    el.getAnimations().forEach((anim) => anim.cancel())
    el.style.position = ''
    el.style.left = ''
    el.style.width = ''
    el.style.right = ''
    el.style.top = ''
    el.style.height = ''
    el.style.marginTop = ''
    el.style.minHeight = ''
    el.style.flex = ''
    el.style.transition = ''
    el.style.zIndex = ''
  })
}

async function bring(id: string) {
  if (order.value[0] === id) return
  const deck = root.value
  if (!deck || reduced()) {
    place(id)
    return
  }

  const token = ++motion
  const deckBox = deck.getBoundingClientRect()
  const nodes = [...deck.querySelectorAll<HTMLElement>('.card')]
  const from = new Map<string, { top: number; height: number; left: number; width: number }>()
  let heroH = 0
  let rowH = 0
  nodes.forEach((el) => {
    const box = el.getBoundingClientRect()
    from.set(el.dataset.id || '', {
      top: box.top - deckBox.top,
      height: box.height,
      left: box.left - deckBox.left,
      width: box.width,
    })
    if (el.classList.contains('front')) heroH = box.height
    else rowH = box.height
  })

  const next = [id, ...order.value.filter((item) => item !== id)]
  const placed = [...from.values()].sort((a, b) => a.top - b.top)
  const stackTop = placed[0]?.top ?? 0
  const heroStep = placed.length > 1 ? placed[1].top - placed[0].top : 0
  const pileStep = placed.length > 2 ? placed[2].top - placed[1].top : heroStep
  const targets = new Map<string, { top: number; height: number }>()
  next.forEach((cardId, index) => {
    const current = from.get(cardId)
    const height = current ? current.height : index === 0 ? heroH : rowH
    const top = index === 0 ? stackTop : stackTop + heroStep + (index - 1) * pileStep
    targets.set(cardId, { top, height })
  })

  const origin = from.get(id)
  if (!origin) return
  const inset = Math.round(Math.min(48, Math.max(18, origin.width * 0.03)))

  deck.style.height = `${deckBox.height}px`
  nodes.forEach((el) => {
    const current = from.get(el.dataset.id || '')
    if (!current) return
    el.getAnimations().forEach((anim) => anim.cancel())
    el.style.transition = 'none'
    el.style.position = 'absolute'
    el.style.left = `${current.left}px`
    el.style.width = `${current.width}px`
    el.style.right = 'auto'
    el.style.top = `${current.top}px`
    el.style.height = `${current.height}px`
    el.style.marginTop = '0'
    el.style.minHeight = '0'
    el.style.flex = 'none'
    if (el.dataset.id === id) el.style.zIndex = '8'
  })

  const rising = nodes.find((el) => el.dataset.id === id)
  rising?.animate(
    [
      {
        left: `${origin.left}px`,
        width: `${origin.width}px`,
        easing: 'cubic-bezier(0.55, 0, 1, 0.7)',
      },
      {
        left: `${origin.left + inset}px`,
        width: `${origin.width - inset * 2}px`,
        offset: 0.14,
      },
      {
        left: `${origin.left + inset}px`,
        width: `${origin.width - inset * 2}px`,
        offset: 0.78,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      { left: `${origin.left}px`, width: `${origin.width}px` },
    ],
    { duration: 1100, fill: 'forwards' },
  )

  await wait(130)
  if (token !== motion) return

  place(id)
  await nextTick()
  await frame()
  await frame()
  if (token !== motion || !root.value) return

  root.value.querySelectorAll<HTMLElement>('.card').forEach((el) => {
    const current = from.get(el.dataset.id || '')
    const target = targets.get(el.dataset.id || '')
    if (!current || !target) return
    el.animate(
      [
        { top: `${current.top}px`, height: `${current.height}px` },
        { top: `${target.top}px`, height: `${target.height}px` },
      ],
      { duration: 620, easing: travelEase, fill: 'forwards' },
    )
  })

  await wait(1020)
  if (token !== motion || !root.value) return
  clearMotion(root.value)
}

function onKey(event: KeyboardEvent) {
  const forward = event.key === 'ArrowDown' || event.key === 'ArrowRight'
  const back = event.key === 'ArrowUp' || event.key === 'ArrowLeft'
  if (!forward && !back) return
  event.preventDefault()
  const ids = order.value
  const nextId = forward ? ids[1] : ids[ids.length - 1]
  if (!nextId) return
  bring(nextId)
  nextTick(() => {
    root.value?.querySelector<HTMLButtonElement>('.card.front .face')?.focus()
  })
}

onMounted(() => {
  fitFigures()
  if (root.value) {
    fitObserver = new ResizeObserver(() => fitFigures())
    fitObserver.observe(root.value)
  }
  document.fonts?.ready.then(() => fitFigures())
})

onUnmounted(() => fitObserver?.disconnect())
</script>

<style scoped>
.mr-deck {
  --fig-h: 140px;
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  padding: 8px 28px 40px;
  scroll-margin-top: 76px;
}

.card {
  --card-h: 280px;
  --aktiv-h: 164px;
  --col-gap: 16px;
  --stroke-in: 6px;
  position: relative;
  z-index: calc(var(--layer) + 1);
  flex: none;
  height: var(--card-h);
  margin-top: -88px;
  border-radius: 28px;
  background: var(--paper);
  color: var(--ink);
  overflow: hidden;
  min-width: 0;
  box-shadow: 0 -12px 28px rgba(0, 0, 0, 0.16);
}

.card:first-child {
  z-index: 7;
  margin-top: 0;
  box-shadow: none;
}

.card:nth-child(2) {
  margin-top: 24px;
}

.head {
  position: relative;
  z-index: 2;
  box-sizing: border-box;
  display: grid;
  height: 100%;
  grid-template-columns: minmax(0, 1fr) auto;
  --pad-t: 20px;
  --pad-b: 20px;
  grid-template-rows: auto auto 1fr;
  column-gap: var(--col-gap);
  align-items: start;
  padding: var(--pad-t) 24px var(--pad-b);
  pointer-events: none;
}

.head.split {
  grid-template-columns: max-content minmax(0, 1fr) auto;
}

.copy {
  grid-column: 1;
  grid-row: 1 / -1;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: min(420px, 100%);
  max-width: 420px;
  min-width: 0;
  pointer-events: none;
}

.card[data-id='ultra'] .copy,
.card[data-id='focus'] .copy,
.card[data-id='fun'] .copy {
  width: max-content;
  max-width: none;
}

.card[data-id='focus'] .lead {
  white-space: nowrap;
  max-width: none;
}

.stack {
  width: min(420px, 100%);
  max-width: 100%;
}

.card[data-id='ultra'] .stack,
.card[data-id='focus'] .stack,
.card[data-id='fun'] .stack {
  width: 0;
  min-width: 100%;
}

.art {
  --fig-gap: 36px;
  grid-column: 2;
  grid-row: 1 / -1;
  min-width: 0;
  margin-right: var(--fig-gap);
  justify-self: end;
  align-self: center;
  pointer-events: none;
}

.art.aktiv {
  --aktiv-inset: calc(var(--fig-gap) + var(--col-gap) + var(--stroke-in));
  align-self: start;
  margin-top: calc(var(--aktiv-inset) - var(--pad-t));
}

.open {
  grid-column: 2;
  grid-row: 1;
}

.head.split .open {
  grid-column: 3;
}

.name {
  margin: 0 !important;
  padding: 0 !important;
  border: 0 !important;
  position: relative;
  z-index: 2;
  width: max-content;
  font-family: 'Noto Sans Mono', ui-monospace, monospace !important;
  font-size: 48px !important;
  font-weight: 600 !important;
  line-height: 1 !important;
  letter-spacing: -0.04em !important;
  text-transform: uppercase !important;
  white-space: nowrap;
  color: var(--ink) !important;
  user-select: none;
}

.lead,
.note {
  margin: 0;
  max-width: 100%;
  text-transform: none !important;
  letter-spacing: 0 !important;
  color: var(--ink) !important;
}

.lead {
  margin-top: 10px;
  font-family: 'Noto Sans Mono', ui-monospace, monospace !important;
  font-size: 32px !important;
  font-weight: 600 !important;
  line-height: 1.25 !important;
}

.note {
  margin-top: 8px;
  font-family: 'Manrope', sans-serif !important;
  font-size: 15px !important;
  font-weight: 500 !important;
  line-height: 1.35 !important;
  white-space: pre-line;
}

.meta {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 16px;
  margin-top: 14px;
  min-width: 0;
  max-width: 100%;
}

.bubbles {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
}

.bubble {
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 14px;
  border: 1.5px solid var(--ink);
  border-radius: 999px;
  background: transparent;
  font-family: 'Noto Sans Mono', ui-monospace, monospace !important;
  font-size: 13px !important;
  font-weight: 500 !important;
  line-height: 1 !important;
  letter-spacing: 0.01em !important;
  text-transform: uppercase !important;
  color: var(--ink) !important;
  white-space: nowrap;
}

.ring {
  position: absolute;
  z-index: 3;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: visible;
}

.ring rect {
  x: 4.5px;
  y: 4.5px;
  width: calc(100% - 9px);
  height: calc(100% - 9px);
  rx: 24px;
  ry: 24px;
  fill: none;
  stroke: #141414;
  stroke-width: 3px;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-box: fill-box;
  transform-origin: center;
  animation: ring-spread 0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.face {
  position: absolute;
  z-index: 1;
  inset: 0;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: inherit;
  background: transparent;
  cursor: pointer;
}

.face:focus {
  outline: none;
}

.face:focus-visible {
  outline: 2px solid #141414;
  outline-offset: -10px;
}

.card.front .face:focus-visible {
  outline: none;
}

.open {
  position: relative;
  z-index: 4;
  flex: none;
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border: 0 !important;
  border-radius: 50%;
  background: #141414 !important;
  color: #fff !important;
  text-decoration: none !important;
  box-shadow: 0 0 0 1px #141414 !important;
  pointer-events: auto;
  transition: background 0.2s ease, box-shadow 0.2s ease;
}

/* Нижняя граница ссылок из шапки VitePress (.VPContent a) на круге рисуется дугой.
   Кольцо своего цвета закрывает край, где фон карточки просвечивает. */
.mr-deck a.open,
.mr-deck a.open:focus {
  color: #fff !important;
  text-decoration: none !important;
  border: 0 !important;
  border-bottom: 0 !important;
  box-shadow: 0 0 0 1px #141414 !important;
}

.mr-deck a.open:hover {
  color: #fff !important;
  text-decoration: none !important;
  border: 0 !important;
  border-bottom: 0 !important;
  background: #fff !important;
  box-shadow: 0 0 0 1px #fff !important;
}

.open svg {
  width: 20px;
  height: 20px;
}

.open path {
  stroke: #fff !important;
}

.open:hover {
  background: #fff !important;
  box-shadow: 0 0 0 1px #fff !important;
}

.open:hover path {
  stroke: #141414 !important;
}

.open:focus-visible {
  outline: 3px solid #141414;
  outline-offset: 3px;
}

@media (max-width: 860px) {
  .mr-deck {
    padding: 12px 16px 36px;
  }

  .card,
  .card.front {
    --card-h: var(--row-h, 381px);
    --aktiv-h: 140px;
    flex: none;
    min-height: 0;
    margin-top: -64px;
    border-radius: 24px;
    box-shadow: 0 -10px 22px rgba(0, 0, 0, 0.16);
  }

  .card:first-child {
    z-index: 7;
    margin-top: 0;
    box-shadow: none;
  }

  .card:nth-child(2) {
    margin-top: 16px;
  }

  .head,
  .head.split {
    --pad-b: 0px;
    --col-gap: 8px;
    grid-template-columns: 1fr auto;
    grid-template-rows: auto 1fr;
    align-content: stretch;
    padding: 16px 16px var(--pad-b);
  }

  .copy,
  .card[data-id='ultra'] .copy,
  .card[data-id='focus'] .copy,
  .card[data-id='fun'] .copy {
    grid-column: 1 / -1;
    grid-row: 1;
    width: 100%;
    max-width: none;
    padding-right: 52px;
  }

  .stack,
  .card[data-id='ultra'] .stack,
  .card[data-id='focus'] .stack,
  .card[data-id='fun'] .stack {
    width: 100%;
    min-width: 0;
    max-width: none;
  }

  .card[data-id='focus'] .lead {
    white-space: normal;
  }

  .art,
  .head.split .art,
  .art.aktiv {
    grid-column: 1 / -1;
    grid-row: 2;
    justify-self: center;
    align-self: center;
    margin-top: 0;
    margin-right: 0;
    --fig-gap: 0px;
  }

  .fig.lf,
  .fig.spray,
  .fig.key,
  .fig.aktiv {
    max-width: 100%;
  }

  .open,
  .head.split .open {
    position: absolute;
    top: 16px;
    right: 16px;
    grid-column: auto;
    grid-row: auto;
  }

  .name {
    font-size: 22px !important;
    line-height: 1 !important;
  }

  .lead {
    margin-top: 8px;
    font-size: 15px !important;
    line-height: 1.25 !important;
  }

  .note {
    margin-top: 6px;
    font-size: 14px !important;
    line-height: 1.35 !important;
  }

  .meta {
    margin-top: 12px;
    gap: 8px;
  }

  .bubble {
    height: 32px;
    padding: 0 12px;
    font-size: 13px !important;
  }

  .ring rect {
    rx: 20px;
    ry: 20px;
  }

  .open {
    width: 40px;
    height: 40px;
  }

  .card[data-id='aktiv'] .copy,
  .card[data-id='aktiv'] .stack {
    display: contents;
  }

  .card[data-id='aktiv'] .head {
    grid-template-rows: auto auto auto auto;
    align-content: start;
  }

  .card[data-id='aktiv'] .name,
  .card[data-id='aktiv'] .lead {
    grid-column: 1 / -1;
    padding-right: 52px;
  }

  .card[data-id='aktiv'] .name { grid-row: 1; }
  .card[data-id='aktiv'] .lead { grid-row: 2; }

  .card[data-id='aktiv'] .note {
    grid-column: 1 / -1;
    grid-row: 3;
  }

  .card[data-id='aktiv'] .meta {
    grid-column: 1;
    grid-row: 4;
    align-self: start;
    margin-right: 12px;
  }

  .card[data-id='aktiv'] .bubbles {
    flex-direction: column;
    align-items: flex-start;
  }

  .card[data-id='aktiv'] .art {
    grid-column: 2;
    grid-row: 4;
    justify-self: end;
    align-self: start;
    margin-top: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ring rect {
    animation: none;
    transform: none;
  }
}

@keyframes ring-spread {
  from {
    transform: scaleX(0);
  }

  to {
    transform: scaleX(1);
  }
}
</style>
