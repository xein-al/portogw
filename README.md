# Xein Portfolio

> Static portfolio generator — auto-generate from project folders. Zero framework, vanilla JS, deploy to GitHub Pages.

[![Deploy](https://github.com/xein-al/portogw/actions/workflows/deploy.yml/badge.svg)](https://github.com/xein-al/portogw/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node: >=18](https://img.shields.io/badge/Node-%3E%3D18-green.svg)](package.json)

## ✨ Features

- 📁 **Auto-generate** from `projects/*/project.json` folders
- 🎨 **Single-page** layout: Hero → About → Projects → Contact
- 🌓 **Dark/Light mode** with system preference detection
- 🔍 **Search & filter** by tech stack tags (client-side, instant)
- 📱 **Fully responsive** — mobile-first, 1/2/3/4 column grid
- ♿ **Accessible** — semantic HTML, ARIA, keyboard nav, WCAG AA
- ⚡ **Performant** — no framework, ~50KB HTML+CSS+JS gzipped
- 🚀 **Auto-deploy** — GitHub Actions → GitHub Pages on push
- 🖼️ **Image optimization** — Sharp: resize, WebP, thumbnails at build
- 🔧 **Extensible** — add projects by creating folders, no code changes

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm

### Install
```bash
git clone https://github.com/xein-al/portogw.git
cd portogw
npm install
```

### Add a Project
Create a folder in `projects/` with:
```
projects/my-project/
├── project.json    # required metadata
└── cover.svg       # optional cover image (PNG/JPG/SVG)
```

**project.json** (required fields: `slug`, `title`, `tagline`, `tags[]`, `repo_url`):
```json
{
  "slug": "my-project",
  "title": "My Awesome Project",
  "tagline": "Short description for cards",
  "description": "Longer description (markdown supported)",
  "tags": ["React", "TypeScript", "Tailwind"],
  "cover": "cover.svg",
  "repo_url": "https://github.com/username/repo",
  "demo_url": "https://demo.example.com",
  "start_date": "2024-01",
  "end_date": "2024-06",
  "featured": false,
  "status": "completed"
}
```

### Build
```bash
npm run build
```
Generates `index.html` in root + optimized assets in `public/assets/`.

### Preview Locally
```bash
npm run preview
```
Opens `http://localhost:3000` with `serve`.

### Deploy to GitHub Pages
1. Push to `main` branch
2. GitHub Actions builds & deploys via `actions/deploy-pages`
3. Enable GitHub Pages once in repo Settings → Pages → Source: **GitHub Actions**
4. Live at `https://xein-al.github.io/portogw/`

## 📁 Project Structure

```
portogw/
├── projects/                    # SOURCE: auto-scanned
│   ├── project-name/
│   │   ├── project.json         # metadata (required)
│   │   └── cover.svg            # optional cover image
│   └── another-project/
│       ├── project.json
│       └── cover.png
├── src/
│   ├── generate.js              # build script
│   ├── template.js              # HTML template
│   ├── styles.css               # all styles (design tokens)
│   └── app.js                   # client-side JS
├── public/
│   ├── icon.svg                 # source for favicons/PWA
│   └── assets/                  # generated (gitignored)
├── .github/workflows/
│   └── deploy.yml               # GitHub Actions
├── index.html                   # GENERATED OUTPUT
├── package.json
├── design-tokens.md             # design system reference
├── PRD.md                       # product requirements
└── README.md
```

## 🎨 Design Tokens

All styling uses CSS custom properties defined in `src/styles.css` (synced from `design-tokens.md`):

- **Colors**: Light/dark mode, semantic (primary, success, warning, error)
- **Spacing**: 4px base scale (`--space-1` to `--space-24`)
- **Typography**: Inter + JetBrains Mono, fluid clamp sizes
- **Radius**: `--radius-sm` to `--radius-2xl`, semantic aliases
- **Shadows**: Elevation scale + colored shadows
- **Transitions**: Duration/easing tokens, respects `prefers-reduced-motion`
- **Breakpoints**: Mobile-first (`--bp-sm` to `--bp-2xl`)

**Rule**: Never hardcode values. Use `var(--token)`.

## ⚙️ Configuration

Edit constants in `src/generate.js`:
```js
const BASE_PATH = '/portogw';           // GitHub Pages subpath
const SITE_TITLE = 'Xein | Portfolio';
const SITE_DESCRIPTION = '...';
const AUTHOR_NAME = 'Xein';
const AUTHOR_EMAIL = 'email@example.com';
const GITHUB_USER = 'xein-al';
const LINKEDIN_URL = 'https://linkedin.com/in/...';
```

## 🏷️ Tag Categories (About Section)

Tags auto-categorize for About section badges:
- **Frontend**: React, Vue, Svelte, Next.js, TypeScript, Tailwind, etc.
- **Backend**: Node.js, Express, NestJS, Python, Django, Go, Rust, etc.
- **Database**: PostgreSQL, MongoDB, Redis, Prisma, Supabase, etc.
- **DevOps**: Docker, Kubernetes, AWS, Vercel, GitHub Actions, etc.
- **Mobile**: React Native, Flutter, Expo, Swift, Kotlin, etc.
- **Testing**: Vitest, Jest, Playwright, Cypress, Testing Library, etc.
- **Other**: Unrecognized tags

Add to `CATEGORY_MAP` in `generate.js` to extend.

## 📦 Scripts

| Command | Description |
|---------|-------------|
| `npm run build` | Generate `index.html` + optimize images |
| `npm run dev` | Build with `--watch` (not implemented) |
| `npm run preview` | Serve locally at `localhost:3000` |
| `npm run icons` | Regenerate favicons/PWA icons from `icon.svg` |
| `npm run clean` | Remove generated files |

## 🔧 Tech Stack

- **Generator**: Node.js 18+ (ESM), `glob`, `sharp`
- **Template**: JavaScript template literals (no engine)
- **Styling**: CSS Custom Properties, Grid/Flexbox
- **Runtime**: Vanilla ES Modules (`<script type="module">`)
- **Deploy**: GitHub Actions → `actions/deploy-pages`
- **Hosting**: GitHub Pages (free, SSL, CDN)

## 📄 License

MIT — feel free to use for your own portfolio.

---

**Built with** ❤️ **by** [Xein](https://github.com/xein-al)