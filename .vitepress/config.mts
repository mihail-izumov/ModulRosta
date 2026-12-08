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

function homeOpenGraphHead(): string {
  return [
    '<meta property="og:type" content="website">',
    `<meta property="og:site_name" content="${HOME_OG_SITE_NAME}">`,
    `<meta property="og:title" content="${HOME_OG_TITLE}">`,
    `<meta property="og:description" content="${HOME_OG_DESCRIPTION}">`,
    `<meta property="og:url" content="${HOME_OG_URL}">`,
    `<meta property="og:image" content="${HOME_OG_IMAGE}">`,
    `<meta property="og:image:secure_url" content="${HOME_OG_IMAGE}">`,
    '<meta property="og:image:type" content="image/png">',
    '<meta property="og:image:width" content="512">',
    '<meta property="og:image:height" content="512">',
    `<meta property="og:image:alt" content="${HOME_OG_SITE_NAME}">`,
    '<meta property="og:locale" content="ru_RU">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${HOME_OG_TITLE}">`,
    `<meta name="twitter:description" content="${HOME_OG_DESCRIPTION}">`,
    `<meta name="twitter:image" content="${HOME_OG_IMAGE}">`,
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
    ['style', {}, `
    .VPSwitchAppearance{display:none!important}
    .VPHero .name,.VPHero .text,.VPHero .tagline{color:white!important}
    .VPHero .tagline a{color:var(--vp-c-brand-2)!important;text-decoration:none;transition:all .3s ease}
    .VPHero .tagline a:hover{color:var(--vp-c-brand-1)!important;text-decoration:underline}
    .VPHero .VPButton{background-color:var(--vp-c-brand-1)!important;border-color:var(--vp-c-brand-1)!important;color:white!important;transition:all .3s ease;text-decoration:none!important}
    .VPHero .VPButton:hover{background-color:var(--vp-c-brand-2)!important;border-color:var(--vp-c-brand-2)!important;color:#000!important;transform:translateY(-2px);text-decoration:none!important}
    .VPContent a{color:var(--vp-c-brand-2);text-decoration:none;border-bottom:1px solid transparent;transition:all .3s ease}
    .VPContent a:hover{color:var(--vp-c-brand-1);border-bottom-color:var(--vp-c-brand-1)}
    .VPFeature .title,.VPFeature .link-text{transition:color .25s ease-in-out}
    .VPFeature .link-text{color:var(--vp-c-brand-1)}
    a.VPFeature.link:hover .title,a.VPFeature.link:hover .link-text{color:var(--vp-c-brand-2)}
    html:not(.dark) .VPFeature{background-color:#202124!important;border-color:#3c3c3c!important}
    html:not(.dark) .VPFeature .title{color:#00ff88!important}
    html:not(.dark) .VPFeature .details{color:rgba(235,235,245,.6)!important}
    html:not(.dark) .VPFeature .link-text{color:#00ff88!important}
    html:not(.dark) .VPFeature .link-text .icon{fill:#00ff88!important}
    html:not(.dark) a.VPFeature.link:hover{background-color:#2f2f2f!important;border-color:#555!important}
    
    :root{
      --vp-c-brand-1:#00ff88;
      --vp-c-brand-2:#5dffb1;
      --vp-c-brand-3:#00ff88;
      --vp-c-brand-soft:rgba(0,255,136,.16);
      --vp-c-bg-mute:#16181c;
      --vp-c-bg-soft:#16181c;
      --vp-c-divider:rgba(255,255,255,.08);
      --vp-c-gutter:#16181c;
      --vp-c-text-2:#9ee8c4;
      --vp-c-text-3:#6fbf9a;
    }
    .vp-doc a, .VPDoc a, .VPContent a{
      color:#00ff88!important;
      text-decoration:underline!important;
      text-underline-offset:3px;
    }
    .vp-doc a:hover, .VPDoc a:hover, .VPContent a:hover{
      color:#5dffb1!important;
      text-decoration:underline!important;
    }
    .VPContent a.project-button,
    .VPContent a.user-card-button,
    .VPContent a.card-button,
    .VPContent a.btn-calc{
      color:#002816!important;
      text-decoration:none!important;
    }
    .VPContent a.project-button:hover,
    .VPContent a.user-card-button:hover,
    .VPContent a.card-button:hover,
    .VPContent a.btn-calc:hover{
      color:#002816!important;
      text-decoration:none!important;
    }
    .VPSidebar .link:hover .text,
    .VPSidebar .is-active > .item > .link .text{
      color:#00ff88!important;
      text-decoration:underline;
      text-underline-offset:3px;
    }
    .VPSidebar .link:hover .text{color:#5dffb1!important}
    .VPLocalNavOutlineDropdown .items,
    .VPLocalNavOutlineDropdown .header,
    .VPLocalNavOutlineDropdown .outline{
      background:#1b1b1f!important;
      opacity:1!important;
    }
    .VPLocalNavOutlineDropdown .items{
      z-index:80;
      border:1px solid rgba(255,255,255,.12)!important;
      box-shadow:none!important;
    }
    .user-card-button, .btn-calc:not(:disabled), .project-button, .card-button{
      background:#00ff88!important;
      color:#002816!important;
    }
    .user-card-button:hover, .btn-calc:not(:disabled):hover, .project-button:hover, .card-button:hover{
      background:#5dffb1!important;
      color:#002816!important;
      text-decoration:underline!important;
    }
    .icon-green{color:#00ff88!important}
    .status-growing{color:#00ff88!important;background:rgba(0,255,136,.15)!important;border-color:rgba(0,255,136,.35)!important}
    
    .VPNavBarTitle .logo{height:32px!important;width:auto!important}
    
    /* ═══ Nav hover: amber ═══ */
    .VPNavBar .VPNavBarMenu .VPNavBarMenuLink:hover{color:#000!important;background:#ff8800!important}
    .VPNavBar .VPNavBarMenu .VPNavBarMenuLink.active{color:#ff8800!important;background:transparent!important}
    .VPNavBar .VPNavBarMenu .VPFlyout.active > button .text{color:#ff8800!important}
    .VPNavBar .VPNavBarMenu .VPFlyout > button:hover{background:#ff8800!important}
    .VPNavBar .VPNavBarMenu .VPFlyout > button:hover .text{color:#000!important}
    .VPMenu .VPMenuLink a:hover,.VPFlyout .VPMenuLink a:hover{background-color:#ff8800!important}
    .VPMenu .VPMenuLink a:hover span,.VPFlyout .VPMenuLink a:hover span{color:#000!important}
    .VPMenuLink a.active span,.VPLink.link.active span{color:#ff8800!important}
    .VPNavScreen .VPNavScreenMenuLink:hover{color:#ff8800!important}
    .VPNavScreen .VPNavScreenMenuGroup .button-text{color:#fff!important;text-transform:uppercase!important;letter-spacing:1px!important;font-family:'Noto Sans Mono',ui-monospace,monospace!important}
    .VPNavScreen .VPNavScreenMenuGroup.open .button-text{color:#ff8800!important}
    .VPNavScreen .VPNavScreenMenuGroup .item a:hover{color:#ff8800!important}
    .VPNavScreen .VPNavScreenMenuGroup .bb-chevron-wrap svg{stroke:#ff8800!important}
    
    /* ═══ External link icon: bigger, amber ═══ */
    .VPNavBar .VPNavBarMenu .VPNavBarMenuLink .vpi-external-link,
    .VPNavBar .VPNavBarMenu .VPNavBarMenuLink svg.icon{width:14px!important;height:14px!important;color:#ff8800!important;fill:#ff8800!important;margin-left:4px!important}
    .VPNavBar .VPNavBarMenu .VPNavBarMenuLink:hover .vpi-external-link,
    .VPNavBar .VPNavBarMenu .VPNavBarMenuLink:hover svg.icon{color:#000!important;fill:#000!important}
    .vpi-external-link{color:#ff8800!important;width:14px!important;height:14px!important}
    .VPNavBarMenuLink .text-icon,.VPNavScreenMenuLink .text-icon{color:#ff8800!important;width:16px!important;height:16px!important}
    .VPNavBarMenuLink:hover .text-icon{color:#000!important}
    
    /* ═══ Dropdown alignment fix ═══ */
    .VPNavBar .VPNavBarMenu .VPFlyout .VPMenu{right:0!important;left:auto!important;transform:none!important;min-width:180px!important}
    .VPNavBar .VPNavBarMenu .VPFlyout{position:relative!important}
    
    /* ═══ Exo 2 for nav ═══ */
    .VPNavBar .VPNavBarMenu .VPNavBarMenuLink,
    .VPNavBar .VPNavBarMenu .VPFlyout > button .text,
    .VPNavScreen .VPNavScreenMenuLink,
    .VPNavScreen .VPNavScreenMenuGroup .title,
    .VPNavScreen .VPNavScreenMenuGroup .item a,
    .VPMenu .VPMenuLink .text,
    .VPFlyout .VPMenuLink .text,
    .VPMenu .VPMenuItem .text,
    .VPFlyout .VPMenuItem .text,
    .VPMenuGroup .title {
      font-family: 'Noto Sans Mono', ui-monospace, monospace !important;
      text-transform: uppercase !important;
      letter-spacing: 1px !important;
    }
    
    /* ═══ Exo 2 for footer ═══ */
    .custom-footer-links,
    .footer-row,
    .footer-row a,
    .VPFooter {
      font-family: 'Noto Sans Mono', ui-monospace, monospace !important;
    }
    
    @media (min-width:961px){
      .VPNavBar .content{gap:0!important}
      .VPNavBarMenu{margin-right:0!important}
      .VPNavBarSocialLinks{min-width:auto!important;justify-content:flex-end!important;gap:16px!important;margin-left:0!important;flex-shrink:0!important}
      .VPSocialLink:not(:last-child){margin-right:4px!important}
    }
    
    @media (max-width:960px) and (min-width:769px){
      .VPNavBar .content{gap:0!important}
      .VPNavBarMenu{margin-right:0!important}
      .VPNavBarSocialLinks{margin-left:4px!important;gap:12px!important;flex-shrink:0!important}
      .VPSocialLink:not(:last-child){margin-right:2px!important}
    }
    
    @media (max-width:768px){
      .VPNavBar .VPNavBarSocialLinks{display:none!important}
      .VPNavScreen{overflow-y:auto!important}
      .VPNavScreen .VPNavScreenMenu{padding-bottom:16px!important}
      .VPNavScreen .VPNavScreenSocialLinks,.VPNavScreen .VPNavScreenAppearance{margin:16px!important;padding:16px!important;border:1px solid var(--vp-c-divider)!important;border-radius:8px!important;background:var(--vp-c-bg-soft)!important}
      .VPNavScreen .VPNavScreenAppearance{display:none!important}
      .VPNavScreen .VPNavScreenSocialLinks{display:flex!important;flex-direction:column!important;gap:12px!important}
      .VPNavScreen .VPSocialLink{display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important;background:transparent!important;border-radius:0!important;border:none!important;transition:all .3s ease!important;text-decoration:none!important}
      .VPNavScreen .VPSocialLink:hover{background:transparent!important;border-color:transparent!important}
      .VPNavScreen .VPSocialLink[aria-label="login-link"]::after{
        display:flex!important;
        align-items:center!important;
        justify-content:center!important;
        width:100%!important;
        content:"СТАРТ"!important;
        background:transparent!important;
        border:1.5px solid #ff8800!important;
        color:#ff8800!important;
        font-size:16px!important;
        font-weight:500!important;
        font-family:'Noto Sans Mono',ui-monospace,monospace!important;
        letter-spacing:1px!important;
        border-radius:9999px!important;
        padding:18px!important;
        margin:0!important;
        height:52px!important;
        min-height:52px!important;
        text-transform:uppercase!important;
        transition:all .3s ease!important;
      }
      .VPNavScreen .VPSocialLink[aria-label="login-link"]:hover::after{
        background:#ff8800!important;
        color:#000!important;
      }
      .footer-row{flex-direction:column!important;gap:8px!important}
      .dot-separator{display:none!important}
      /* ═══ Mobile menu +/× icons: orange, 2x bigger ═══ */
      .VPNavScreen .VPNavScreenMenuGroup button .vpi-plus,
      .VPNavScreen .VPNavScreenMenuGroup button .vpi-chevron-down,
      .VPNavScreen .VPNavScreenMenuGroup button .vpi-chevron-right,
      .VPNavScreen .VPNavScreenMenuGroup .button-icon,
      .VPNavScreen .VPNavScreenMenuGroup button svg{
        color:#ff8800!important;
        fill:#ff8800!important;
        stroke:#ff8800!important;
        width:24px!important;
        height:24px!important;
        transition:all .3s ease!important;
      }
    }
    
    .VPSocialLink .vpi-social-github{display:none!important}
    .VPSocialLink{width:auto!important;height:auto!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;flex-shrink:0!important}
    
    /* ═══ БРОНЬ ЗАПУСКА — amber button ═══ */
    .VPSocialLink[aria-label="login-link"]::after{
      content:"СТАРТ";
      font-size:14px;
      font-family:'Noto Sans Mono',ui-monospace,monospace;
      font-weight:500;
      letter-spacing:1px;
      text-transform:uppercase;
      color:#ff8800;
      padding:8px 20px;
      border-radius:9999px;
      background:transparent;
      border:1.5px solid #ff8800;
      transition:all 0.3s ease;
      white-space:nowrap;
      margin:0;
      flex-shrink:0;
    }
    .VPSocialLink[aria-label="login-link"]:hover::after{
      background:#ff8800;
      color:#000;
      box-shadow:0 0 20px rgba(255,136,0,0.3);
      transform:translateY(-1px);
    }
    
    /* ═══ Telegram icon: 2x bigger, white passive → orange active ═══ */
    .VPSocialLinks .VPSocialLink:not([aria-label="login-link"]) svg {
      width: 40px !important;
      height: 40px !important;
      fill: #fff !important;
      color: #fff !important;
      transition: all 0.3s ease !important;
    }
    .VPSocialLinks .VPSocialLink:not([aria-label="login-link"]):hover svg {
      fill: #ff8800 !important;
      color: #ff8800 !important;
    }
    
    .custom-footer-links{display:flex;flex-direction:column;gap:3px;align-items:center}
    .footer-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center}
    .footer-row a{color:var(--vp-c-text-2);text-decoration:none;transition:color .3s ease}
    .footer-row a:hover{color:var(--vp-c-brand)}
    .dot-separator{color:var(--vp-c-text-3);font-weight:bold}
    .VPFooter .copyright{margin-top:2px!important}
    `]
  ],
  base: siteBase,
  vite: { plugins: [prefixPublicAssets()] },
  outDir: '.vitepress/dist',
  description: 'Находим то, что другие упускают.',
  transformHtml(code, _id, { pageData }) {
    if (pageData.relativePath !== 'index.md') return
    return code.replace(/<head>\s*\n/, `<head>\n    ${homeOpenGraphHead()}\n`)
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
