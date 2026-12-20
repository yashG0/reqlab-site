<div align="center">

  <img src="assets/reqlab.svg" alt="ReqLab Logo" width="88" height="88" />

  <h1>ReqLab Website</h1>

  <p>Official landing page for <a href="https://github.com/yashG0/reqlab"><strong>ReqLab</strong></a> — a fast, local-first, native GNOME REST API testing workbench.</p>

  <p>
    <a href="https://github.com/yashG0/reqlab/releases/tag/v2.2.0"><img src="https://img.shields.io/badge/ReqLab-v2.2.0-3584e4?style=flat-square" alt="ReqLab v2.2.0" /></a>
    <img src="https://img.shields.io/badge/stack-HTML%20%2B%20CSS%20%2B%20JS-26a269?style=flat-square" alt="HTML CSS JS" />
    <img src="https://img.shields.io/badge/build%20step-none-6c757d?style=flat-square" alt="Zero build step" />
    <img src="https://img.shields.io/badge/size-~360%20KB-4a86cf?style=flat-square" alt="~360 KB total" />
  </p>

  <p>
    <a href="#highlights">Highlights</a> ·
    <a href="#local-preview">Local Preview</a> ·
    <a href="#deployment">Deployment</a> ·
    <a href="#project-structure">Structure</a> ·
    <a href="https://github.com/yashG0/reqlab">App Repo</a>
  </p>

</div>

---

<div align="center">
  <img src="assets/dark-workbench.png" alt="ReqLab Request Workbench in Dark Mode" width="90%" />
  <br />
  <sub><em>Featured app preview — Adwaita Dark workbench with syntax highlighting, tabs, and compact response chrome</em></sub>
</div>

---

## Highlights

- **Zero dependencies & zero build step** — pure HTML, CSS, and vanilla JS (~360 KB including all screenshots and logo).
- **Adwaita-inspired theming** — respects `prefers-color-scheme` automatically with a persistent Light/Dark toggle.
- **Interactive app preview** — segmented switcher across **Dark Mode**, **Light Mode**, **Collections**, **History**, and **Environments**.
- **Measured benchmarks** — displays real ReqLab metrics (`~80 MB` baseline RAM, `991 KB` Flatpak, `1.1 ms` history query, `1.7 ms` JSON Tree mount).
- **Tabbed install guide** — one-click copy buttons for **Flatpak**, **AppImage**, and **Meson** build commands.
- **Responsive & accessible** — mobile-friendly layout, semantic markup, keyboard-friendly tabs, and Open Graph metadata.

---

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

---

## Deployment

### GitHub Pages
1. Push this repository to GitHub (`main` branch).
2. Open **Settings → Pages → Build and deployment**.
3. Choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.

### Netlify / Cloudflare Pages
Drag-and-drop this folder (or connect the repo with **no build command** and publish directory `.`).

---

## Project Structure

```text
reqlab-site/
├── assets/
│   ├── reqlab.svg            # App logo & favicon
│   ├── dark-workbench.png    # Dark mode request workbench
│   ├── light-workbench.png   # Light mode request workbench
│   ├── collections.png       # Collections & folders view
│   ├── history.png           # Day-grouped history view
│   └── environments.png      # Structured environments editor
├── index.html                # Single-page markup & Open Graph tags
├── style.css                 # Adwaita-inspired light/dark styles
├── script.js                 # Theme toggle, screenshot switcher, tabs & copy
└── README.md
```

---

## Links

- **ReqLab App:** https://github.com/yashG0/reqlab
- **Releases (Flatpak & AppImage):** https://github.com/yashG0/reqlab/releases
- **Performance Benchmarks:** https://github.com/yashG0/reqlab/blob/main/docs/performance.md
- **Report an Issue:** https://github.com/yashG0/reqlab/issues

<div align="center">
  <sub>Built by <a href="https://github.com/yashG0">Yash Gaurkar</a> · © 2026</sub>
</div>
