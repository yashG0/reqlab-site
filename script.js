// ReqLab website — minimal vanilla JS (theme toggle, mobile nav, screenshot switchers, copy)

(function () {
  const statusEl = document.getElementById('a11y-status');
  function announce(msg) {
    if (!statusEl) return;
    statusEl.textContent = '';
    setTimeout(function () {
      statusEl.textContent = msg;
    }, 30);
  }

  // Theme toggle (persists choice; respects prefers-color-scheme by default)
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const root = document.documentElement;
      const current = root.getAttribute('data-theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = current ? current === 'dark' : prefersDark;
      const next = isDark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('reqlab-theme', next);
      announce('Switched to ' + next + ' theme');
    });
  }

  // Mobile navigation drawer
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav) {
    function closeMenu() {
      mobileNav.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    }
    menuToggle.addEventListener('click', function () {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !mobileNav.hidden) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // Hero Dark/Light screenshot switcher
  const heroShot = document.getElementById('hero-shot');
  const heroCaption = document.getElementById('hero-shot-caption');
  const heroBtns = document.querySelectorAll('[data-hero-src]');
  heroBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const src = btn.getAttribute('data-hero-src');
      const alt = btn.getAttribute('data-hero-alt') || '';
      const caption = btn.getAttribute('data-hero-caption') || '';
      if (!heroShot || !src) return;

      heroBtns.forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      heroShot.classList.add('fading');
      const img = new Image();
      img.onload = function () {
        heroShot.src = src;
        heroShot.alt = alt;
        if (heroCaption) heroCaption.textContent = caption;
        heroShot.classList.remove('fading');
      };
      img.src = src;
    });
  });

  // Collections / History showcase switcher
  const orgBtns = document.querySelectorAll('[data-target]');
  orgBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-target');
      const src = btn.getAttribute('data-src');
      const alt = btn.getAttribute('data-alt') || '';
      const caption = btn.getAttribute('data-caption') || '';
      const targetImg = targetId ? document.getElementById(targetId) : null;
      const targetCap = targetId ? document.getElementById(targetId + '-caption') : null;
      if (!targetImg || !src) return;

      orgBtns.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      targetImg.classList.add('fading');
      const img = new Image();
      img.onload = function () {
        targetImg.src = src;
        targetImg.alt = alt;
        if (targetCap) targetCap.textContent = caption;
        targetImg.classList.remove('fading');
      };
      img.src = src;
    });
  });

  // Copy buttons for code blocks
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const pre = btn.parentElement && btn.parentElement.querySelector('pre');
      if (!pre || !navigator.clipboard) return;
      navigator.clipboard.writeText(pre.textContent.trim()).then(function () {
        const prev = btn.textContent;
        btn.textContent = 'Copied';
        announce('Commands copied to clipboard');
        setTimeout(function () {
          btn.textContent = prev;
        }, 1400);
      });
    });
  });
})();
