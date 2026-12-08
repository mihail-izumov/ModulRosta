import { defineConfig, DefaultTheme } from 'vitepress'
import pkg from '../package.json' with { type: 'json' }
import { prefixPublicAssets } from './prefix-assets.mjs'

const { version } = pkg
const siteBase = '/'

const HOME_OG_SITE_NAME = 'Модуль Роста'
const HOME_OG_TITLE = 'Доступные цифровые системы'
const HOME_OG_DESCRIPTION =
  'Ваш партнер по технологиям. Помогаем бизнесу с высоким потенциалом обрести ясность, построить автономную систему управления и выйти на траекторию устойчивого роста.'
const HOME_OG_URL = 'https://gderost.ru/'
const HOME_OG_IMAGE = 'https://gderost.ru/og-icon.png'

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

const HOME_OG_BLOCK_RE =
  /<meta property="og:type"[\s\S]*?<meta property="og:locale" content="ru_RU" \/>\s*\n?/m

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
    /* === Plausible Analytics === */
    ['script', { defer: '', 'data-domain': 'gderost.ru', src: 'https://plausible.io/js/pa-AwYkJ_iN6rooX5CCwAIQH.js' }],
    ['script', {}, `window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init()`],

    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${siteBase}runscale_icon_2026.svg` }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Noto+Sans+Mono:wght@400;500;600;700&display=swap', rel: 'stylesheet' }],
    ['script', {}, `
    (function() {
      function createFooterContent() {
        var links = [
          { text: 'Журнал', href: '/journal/contents/overview' },
          { text: 'Контакт', href: '/about/contacts' },
          { text: 'Условия использования', href: '/terms' },
          { text: 'Телеграм-канал', href: 'https://t.me/runScale', target: '_blank' },
          { text: 'Система', href: '/system/overview' }
        ];
        var html = '<hr style="border: 0; border-top: 1px solid var(--vp-c-divider); margin: 24px 0;">';
        html += '<div class="custom-footer-links"><div class="footer-row">';
        links.slice(0, 3).forEach(function(link, i) {
          if (i > 0) html += '<span class="dot-separator">•</span>';
          html += '<a href="' + link.href + '"' + (link.target ? ' target="' + link.target + '" rel="noopener noreferrer"' : '') + '>' + link.text + '</a>';
        });
        html += '</div><div class="footer-row">';
        links.slice(3).forEach(function(link, i) {
          if (i > 0) html += '<span class="dot-separator">•</span>';
          html += '<a href="' + link.href + '"' + (link.target ? ' target="' + link.target + '" rel="noopener noreferrer"' : '') + '>' + link.text + '</a>';
        });
        html += '</div></div>';
        html += '<div style="margin-top: 24px; text-align: center;">';
        html += '<div style="color: white; font-size: 14px; font-family: Noto Sans Mono, ui-monospace, monospace;">Расти по своим правилам.</div>';
        html += '<div style="color: var(--vp-c-text-2); margin-top: 4px; font-size: 14px; text-align: center; font-family: Noto Sans Mono, ui-monospace, monospace;">© Модуль Роста</div>';
        return html;
      }
      function replaceFooter() {
        return;
      }
      function updateApplyLinkTarget() {
        var applyLinks = document.querySelectorAll('.VPSocialLink[aria-label="login-link"]');
        applyLinks.forEach(function(applyLink) {
          applyLink.href = '/book-my-launch';
          applyLink.setAttribute('target', '_self');
          applyLink.removeAttribute('rel');
          var newLink = document.createElement('a');
          newLink.href = '/book-my-launch';
          newLink.className = applyLink.className;
          newLink.setAttribute('aria-label', 'login-link');
          newLink.setAttribute('target', '_self');
          Array.from(applyLink.attributes).forEach(function(attr) {
            if (attr.name !== 'href' && attr.name !== 'target' && attr.name !== 'rel') {
              newLink.setAttribute(attr.name, attr.value);
            }
          });
          applyLink.parentNode.replaceChild(newLink, applyLink);
        });
      }
      /* Plausible: клик по кнопке «Бронь запуска» в навбаре.
         Делегированный listener на document (capture) — переживает
         пересоздание ноды в updateApplyLinkTarget (ссылка клонируется)
         и SPA-навигацию VitePress. Вешается один раз при инициализации. */
      document.addEventListener('click', function(e) {
        var el = e.target;
        var link = el && el.closest ? el.closest('.VPSocialLink[aria-label="login-link"]') : null;
        if (link && window.plausible) window.plausible('Бронь запуска (навбар)');
      }, true);
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() { replaceFooter(); updateApplyLinkTarget(); });
      } else { replaceFooter(); updateApplyLinkTarget(); }
      window.addEventListener('load', function() { replaceFooter(); updateApplyLinkTarget(); });
      setTimeout(function() { replaceFooter(); updateApplyLinkTarget(); }, 1000);
      setTimeout(function() { replaceFooter(); updateApplyLinkTarget(); }, 2000);
      var lastUrl = location.href;
      new MutationObserver(function() {
        var url = location.href;
        if (url !== lastUrl) {
          lastUrl = url;
          setTimeout(function() { replaceFooter(); updateApplyLinkTarget(); }, 100);
        }
      }).observe(document, { subtree: true, childList: true });
    })();
    `],
    ['link', { rel: 'stylesheet', href: `${siteBase}mr-vp-overrides.css` }],
  ],
  base: siteBase,
  vite: { plugins: [prefixPublicAssets()] },
  outDir: '.vitepress/dist',
  description: 'Находим то, что другие упускают.',
  transformHtml(code, _id, { pageData }) {
    if (pageData.relativePath !== 'index.md') return
    let html = code.replace('<html lang="en-US"', '<html lang="ru"')
    html = html.replace(HOME_OG_BLOCK_RE, '')
    html = html.replace(HOME_OG_BLOCK_RE, '')
    const og = homeOpenGraphHead()
    if (!html.includes('property="og:image"')) {
      html = html.replace(
        /(<meta name="description" content="[^"]*">)\s*\n/,
        `$1\n    ${og}\n`,
      )
    }
    return html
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
