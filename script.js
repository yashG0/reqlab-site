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

  // Lightweight image prefetch helper (respects Data Saver / 2G)
  const prefetched = new Set();
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const saveData = Boolean(conn && (conn.saveData || /2g/.test(conn.effectiveType || '')));
  function prefetchImage(src, srcset, sizes) {
    if (!src || saveData || prefetched.has(src)) return;
    prefetched.add(src);
    const img = new Image();
    if (sizes) img.sizes = sizes;
    if (srcset) img.srcset = srcset;
    img.src = src;
  }

  function swapResponsiveImage(imgEl, src, srcset, alt, captionEl, caption, triggerEl) {
    if (!imgEl || !src) return;
    const loader = new Image();
    if (imgEl.sizes) loader.sizes = imgEl.sizes;
    if (srcset) loader.srcset = srcset;
    imgEl.classList.add('fading');
    loader.onload = function () {
      if (srcset) imgEl.setAttribute('srcset', srcset);
      else imgEl.removeAttribute('srcset');
      imgEl.src = src;
      imgEl.alt = alt;
      if (captionEl) captionEl.textContent = caption;
      if (triggerEl) {
        triggerEl.setAttribute('data-full', src);
        triggerEl.setAttribute('data-caption', caption);
      }
      imgEl.classList.remove('fading');
    };
    loader.onerror = function () {
      imgEl.classList.remove('fading');
    };
    loader.src = src;
  }

  // Hero Dark/Light screenshot switcher
  const heroShot = document.getElementById('hero-shot');
  const heroCaption = document.getElementById('hero-shot-caption');
  const heroTrigger = heroShot ? heroShot.closest('.shot-trigger') : null;
  const heroBtns = document.querySelectorAll('[data-hero-src]');
  heroBtns.forEach(function (btn) {
    const src = btn.getAttribute('data-hero-src');
    const srcset = btn.getAttribute('data-hero-srcset') || '';
    const onIntent = function () { prefetchImage(src, srcset, heroShot ? heroShot.sizes : ''); };
    btn.addEventListener('pointerenter', onIntent, { once: true });
    btn.addEventListener('focus', onIntent, { once: true });
    btn.addEventListener('click', function () {
      const alt = btn.getAttribute('data-hero-alt') || '';
      const caption = btn.getAttribute('data-hero-caption') || '';
      heroBtns.forEach(function (b) { b.classList.toggle('active', b === btn); });
      swapResponsiveImage(heroShot, src, srcset, alt, heroCaption, caption, heroTrigger);
    });
  });

  // Demo video click-to-play overlay + interactive chapters
  const demoVideo = document.getElementById('demo-video');
  const demoPlayBtn = document.getElementById('demo-play-btn');
  const demoChapters = document.querySelectorAll('.demo-chapter-btn[data-seek]');
  if (demoVideo && demoPlayBtn) {
    demoVideo.controls = false;
    function activateDemo() {
      demoPlayBtn.hidden = true;
      demoVideo.controls = true;
    }
    demoPlayBtn.addEventListener('click', function () {
      activateDemo();
      const p = demoVideo.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
      demoVideo.focus();
    });
    demoVideo.addEventListener('play', activateDemo);
    demoChapters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const sec = parseFloat(btn.getAttribute('data-seek') || '0');
        activateDemo();
        demoChapters.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        function seekAndPlay() {
          try { demoVideo.currentTime = sec; } catch (e) {}
          const p = demoVideo.play();
          if (p && typeof p.catch === 'function') p.catch(function () {});
        }
        if (demoVideo.readyState >= 1) {
          seekAndPlay();
        } else {
          demoVideo.addEventListener('loadedmetadata', seekAndPlay, { once: true });
          demoVideo.load();
        }
      });
    });
  }

  // Tabbed screenshot switchers (Collections/History, JSON Tree/Auth/Assertions)
  document.querySelectorAll('.media-toggle').forEach(function (group) {
    const btns = group.querySelectorAll('[data-target]');
    btns.forEach(function (btn) {
      const targetId = btn.getAttribute('data-target');
      const src = btn.getAttribute('data-src');
      const srcset = btn.getAttribute('data-srcset') || '';
      const targetImg = targetId ? document.getElementById(targetId) : null;
      const onIntent = function () { prefetchImage(src, srcset, targetImg ? targetImg.sizes : ''); };
      btn.addEventListener('pointerenter', onIntent, { once: true });
      btn.addEventListener('focus', onIntent, { once: true });
      btn.addEventListener('click', function () {
        const alt = btn.getAttribute('data-alt') || '';
        const caption = btn.getAttribute('data-caption') || '';
        const targetCap = targetId ? document.getElementById(targetId + '-caption') : null;
        const targetTrigger = targetImg ? targetImg.closest('.shot-trigger') : null;
        if (!targetImg || !src) return;

        btns.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        swapResponsiveImage(targetImg, src, srcset, alt, targetCap, caption, targetTrigger);
      });
    });
  });

  // Accessible screenshot lightbox (<dialog>) with keyboard navigation
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCount = document.getElementById('lightbox-count');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxClose = document.getElementById('lightbox-close');
  const shotTriggers = Array.from(document.querySelectorAll('.shot-trigger'));
  let currentShot = -1;
  let lastTrigger = null;

  function showShot(index) {
    if (!shotTriggers.length || !lightboxImg) return;
    currentShot = (index + shotTriggers.length) % shotTriggers.length;
    const trigger = shotTriggers[currentShot];
    const thumb = trigger.querySelector('img');
    const src = trigger.getAttribute('data-full') || (thumb ? thumb.src : '');
    const caption = trigger.getAttribute('data-caption') || '';
    lightboxImg.src = src;
    lightboxImg.alt = thumb ? thumb.alt : caption;
    if (lightboxCaption) lightboxCaption.textContent = caption;
    if (lightboxCount) lightboxCount.textContent = (currentShot + 1) + ' / ' + shotTriggers.length;
  }

  if (lightbox && lightboxImg && lightboxClose && typeof lightbox.showModal === 'function') {
    shotTriggers.forEach(function (trigger, idx) {
      trigger.addEventListener('click', function () {
        lastTrigger = trigger;
        showShot(idx);
        lightbox.showModal();
        lightboxClose.focus();
      });
    });
    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', function () { showShot(currentShot - 1); });
    }
    if (lightboxNext) {
      lightboxNext.addEventListener('click', function () { showShot(currentShot + 1); });
    }
    lightbox.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        showShot(currentShot - 1);
      } else if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        showShot(currentShot + 1);
      }
    });
    lightboxClose.addEventListener('click', function () { lightbox.close(); });
    lightbox.addEventListener('click', function (ev) {
      if (ev.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('close', function () {
      lightboxImg.removeAttribute('src');
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
      lastTrigger = null;
    });
  }

  // Copy buttons for code blocks (with fallback if Clipboard API is unavailable)
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const pre = btn.parentElement && btn.parentElement.querySelector('pre');
      if (!pre) return;
      const text = pre.textContent.trim();
      const prev = btn.textContent;
      function done() {
        btn.textContent = 'Copied';
        announce('Commands copied to clipboard');
        setTimeout(function () {
          btn.textContent = prev;
        }, 1400);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {});
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          done();
        } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });
})();
