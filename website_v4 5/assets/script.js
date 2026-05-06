/* ============================================================
   GRUPO DINAMO COMMISSIONING — Sitio web JS
   ============================================================ */

(() => {
  // Mobile menu toggle
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('open');
    });
  }

  // Lang switch ES/EN
  const langButtons = document.querySelectorAll('.lang-switch button');
  const i18nElements = document.querySelectorAll('[data-es], [data-en]');

  function setLang(lang) {
    document.documentElement.setAttribute('lang', lang);
    langButtons.forEach(b => {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    i18nElements.forEach(el => {
      const txt = el.dataset[lang];
      if (txt !== undefined) {
        // Permitir HTML inline (em, strong, br) en las traducciones
        el.innerHTML = txt;
      }
    });
    try { localStorage.setItem('dinamo_lang', lang); } catch (e) {}
  }

  langButtons.forEach(b => {
    b.addEventListener('click', () => setLang(b.dataset.lang));
  });

  // Init lang: from localStorage or default ES
  let initLang = 'es';
  try {
    initLang = localStorage.getItem('dinamo_lang') || 'es';
  } catch (e) {}
  setLang(initLang);

  // Scroll reveal observer
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });
    reveals.forEach(r => obs.observe(r));
  } else {
    reveals.forEach(r => r.classList.add('visible'));
  }
})();
