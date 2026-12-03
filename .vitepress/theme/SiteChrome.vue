<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, withBase } from 'vitepress'

const props = defineProps({
  part: { type: String, default:'header' },
})

const route = useRoute()
const to = (href) => withBase(href)
const stuck = ref(false)
const far = ref(false)
const open = ref('')
const mobile = ref(false)

const systems = [
  { text:'Модульные системы', href:'/systems/modular' },
  { text:'Ранскеил', href:'https://runscale.ru/', blank: true },
  { text:'Актив', href:'/aktiv/index' },
]
const company = [
  { text:'Кто мы', href:'/about/company' },
  { text:'Метод', href:'/method/overview' },
  { text:'Технологии', href:'/technology/overview' },
  { text:'Клиенты', href:'/clients/list' },
  { text:'Журнал', href:'/journal/contents/overview' },
  { text:'Контакт', href:'/about/contacts' },
]

function onScroll() {
  stuck.value = window.scrollY > 72
  far.value = window.scrollY > window.innerHeight * 3
}

function toggle(name) {
  open.value = open.value === name ?'' : name
}

function show(name) {
  if (window.matchMedia('(max-width: 860px)').matches) return
  open.value = name
}

function hide(name) {
  if (window.matchMedia('(max-width: 860px)').matches) return
  if (open.value === name) open.value = ''
}

function close() {
  open.value = ''
  mobile.value = false
}

