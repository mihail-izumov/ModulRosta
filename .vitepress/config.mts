import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, DefaultTheme } from 'vitepress'
import pkg from '../package.json' with { type: 'json' }
import { prefixPublicAssets } from './prefix-assets.mjs'

const { version } = pkg
const siteBase = '/'

const HOME_OG_SITE_NAME = 'Модуль Роста'
const HOME_OG_TITLE = 'Доступные цифровые системы'
const HOME_OG_DESCRIPTION =
  'Ваш партнер по технологиям. Помогаем бизнесу с высоким потенциалом обрести ясность, построить автономную систему управления и выйти на траекторию устойчивого роста.'
/** ?tg=1 и /home/ — адреса вне «битого» кэша Telegram для голого /. */
const HOME_OG_SHARE_QUERY = 'tg=1'
const HOME_OG_URL = `https://gderost.ru/?${HOME_OG_SHARE_QUERY}`
const HOME_OG_MIRROR_PATH = '/home/'
const HOME_OG_MIRROR_URL = `https://gderost.ru${HOME_OG_MIRROR_PATH}`
const HOME_OG_IMAGE = 'https://gderost.ru/og-share-v2.png'
const HOME_META_DESCRIPTION = HOME_OG_DESCRIPTION

function escapeHtmlAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
}

/** Главная для бота Telegram: тот же каркас head, что у 0err.ru (app/index.html). */
function buildLeanHomeHtml(code: string): string {
  const appScript = code.match(/<script type="module" src="([^"]+)"><\/script>/)?.[1]
  const styleSheet = code.match(/<link rel="preload stylesheet" href="([^"]+)" as="style">/)?.[1]
  if (!appScript || !styleSheet) return code

  const appDiv = code.match(/<div id="app">[\s\S]*?<\/div>/)?.[0] ?? '<div id="app"></div>'
  const vpData = code.match(/<script>window\.__VP_HASH_MAP__[\s\S]*?<\/script>/)?.[0] ?? ''
  const teleports = code.match(/<body>([\s\S]*?)<div id="app">/)?.[1] ?? '\n    '
  const desc = escapeHtmlAttr(HOME_META_DESCRIPTION)

  return `<!doctype html>
<html lang="ru" class="dark">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/runscale_icon_2026.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${desc}" />
    ${homeOpenGraphHead()}
    <title>${HOME_OG_SITE_NAME}</title>
    <link rel="stylesheet" href="${styleSheet}" />
    <link rel="stylesheet" href="/vp-icons.css" />
    <link rel="stylesheet" href="/mr-vp-overrides.css" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&amp;family=Noto+Sans+Mono:wght@400;500;600;700&amp;display=swap" />
  </head>
  <body>${teleports}
    <script>if(location.pathname==='/'&&!location.search)location.replace('/?${HOME_OG_SHARE_QUERY}'+location.hash)<\/script>
    ${appDiv}
    ${vpData}
    <script type="module" src="${appScript}"><\/script>
    <script defer src="/mr-nav-boot.js"><\/script>
  </body>
</html>`
}

/** Как в app/index.html на 0err.ru: charset, затем OG, без twitter. */
function homeOpenGraphHead(): string {
  return [
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${HOME_OG_SITE_NAME}" />`,
    `<meta property="og:title" content="${HOME_OG_TITLE}" />`,
    `<meta property="og:description" content="${HOME_OG_DESCRIPTION}" />`,
    `<meta property="og:url" content="${HOME_OG_URL}" />`,
    `<meta property="og:image" content="${HOME_OG_IMAGE}" />`,
    '<meta property="og:image:type" content="image/png" />',
    '<meta property="og:image:width" content="512" />',
    '<meta property="og:image:height" content="512" />',
    '<meta property="og:locale" content="ru_RU" />',
  ].join('\n    ')
}

