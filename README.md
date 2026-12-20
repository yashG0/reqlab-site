# ReqLab Website

Static landing page for [**ReqLab**](https://github.com/yashG0/reqlab) — a fast, local-first, native GNOME REST API testing workbench built with Python 3, GTK4, Libadwaita, `httpx`, and SQLite.

## Stack

- Plain **HTML + CSS + vanilla JS** (no frameworks, no build step, ~360 KB total)
- Adwaita-inspired **Light & Dark** theme matching `prefers-color-scheme` with manual toggle
- Interactive screenshot switcher, measured benchmark cards, and tabbed install commands with copy buttons

## Structure

```text
reqlab-site/
├── assets/          # Logo (SVG) and dark/light app screenshots
├── index.html       # Landing page markup & Open Graph metadata
├── style.css        # Adwaita-inspired responsive styles
└── script.js        # Theme toggle, screenshot switcher, install tabs, copy
```

## Local Preview

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Deployment (GitHub Pages)

1. Push to `main`.
2. Go to **Settings → Pages → Deploy from a branch** → select `main` and `/ (root)`.

## Links

- **App Repository:** https://github.com/yashG0/reqlab
- **Releases:** https://github.com/yashG0/reqlab/releases
- **License:** GPL-3.0-or-later (app)
