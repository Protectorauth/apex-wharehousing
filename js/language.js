document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.lang-toggle');
  const mobileToggle = document.querySelector('.lang-toggle-mobile');
  const stored = localStorage.getItem('apex-lang') || 'en';

  applyLanguage(stored);

  function handleToggle() {
    const current = document.body.classList.contains('lang-mi') ? 'mi' : 'en';
    const next = current === 'en' ? 'mi' : 'en';
    switchLanguage(next);
  }

  if (toggle) toggle.addEventListener('click', handleToggle);
  if (mobileToggle) mobileToggle.addEventListener('click', handleToggle);
});

function applyLanguage(lang) {
  if (lang === 'mi') {
    document.body.classList.add('lang-mi');
  } else {
    document.body.classList.remove('lang-mi');
  }

  updateToggleButton(lang);
  updateTextElements(lang);
}

function switchLanguage(lang) {
  document.body.classList.add('lang-switching');

  setTimeout(() => {
    localStorage.setItem('apex-lang', lang);
    applyLanguage(lang);

    setTimeout(() => {
      document.body.classList.remove('lang-switching');
    }, 150);
  }, 75);
}

function updateToggleButton(lang) {
  const toggles = document.querySelectorAll('.lang-toggle, .lang-toggle-mobile');
  toggles.forEach(btn => {
    if (lang === 'mi') {
      btn.textContent = 'MI / EN';
      btn.classList.add('active');
    } else {
      btn.textContent = 'EN / MI';
      btn.classList.remove('active');
    }
  });
}

function updateTextElements(lang) {
  const elements = document.querySelectorAll('[data-en][data-mi]');
  elements.forEach(el => {
    const text = lang === 'mi' ? el.dataset.mi : el.dataset.en;
    if (text) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else {
        el.textContent = text;
      }
    }
  });
}