export default defineConfig({
  title: 'Модуль Роста',
  appearance: 'force-dark',
  locales: {
    '/': {
      lang: 'ru-RU',
      title: 'Модуль Роста',
      description: 'Находим то, что другие упускают.',
    },
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${siteBase}runscale_icon_2026.svg` }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Noto+Sans+Mono:wght@400;500;600;700&display=swap', rel: 'stylesheet' }],
    ['link', { rel: 'stylesheet', href: `${siteBase}mr-vp-overrides.css` }],
    ['script', { defer: '', src: `${siteBase}mr-nav-boot.js` }],
  ],
  base: siteBase,
  vite: { plugins: [prefixPublicAssets()] },
  outDir: '.vitepress/dist',
  description: 'Находим то, что другие упускают.',
  transformHtml(code, _id, { pageData }) {
    if (pageData.relativePath === 'index.md') return buildLeanHomeHtml(code)
    return code.replace('<html lang="en-US"', '<html lang="ru"')
  },
  buildEnd(siteConfig) {
    const outDir = siteConfig.outDir ?? '.vitepress/dist'
    const indexPath = path.join(outDir, 'index.html')
    if (!fs.existsSync(indexPath)) return
    const html = fs.readFileSync(indexPath, 'utf8')
    const mirrorDir = path.join(outDir, 'home')
    const mirrorHtml = html.replaceAll(HOME_OG_URL, HOME_OG_MIRROR_URL)
    fs.mkdirSync(mirrorDir, { recursive: true })
    fs.writeFileSync(path.join(mirrorDir, 'index.html'), mirrorHtml)
  },
  themeConfig: {
    logo: { src: '/runscale_logo_2026_2.svg', alt: 'Модуль Роста' },
    siteTitle: false,
    sidebarMenuLabel: 'Больше',
    aside: false,
    outline: false,
    outlineTitle: 'На этой странице',
    returnToTopLabel: 'Наверх',
    docFooter: {
      prev: 'Предыдущая страница',
      next: 'Следующая страница'
    },
    notFound: {
      title: 'СТРАНИЦА НЕ НАЙДЕНА',
      quote: 'Но если вы не измените направление, и если вы продолжите искать, вы можете в конечном итоге оказаться там, куда вы направляетесь.',
      linkText: 'Вернуться домой'
    },
    sidebar: {
      '/brew/': sidebarBrew(),
      '/radar/index-smr/': sidebarRadarSamara(),
      '/radar/': sidebarRadarRussia(),
      '/checkup/': sidebarCheckup(),
      '/checkup/prep/': sidebarCheckupPrep(),
      '/about/': sidebarAbout(),
      '/method/': sidebarMethod(),
      '/technology/': sidebarTechnology(),
      '/system/': sidebarSystem(),
      '/journal/': sidebarJournal(),
      '/clients/': sidebarClients(),
      '/terms/': sidebarTerms()
    },
    nav: nav(),
    socialLinks: [
      { icon: 'github', link: '/book-my-launch', ariaLabel: 'login-link' }
    ],
  }
})

function nav(): DefaultTheme.NavItem[] {
  return [
    { text: 'Запуски', link: '/launches' },
    {
      text: 'Системы', items: [
        { text: 'Модульные системы', link: '/systems/modular' },
        { text: 'Ранскеил', link: 'https://runscale.ru/', target: '_blank' },
        { text: 'Актив', link: '/aktiv/index' }
      ]
    },
    {
      text: 'Компания', items: [
        { text: 'Кто мы', link: '/about/company' },
        { text: 'Метод', link: '/method/overview' },
        { text: 'Технологии', link: '/technology/overview' },
        { text: 'Клиенты', link: '/clients/list' },
        { text: 'Журнал', link: '/journal/contents/overview' },
        { text: 'Контакт', link: '/about/contacts' }
      ]
    }
  ]
}

function sidebarBrew(): DefaultTheme.SidebarItem[] {
  return [{ text: "B‑R‑E‑W", collapsed: false, items: [
    { text: 'Платформа', link: '/brew/run' },
    { text: 'Протокол', link: '/brew/protocol' },
    { text: '→ Подключиться', link: '/brew/membership' }
  ]}]
}

function sidebarRadarSamara(): DefaultTheme.SidebarItem[] {
  return [{ text: 'Индекс Роста // Самара', collapsed: false, items: [
    { text: 'Рейтинг', link: '/radar/index-smr/overview' },
    { text: 'Калькулятор', link: '/radar/index-smr/calc' },
    { text: 'Симулятор', link: '/radar/signal/coffee-points-smr-2025/dashboard' }
  ]}]
}

function sidebarRadarRussia(): DefaultTheme.SidebarItem[] {
  return [{ text: 'Радар', collapsed: false, items: [
    { text: 'Обзор рынка', link: '/radar/overview' },
    { text: 'Скрытый потенциал', link: '/radar/scale_index' },
    { text: 'Фильтр потенциала', link: '/radar/filter' },
    { text: 'Кто Анна', link: '/radar/who-is-anna' },
    { text: 'Программа рекомендаций', link: '/radar/invite' }
  ]}]
}

function sidebarCheckup(): DefaultTheme.SidebarItem[] {
  return [{ text: 'Чекап', collapsed: false, items: [
    { text: 'Обзор', link: '/checkup/overview' },
    { text: 'Карта чекапа', link: '/checkup/roadmap' },
    { text: 'Глубокий чекап', link: '/checkup/deep' },
    { text: 'Чекап инвестпроекта', link: '/checkup/invest' },
    { text: 'Подготовка к чекапу', link: '/checkup/prep/overview' },
    { text: '→ Пройти Чекап', link: '/apply' }
  ]}]
}

function sidebarCheckupPrep(): DefaultTheme.SidebarItem[] {
  return [{ text: 'Подготовка к чекапу', collapsed: false, items: [
    { text: 'Обзор', link: '/checkup/prep/overview' },
    { text: '1 - Скрытые проблемы, которые блокируют рост', link: '/checkup/prep/01-hidden-problems-blocking-growth' },
    { text: '2 - Почему мы запрашиваем готовые отчёты, а не доступы к системам', link: '/checkup/prep/02-why-we-request-ready-reports-not-system-access' },
    { text: '3 - Почему важно смотреть на весь бизнес, а не на «локальные проблемы»', link: '/checkup/prep/03-system-diagnostics-vs-one-time-solutions' },
    { text: '4 - Чекап как первый шаг к фрейм-менеджменту', link: '/checkup/prep/04-checkup-for-data-driven-decisions' },
    { text: '5 - ИИ-аналитика в модели RAG: как живая база знаний меняет подход', link: '/checkup/prep/05-ai-analytics-rag-management' },
    { text: '6 - 10 разделов аналитики: анатомия вашего бизнеса', link: '/checkup/prep/06-10-diagnostic-sections' },
    { text: '7 - Три принципа здоровой аналитики на практике', link: '/checkup/prep/07-three-reliable-analytics-principles' },
    { text: '8 - Как превратить аналитику в ресурс роста – Итоги серии', link: '/checkup/prep/08-analytics-transparent-management' },
    { text: 'Чек-лист готовности', link: '/checkup/prep/checklist' },
  ]}]
}

function sidebarAbout(): DefaultTheme.SidebarItem[] {
  return [{ text: 'Компания', collapsed: false, items: [
    { text: 'Кто мы', link: '/about/company' },
    { text: 'Мы, Растем', link: '/about/mission' },
    { text: 'Не только цифры, но и эмоции', link: '/about/balance' },
    { text: 'Контакт', link: '/about/contacts' }
  ]}]
}

function sidebarMethod(): DefaultTheme.SidebarItem[] {
  return [{ text: 'Метод', collapsed: false, items: [
    { text: 'Обзор', link: '/method/overview' },
    { text: '3 принципа здоровой аналитики', link: '/method/the-three-principles' },
    { text: 'Метод эффективной трансформации', link: '/method/transform' },
    { text: 'Фрейм-менеджмент', link: '/method/frames' },
    { text: 'Рост – это не гонка, а приключение', link: '/method/not-a-race' },
    { text: 'Сравнить', link: '/method/pro-et-contra' }
  ]}]
}

function sidebarTechnology(): DefaultTheme.SidebarItem[] {
  return [{ text: 'Технологии', collapsed: false, items: [
    { text: 'Обзор', link: '/technology/overview' },
    { text: 'Живая база знаний', link: '/technology/datahub' },
    { text: 'Аналитика 360°', link: '/technology/analytics-360' },
    { text: 'ИИ-ассистент продаж', link: '/technology/anna' },
    { text: 'Речевая аналитика', link: '/technology/wordpower' },
    { text: 'Дистанционные стратегические сессии', link: '/technology/vision-now' },
    { text: 'Живые Стандарты', link: '/technology/live-standarts' }
  ]}]
}

function sidebarSystem(): DefaultTheme.SidebarItem[] {
  return [{ text: 'Система роста бизнеса', collapsed: false, items: [
    { text: 'Обзор', link: '/system/overview' },
    { text: '12-нед. интенсив', link: '/system/12-weeks' }
  ]}]
}

function sidebarJournal(): DefaultTheme.SidebarItem[] {
  return [{ text: 'Журнал', collapsed: false, items: [
    { text: 'Содержание', link: '/journal/contents/overview' },
    { text: 'Кейсы', link: '/journal/contents/cases' },
    { text: 'Статьи', link: '/journal/contents/articles' }
  ]}]
}

function sidebarClients(): DefaultTheme.SidebarItem[] {
  return [{ text: 'Клиенты', collapsed: false, items: [
    { text: 'Обзор', link: '/clients/list' },
    { text: 'БумБастик', link: '/clients/boombastic' },
    { text: 'Optima Space', link: '/clients/optima-space' },
    { text: 'Конкордия-Авто', link: '/clients/konkordiya-auto' },
    { text: 'Блумкидс', link: '/clients/bloomkids' },
    { text: 'Чишминский Молочный Завод', link: '/clients/chishminskiy' },
    { text: 'Ермолаевъ', link: '/clients/ermolaev' },
    { text: 'FIZ Культура', link: '/clients/fiz-kultura.md' },
    { text: 'Фонд им. Дмитрия Хворостовского', link: '/clients/hvorostovsky-foundation' },
    { text: 'Milimon', link: '/clients/milimon.md' },
    { text: 'SM Live', link: '/clients/sm-live' },
    { text: 'SMSTRETCHING', link: '/clients/smstretching' },
    { text: 'СУПЕРЛЕНД', link: '/clients/superland' },
    { text: 'WOODLED', link: '/clients/woodled' },
    { text: 'World Plastics Summit 2022', link: '/clients/world-plastics-summit-2022' }
  ]}]
}

function sidebarTerms(): DefaultTheme.SidebarItem[] {
  return [{ text: 'Условия использования', collapsed: false, items: [
    { text: 'Соглашения', link: '/terms' },
    { text: 'Политика конфиденциальности', link: '/terms/policy' },
    { text: 'Согласие на обработку данных', link: '/terms/privacy' }
  ]}]
}
