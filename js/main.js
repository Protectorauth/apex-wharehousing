document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
  initStatsCounter();
  initDataTicker();
  initLogoStrip();
  initOpsLog();
  initCapacityBars();
  initProcessRoutes();
});

function initNavbar() {
  const hamburger = document.querySelector('.hamburger');
  const mobilePanel = document.querySelector('.mobile-panel');
  const mobileOverlay = document.querySelector('.mobile-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-panel .nav-link');

  if (!hamburger) return;

  function toggleMenu(open) {
    hamburger.classList.toggle('open', open);
    mobilePanel.classList.toggle('open', open);
    mobileOverlay.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = mobilePanel.classList.contains('open');
    toggleMenu(!isOpen);
  });

  mobileOverlay.addEventListener('click', () => toggleMenu(false));

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === currentPage || (!currentPage || currentPage === '') && href === 'index.html') {
      link.classList.add('active');
    }
  });
}

function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .stagger-children');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));
}

function initStatsCounter() {
  const statNumbers = document.querySelectorAll('[data-count]');
  if (!statNumbers.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  const decimals = parseInt(el.dataset.decimals) || 0;
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;

    if (decimals > 0) {
      el.textContent = prefix + current.toFixed(decimals) + suffix;
    } else {
      el.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
    }

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      if (decimals > 0) {
        el.textContent = prefix + target.toFixed(decimals) + suffix;
      } else {
        el.textContent = prefix + Math.floor(target).toLocaleString() + suffix;
      }
    }
  }

  requestAnimationFrame(update);
}

function initDataTicker() {
  const tickers = document.querySelectorAll('.ticker-track');
  tickers.forEach(track => {
    const items = track.innerHTML;
    track.innerHTML = items + items;
  });
}

function initLogoStrip() {
  const strips = document.querySelectorAll('.logo-strip-track');
  strips.forEach(track => {
    const items = track.innerHTML;
    track.innerHTML = items + items;
  });
}

function initOpsLog() {
  const logLines = document.querySelectorAll('.ops-log-line');
  if (!logLines.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        logLines.forEach((line, i) => {
          setTimeout(() => line.classList.add('visible'), i * 150);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const logContainer = document.querySelector('.ops-log');
  if (logContainer) observer.observe(logContainer);
}

function initCapacityBars() {
  const bars = document.querySelectorAll('.capacity-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => observer.observe(bar));
}

function initProcessRoutes() {
  const routes = document.querySelectorAll('.route-line:not(.hero-route-line)');
  if (!routes.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('drawn');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  routes.forEach(route => observer.observe(route));
}

function initContactForm() {
  const form = document.getElementById('quote-form');
  const success = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (success) {
      success.classList.add('show');
      form.reset();
      setTimeout(() => success.classList.remove('show'), 8000);
    }
  });
}

document.addEventListener('DOMContentLoaded', initContactForm);
