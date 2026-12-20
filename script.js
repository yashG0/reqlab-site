// ReqLab landing page — minimal vanilla JS (theme toggle, screenshot switcher, install tabs, copy)

(function () {
  // Theme toggle
  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      const root = document.documentElement;
      const current = root.getAttribute('data-theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = current ? current === 'dark' : prefersDark;
      const next = isDark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('reqlab-theme', next);
    });
  }

  // Screenshot switcher
  const shotImg = document.getElementById('shot-img');
  const shotCaption = document.getElementById('shot-caption');
  const shotBtns = document.querySelectorAll('.seg-btn');

  shotBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const src = btn.getAttribute('data-img');
      const caption = btn.getAttribute('data-caption') || '';
      if (!shotImg || !src) return;

      shotBtns.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      shotImg.classList.add('fading');
      const next = new Image();
      next.onload = function () {
        shotImg.src = src;
        shotImg.alt = 'ReqLab ' + btn.textContent.trim();
        if (shotCaption) shotCaption.textContent = caption;
        shotImg.classList.remove('fading');
      };
      next.src = src;
    });
  });

  // Install tabs
  const installTabs = document.querySelectorAll('.install-tab');
  const installPanels = document.querySelectorAll('.install-panel');

  installTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const targetId = tab.getAttribute('data-panel');
      installTabs.forEach(function (t) {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      installPanels.forEach(function (panel) {
        const active = panel.id === targetId;
        panel.classList.toggle('active', active);
        panel.hidden = !active;
      });
    });
  });

  // Copy buttons
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const pre = btn.parentElement && btn.parentElement.querySelector('pre');
      if (!pre || !navigator.clipboard) return;
      navigator.clipboard.writeText(pre.textContent.trim()).then(function () {
        const prev = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(function () {
          btn.textContent = prev;
        }, 1400);
      });
    });
  });
})();