function pagePath(value) {
  let path = String(value || '').split(/[?#]/)[0].replace(/\.html$/, '')
  if (path.endsWith('/index')) path = path.slice(0, -'/index'.length)
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1)
  return path || '/'
}

function isOn(href) {
  const path = pagePath(route.path)
  const target = pagePath(href)
  if (target === '/') return path === '/'
  return path === target || path.startsWith(`${target}/`)
}

function groupOn(items) {
  return items.some((item) => !item.blank && isOn(item.href))
}

function onDoc(event) {
  if (props.part !== 'header') return
  const target = event.target
  if (!(target instanceof Element)) return
  if (target.closest('.modal') || target.closest('.mr-chrome')) return
  close()
}

function onKey(event) {
  if (event.key === 'Escape') close()
}

function toTop() {
  window.scrollTo({ top: 0, left: 0, behavior:'smooth' })
}

watch(mobile, (opened) => {
  document.body.style.overflow = opened ?'hidden' :''
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  document.addEventListener('click', onDoc)
  document.addEventListener('keydown', onKey)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  document.removeEventListener('click', onDoc)
  document.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <footer v-if= "part === 'footer'" class= "mr-foot">
    <span>Модуль Роста © 2026</span>
    <a :href= "to('/terms')">Условия использования</a>
    <a :href= "to('/about/contacts')">Контакт</a>
  </footer>

  <div v-else class= "mr-chrome">
    <header class= "bar">
      <a class= "brand" href= "https://ultra.stage.runscale.ru/" aria-label= "Модуль Роста">
        <img :src= "to('/runscale_logo_2026_2.svg')" alt= "" />
      </a>
      <nav class= "menu" aria-label= "Разделы">
        <a class= "item" :class= "{ on: isOn('/launches') }" :href= "to('/launches')">Запуски</a>
        <div class= "drop" :class= "{ on: groupOn(systems) }" @mouseenter= "show('systems')" @mouseleave= "hide('systems')">
          <button type= "button" :aria-expanded= "open === 'systems'" @click.stop= "toggle('systems')">Системы</button>
          <div class= "panel">
            <a
              v-for= "item in systems"
              :key= "item.href"
              :href= "item.blank ? item.href : to(item.href)"
              :target= "item.blank ?'_blank' : undefined"
              :rel= "item.blank ?'noopener noreferrer' : undefined"
              :class= "{ on: !item.blank && isOn(item.href) }"
              :aria-current= "!item.blank && isOn(item.href) ? 'page' : undefined"
              @click= "close"
            >{{ item.text }}<svg v-if= "item.blank" class= "ext" viewBox= "0 0 24 24" aria-hidden= "true"><path fill= "currentColor" d= "M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3zM5 5h6v2H7v10h10v-4h2v6H5V5z"/></svg></a>
          </div>
        </div>
        <div class= "drop" :class= "{ on: groupOn(company) }" @mouseenter= "show('company')" @mouseleave= "hide('company')">
          <button type= "button" :aria-expanded= "open === 'company'" @click.stop= "toggle('company')">Компания</button>
          <div class= "panel">
            <a v-for= "item in company" :key= "item.href" :class= "{ on: isOn(item.href) }" :aria-current= "isOn(item.href) ? 'page' : undefined" :href= "to(item.href)" @click= "close">{{ item.text }}</a>
          </div>
        </div>
      </nav>
      <a class= "start" :href= "to('/book-my-launch')">Старт</a>
      <button class= "burger" type= "button" :aria-expanded= "mobile" @click.stop= "mobile = !mobile">Меню</button>
    </header>

    <div v-if= "mobile" class= "modal" role= "dialog" aria-modal= "true" aria-label= "Меню" @click.stop>
      <div class= "modal-bar">
        <a class= "brand" href= "https://ultra.stage.runscale.ru/" aria-label= "Модуль Роста" @click= "close">
          <img :src= "to('/runscale_logo_2026_2.svg')" alt= "" />
        </a>
        <button class= "modal-x" type= "button" aria-label= "Закрыть меню" @click= "close">
          <svg viewBox= "0 0 44 44" aria-hidden= "true"><path d= "M14 14 L30 30 M30 14 L14 30" fill= "none" stroke= "currentColor" stroke-width= "2.4" stroke-linecap= "round"/></svg>
        </button>
      </div>
      <div class= "modal-body">
        <a class= "row" :href= "to('/launches')" @click= "close">Запуски</a>
        <div class= "rule"></div>
        <button class= "row" type= "button" :aria-expanded= "open === 'systems'" @click.stop= "toggle('systems')">
          Системы
          <svg class= "pm" viewBox= "0 0 44 44" aria-hidden= "true">
            <circle cx= "22" cy= "22" r= "20" fill= "none" stroke= "currentColor" stroke-width= "1.8"/>
            <path v-if= "open === 'systems'" d= "M14 22 H30" fill= "none" stroke= "currentColor" stroke-width= "2.4" stroke-linecap= "round"/>
            <path v-else d= "M22 14 V30 M14 22 H30" fill= "none" stroke= "currentColor" stroke-width= "2.4" stroke-linecap= "round"/>
          </svg>
        </button>
        <div v-if= "open === 'systems'" class= "nest">
          <a
            v-for= "item in systems"
            :key= "item.href"
            :href= "item.blank ? item.href : to(item.href)"
            :target= "item.blank ?'_blank' : undefined"
            :rel= "item.blank ?'noopener noreferrer' : undefined"
            :class= "{ on: !item.blank && isOn(item.href) }"
            :aria-current= "!item.blank && isOn(item.href) ? 'page' : undefined"
            @click= "close"
          >{{ item.text }}</a>
        </div>
        <div class= "rule"></div>
        <button class= "row" type= "button" :aria-expanded= "open === 'company'" @click.stop= "toggle('company')">
          Компания
          <svg class= "pm" viewBox= "0 0 44 44" aria-hidden= "true">
            <circle cx= "22" cy= "22" r= "20" fill= "none" stroke= "currentColor" stroke-width= "1.8"/>
            <path v-if= "open === 'company'" d= "M14 22 H30" fill= "none" stroke= "currentColor" stroke-width= "2.4" stroke-linecap= "round"/>
            <path v-else d= "M22 14 V30 M14 22 H30" fill= "none" stroke= "currentColor" stroke-width= "2.4" stroke-linecap= "round"/>
          </svg>
        </button>
        <div v-if= "open === 'company'" class= "nest">
          <a v-for= "item in company" :key= "item.href" :class= "{ on: isOn(item.href) }" :aria-current= "isOn(item.href) ? 'page' : undefined" :href= "to(item.href)" @click= "close">{{ item.text }}</a>
        </div>
        <a class= "start modal-start" :href= "to('/book-my-launch')" @click= "close">Старт</a>
      </div>
    </div>

    <button class= "to-top" :class= "{ show: far }" type= "button" @click= "toTop">Наверх</button>

    <div class= "sticky" :class= "{ show: stuck }" :inert= "!stuck">
      <div class= "pill">
        <a class= "brand" href= "https://ultra.stage.runscale.ru/" aria-label= "Модуль Роста">
          <img :src= "to('/runscale_logo_2026_2.svg')" alt= "" />
        </a>
        <nav class= "menu" aria-label= "Разделы">
          <a class= "item" :class= "{ on: isOn('/launches') }" :href= "to('/launches')">Запуски</a>
          <div class= "drop" :class= "{ on: groupOn(systems) }" @mouseenter= "show('systems-s')" @mouseleave= "hide('systems-s')">
            <button type= "button" :aria-expanded= "open === 'systems-s'" @click.stop= "toggle('systems-s')">Системы</button>
            <div class= "panel">
              <a
                v-for= "item in systems"
                :key= "item.href"
                :href= "item.blank ? item.href : to(item.href)"
                :target= "item.blank ?'_blank' : undefined"
                :rel= "item.blank ?'noopener noreferrer' : undefined"
                :class= "{ on: !item.blank && isOn(item.href) }"
              :aria-current= "!item.blank && isOn(item.href) ? 'page' : undefined"
                @click= "close"
              >{{ item.text }}<svg v-if= "item.blank" class= "ext" viewBox= "0 0 24 24" aria-hidden= "true"><path fill= "currentColor" d= "M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3zM5 5h6v2H7v10h10v-4h2v6H5V5z"/></svg></a>
            </div>
          </div>
          <div class= "drop" :class= "{ on: groupOn(company) }" @mouseenter= "show('company-s')" @mouseleave= "hide('company-s')">
            <button type= "button" :aria-expanded= "open === 'company-s'" @click.stop= "toggle('company-s')">Компания</button>
            <div class= "panel">
              <a v-for= "item in company" :key= "item.href" :class= "{ on: isOn(item.href) }" :aria-current= "isOn(item.href) ? 'page' : undefined" :href= "to(item.href)" @click= "close">{{ item.text }}</a>
            </div>
          </div>
        </nav>
        <a class= "start" :href= "to('/book-my-launch')">Старт</a>
      </div>
    </div>
  </div>
</template>

<style>
:root { --vp-nav-height: 0px; }
.VPNav,
.VPFooter { display: none !important; }
.VPContent { padding-top: 0 !important; min-height: calc(100vh - 140px); }
.aside-curtain,
.VPSidebar .curtain { display: none !important; }
@media (min-width: 960px) {
  :root { --vp-sidebar-width: 268px; }
  .VPSidebar {
    top: 76px !important;
    bottom: auto !important;
    height: auto !important;
    max-height: calc(100dvh - 96px);
    left: 16px !important;
    width: 252px !important;
    max-width: 252px !important;
    padding: 0 !important;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
  }
  .VPSidebar .nav {
    background: color-mix(in srgb, var(--vp-c-bg) 72%, #000);
    border-radius: 16px;
    padding: 16px !important;
  }
  .VPSidebar .text {
    padding: 6px 8px !important;
  }
  .VPContent.has-sidebar {
    padding-left: 284px !important;
  }
}
</style>

<style scoped>
.mr-chrome { position: relative; z-index: 40; }
.bar,
.pill {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
}
.bar { padding: 18px 28px 8px; }
.brand { justify-self: start; display: flex; align-items: center; }
.brand img { height: 28px; width: auto; display: block; }
.menu {
  display: flex;
  align-items: center;
  gap: 8px;
}
.item,
.drop > button,
.burger {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 0;
  color: #fff;
  outline: none;
  font-family:'Noto Sans Mono', ui-monospace, monospace;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  height: 40px;
  min-height: 40px;
  padding: 0 14px;
  border-radius: 0;
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
}
.burger {
  background: transparent;
  color: var(--mr-green);
  border-radius: 999px;
  border: 1px solid var(--mr-green);
}
.drop > button {
  display: inline-flex;
  align-items: center;
}
.item,
.drop > button {
  position: relative;
}
.item.on,
.drop.on > button {
  background: transparent;
  color: #fff;
}
.item:hover,
.drop > button:hover,
.item.on:hover,
.drop.on > button:hover {
  background: #26282e;
  color: var(--mr-green);
  border-radius: 0;
  height: 40px;
  min-height: 40px;
}
.drop { position: relative; }
@media (min-width: 861px) {
  .drop::after {
    content:"";
    position: absolute;
    z-index: 49;
    left: 0;
    top: 100%;
    width: 100%;
    height: 16px;
  }
  .drop:hover::after,
  .drop:focus-within::after,
  .drop:has(> button[aria-expanded= "true"])::after {
    z-index: 51;
    width: 280px;
  }
}
.panel {
  position: absolute;
  top: calc(100% + 12px);
  left: 0;
  min-width: 280px;
  padding: 2px 0;
  border-radius: 0;
  background: #101114;
  display: none;
  flex-direction: column;
  z-index: 50;
}
@media (min-width: 861px) {
  .drop:hover > .panel,
  .drop:focus-within > .panel,
  .drop > button[aria-expanded= "true"] + .panel {
    display: flex;
  }
}
.item:hover::before,
.drop > button:hover::before,
.drop > button[aria-expanded= "true"]::before,
.panel::before {
  content:"";
  position: absolute;
  inset: -3px;
  pointer-events: none;
  background-image:
    linear-gradient(#e6e6e6, #e6e6e6), linear-gradient(#e6e6e6, #e6e6e6),
    linear-gradient(#e6e6e6, #e6e6e6), linear-gradient(#e6e6e6, #e6e6e6),
    linear-gradient(#e6e6e6, #e6e6e6), linear-gradient(#e6e6e6, #e6e6e6),
    linear-gradient(#e6e6e6, #e6e6e6), linear-gradient(#e6e6e6, #e6e6e6);
  background-repeat: no-repeat;
  background-size: 10px 1.5px, 1.5px 10px, 10px 1.5px, 1.5px 10px, 10px 1.5px, 1.5px 10px, 10px 1.5px, 1.5px 10px;
  background-position: left top, left top, right top, right top, left bottom, left bottom, right bottom, right bottom;
}
.panel a {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #fff;
  text-decoration: none;
  margin: 0 12px;
  padding: 7px 2px;
  border-radius: 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.22);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.panel a:last-child { border-bottom: 0; }
.panel a:hover,
.panel a.on { color: var(--mr-green) !important; }
@media (min-width: 861px) {
  .drop > button[aria-expanded= "true"],
  .drop.on > button[aria-expanded= "true"],
  .drop > button[aria-expanded= "true"]:hover,
  .drop.on > button[aria-expanded= "true"]:hover {
    position: relative;
    border-radius: 0;
    background: #26282e;
    color: var(--mr-green);
    height: 40px;
    min-height: 40px;
    padding: 0 14px;
  }
}
.ext { width: 14px; height: 14px; color: currentColor; flex: none; }
.start {
  justify-self: end;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  padding: 0 16px;
  border-radius: 999px;
  border: 1.5px solid var(--mr-orange);
  color: var(--mr-orange);
  background: transparent;
  font-family:'Noto Sans Mono', ui-monospace, monospace;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 1px;
  text-transform: uppercase;
  text-decoration: none;
  white-space: nowrap;
}
.start:hover { background: var(--mr-orange); color: #000; }
.burger { display: none; justify-self: end; }
.sticky {
  position: fixed;
  z-index: 60;
  top: 12px;
  left: 50%;
  width: min(860px, calc(100% - 24px));
  transform: translate(-50%, -16px);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.sticky.show {
  opacity: 1;
  transform: translate(-50%, 0);
  pointer-events: auto;
}
.pill {
  min-height: 56px;
  padding: 8px 12px 8px 16px;
  border-radius: 999px;
  background: rgba(12, 14, 18, 0.94);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(16px);
}
.to-top { display: none; }
.mr-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 24px;
  margin: 72px 0 0;
  padding: 32px 32px 40px;
  background: transparent;
  color: var(--mr-green-text);
  font-family:'Noto Sans Mono', ui-monospace, monospace;
  font-size: 12px;
  line-height: 20px;
  font-weight: 500;
  letter-spacing: 0;
}
.mr-foot a { color: inherit; text-decoration: none; }
.mr-foot a:hover { color: var(--mr-green-hover); text-decoration: underline; text-underline-offset: 3px; }
@media (max-width: 860px) {
  .bar { grid-template-columns: 1fr auto; }
  .menu, .bar > .start, .sticky { display: none; }
  .burger { display: inline-flex; align-items: center; }
  .modal {
    position: fixed;
    z-index: 80;
    inset: 0;
    display: flex;
    flex-direction: column;
    background: #0b0d10;
    color: #fff;
  }
  .modal-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 24px 8px;
  }
  .modal-x {
    appearance: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: #1c1e24;
    color: #fff;
    cursor: pointer;
    flex: none;
  }
  .modal-x svg {
    display: block;
    width: 44px;
    height: 44px;
  }
  .modal-body {
    display: flex;
    flex-direction: column;
    padding: 12px 0 32px;
    overflow: auto;
  }
  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
    width: 100%;
    height: 64px;
    min-height: 64px;
    margin: 0;
    padding: 0 24px;
    border: 0;
    background: transparent;
    color: #fff;
    font: inherit;
    font-size: 15px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    text-decoration: none;
    text-align: left;
    cursor: pointer;
  }
  .rule {
    height: 1px;
    margin: 0 24px;
    background: rgba(255, 255, 255, 0.14);
  }
  .pm {
    display: block;
    width: 44px;
    height: 44px;
    flex: none;
    color: rgba(255, 255, 255, 0.92);
  }
  .nest {
    display: flex;
    flex-direction: column;
    padding: 0 24px 8px 40px;
  }
  .nest a {
    padding: 10px 0;
    color: rgba(255, 255, 255, 0.82);
    text-decoration: none;
    font-size: 14px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .nest a.on { color: var(--mr-orange); }
  .modal-start {
    box-sizing: border-box;
    width: calc(100% - 48px);
    height: 64px;
    min-height: 64px;
    margin: 0 24px;
    padding: 0;
    justify-content: center;
  }
  .to-top.show {
    display: block;
    position: fixed;
    z-index: 45;
    left: 50%;
    bottom: 16px;
    transform: translateX(-50%);
    width: min(420px, calc(100% - 32px));
    height: 44px;
    border: 0;
    border-radius: 12px;
    background: #12141a;
    color: var(--mr-green-text);
    font: inherit;
    font-size: 14px;
    cursor: pointer;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.4);
  }
  .modal ~ .to-top { display: none; }
}
</style>
