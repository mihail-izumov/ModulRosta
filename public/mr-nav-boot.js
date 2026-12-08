if (location.pathname === '/' && !location.search) {
  location.replace('/?tg=1' + location.hash);
}

window.plausible =
  window.plausible ||
  function () {
    (plausible.q = plausible.q || []).push(arguments);
  };
plausible.init =
  plausible.init ||
  function (i) {
    plausible.o = i || {};
  };
(function loadPlausible() {
  var s = document.createElement('script');
  s.defer = true;
  s.dataset.domain = 'gderost.ru';
  s.src = 'https://plausible.io/js/pa-AwYkJ_iN6rooX5CCwAIQH.js';
  document.head.appendChild(s);
  plausible.init();
})();

(function () {
  function createFooterContent() {
    var links = [
      { text: 'Журнал', href: '/journal/contents/overview' },
      { text: 'Контакт', href: '/about/contacts' },
      { text: 'Условия использования', href: '/terms' },
      { text: 'Телеграм-канал', href: 'https://t.me/runScale', target: '_blank' },
      { text: 'Система', href: '/system/overview' },
    ];
    var html = '<hr style="border: 0; border-top: 1px solid var(--vp-c-divider); margin: 24px 0;">';
    html += '<div class="custom-footer-links"><div class="footer-row">';
    links.slice(0, 3).forEach(function (link, i) {
      if (i > 0) html += '<span class="dot-separator">•</span>';
      html +=
        '<a href="' +
        link.href +
        '"' +
        (link.target ? ' target="' + link.target + '" rel="noopener noreferrer"' : '') +
        '>' +
        link.text +
        '</a>';
    });
    html += '</div><div class="footer-row">';
    links.slice(3).forEach(function (link, i) {
      if (i > 0) html += '<span class="dot-separator">•</span>';
      html +=
        '<a href="' +
        link.href +
        '"' +
        (link.target ? ' target="' + link.target + '" rel="noopener noreferrer"' : '') +
        '>' +
        link.text +
        '</a>';
    });
    html += '</div></div>';
    html += '<div style="margin-top: 24px; text-align: center;">';
    html +=
      '<div style="color: white; font-size: 14px; font-family: Noto Sans Mono, ui-monospace, monospace;">Расти по своим правилам.</div>';
    html +=
      '<div style="color: var(--vp-c-text-2); margin-top: 4px; font-size: 14px; text-align: center; font-family: Noto Sans Mono, ui-monospace, monospace;">© Модуль Роста</div>';
    return html;
  }
  function replaceFooter() {
    return;
  }
  function updateApplyLinkTarget() {
    var applyLinks = document.querySelectorAll('.VPSocialLink[aria-label="login-link"]');
    applyLinks.forEach(function (applyLink) {
      applyLink.href = '/book-my-launch';
      applyLink.setAttribute('target', '_self');
      applyLink.removeAttribute('rel');
      var newLink = document.createElement('a');
      newLink.href = '/book-my-launch';
      newLink.className = applyLink.className;
      newLink.setAttribute('aria-label', 'login-link');
      newLink.setAttribute('target', '_self');
      Array.from(applyLink.attributes).forEach(function (attr) {
        if (attr.name !== 'href' && attr.name !== 'target' && attr.name !== 'rel') {
          newLink.setAttribute(attr.name, attr.value);
        }
      });
      applyLink.parentNode.replaceChild(newLink, applyLink);
    });
  }
  document.addEventListener(
    'click',
    function (e) {
      var el = e.target;
      var link = el && el.closest ? el.closest('.VPSocialLink[aria-label="login-link"]') : null;
      if (link && window.plausible) window.plausible('Бронь запуска (навбар)');
    },
    true,
  );
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      replaceFooter();
      updateApplyLinkTarget();
    });
  } else {
    replaceFooter();
    updateApplyLinkTarget();
  }
  window.addEventListener('load', function () {
    replaceFooter();
    updateApplyLinkTarget();
  });
  setTimeout(function () {
    replaceFooter();
    updateApplyLinkTarget();
  }, 1000);
  setTimeout(function () {
    replaceFooter();
    updateApplyLinkTarget();
  }, 2000);
  var lastUrl = location.href;
  new MutationObserver(function () {
    var url = location.href;
    if (url !== lastUrl) {
      lastUrl = url;
      setTimeout(function () {
        replaceFooter();
        updateApplyLinkTarget();
      }, 100);
    }
  }).observe(document, { subtree: true, childList: true });
})();