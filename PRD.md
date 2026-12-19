# PRD: Portofolio Developer Statis (Auto-Generate dari Folder)

## 1. Ringkasan Eksekutif
- **Masalah**: Developer butuh portofolio online yang mudah di-update, gratis hosting, dan tidak ribet maintain-nya. Update manual HTML/JS setiap nambah project itu melelahkan.
- **Solusi**: Website statis single-page yang **auto-generate** dari struktur folder project. Cukup tambah folder project + file metadata → jalankan script generate → push ke GitHub → live otomatis via GitHub Pages.
- **Metrik Sukses**:
  - Waktu nambah project baru: < 2 menit (buat folder + isi metadata + `npm run build`)
  - Zero runtime dependency (HTML/CSS/JS murni)
  - Lighthouse score > 90 (Performance, Accessibility, Best Practices, SEO)
  - Deploy otomatis via GitHub Actions pada push ke `main`

---

## 2. User & Konteks
- **Persona Utama**: Developer (kamu) yang punya banyak project coding di workspace, mau showcase ke recruiter/client tanpa repot maintain CMS atau framework berat.
- **User Journey**:
  1. Kerjakan project baru di folder workspace
  2. Buat folder `projects/nama-project/` + isi `project.json` + screenshot
  3. Jalankan `npm run build` → generate `index.html` di root
  4. `git add . && git commit -m "feat: tambah project X" && git push`
  5. GitHub Actions build & deploy ke GitHub Pages → live dalam 1-2 menit

---

## 3. Scope

### In Scope (MVP)
- [ ] **Struktur data project**: Folder per project dengan `project.json` (metadata) + `cover.png` (opsional)
- [ ] **Generator script** (Node.js): Baca folder `projects/` → generate single `index.html`
- [ ] **Single-page layout**: Hero → About → Projects Grid → Contact/Footer
- [ ] **Filter & Search**: Filter by tech stack tag, search by nama/deskripsi (client-side JS)
- [ ] **Dark/Light mode**: Toggle + simpan preferensi di localStorage + respect `prefers-color-scheme`
- [ ] **Responsive**: Mobile-first, breakpoints 480/768/1024/1440px
- [ ] **GitHub Actions workflow**: Build + deploy ke `gh-pages` branch
- [ ] **SEO basics**: Meta tags, Open Graph, JSON-LD structured data, sitemap.xml
- [ ] **Accessibility**: Semantic HTML, ARIA labels, focus visible, WCAG AA contrast

### Out of Scope (Fase Berikutnya)
- Halaman detail project terpisah (modal cukup untuk MVP)
- Blog/artikel section
- Admin panel / CMS
- Analytics (bisa tambah Plausible/Umami nanti)
- Multi-language (i18n)
- RSS feed

---

## 4. Kebutuhan Fungsional

| ID | User Story | Kriteria Penerimaan | Prioritas |
|----|------------|---------------------|-----------|
| FR-01 | Sebagai developer, saya mau nambah project baru cuma buat folder + file metadata | Given folder `projects/baru/` dengan `project.json` valid, When `npm run build`, Then `index.html` berisi project baru di grid | P0 |
| FR-02 | Sebagai visitor, saya mau filter project by tech stack | Given halaman terbuka, When klik tag "React", Then hanya project dengan tag "React" yang tampil | P0 |
| FR-03 | Sebagai visitor, saya mau search project by nama/deskripsi | Given input search, When ketik "e-commerce", Then project dengan kata itu di nama/deskripsi tampil | P1 |
| FR-04 | Sebagai visitor, saya mau toggle dark/light mode | Given toggle diklik, When mode berubah, Then preferensi tersimpan & persist reload | P0 |
| FR-05 | Sebagai visitor, saya mau lihat cover project di grid | Given project punya `cover.png`, When grid dirender, Then cover tampil sebagai thumbnail | P1 |
| FR-06 | Sebagai visitor, saya mau buka link repo & live demo | Given project punya `repo_url`/`demo_url`, When klik button/link, Then buka tab baru ke URL tersebut | P0 |
| FR-07 | Sebagai developer, saya mau deploy otomatis ke GitHub Pages | Given push ke `main`, When GitHub Actions selesai, Then site live di `username.github.io/repo-name` | P0 |
| FR-08 | Sebagai visitor, saya mau copy email/contact link | Given section contact, When klik email/LinkedIn/GitHub, Then copy ke clipboard / buka link | P1 |

---

## 5. Kebutuhan Non-Fungsional

| Kategori | Target |
|----------|--------|
| **Performa** | First Contentful Paint < 1.5s, LCP < 2.5s, TBT < 200ms, CLS < 0.1 |
| **Bundle size** | Total HTML+CSS+JS < 100KB gzipped (tanpa gambar cover) |
| **Keamanan** | Tidak ada user input server-side, CSP header via GitHub Pages config, no inline scripts |
| **Aksesibilitas** | WCAG 2.1 AA, semantic HTML5, keyboard navigable, color contrast ≥ 4.5:1 |
| **Browser support** | Chrome/Edge/Firefox/Safari last 2 versions, no IE |
| **Skalabilitas** | Support 50+ project tanpa degradasi performa client-side |

---

## 6. Desain & UX (High-Level)

### Flow Utama
```
[Hero: Nama + Tagline + CTA] 
  ↓ scroll
[About: Foto + Bio singkat + Tech stack badges]
  ↓ scroll
[Projects: Filter tags + Search + Grid cards (cover, title, tags, links)]
  ↓ scroll
[Contact: Email, GitHub, LinkedIn, Resume PDF]
```

### Layar Kunci
1. **Hero** — Nama, role singkat (mis: "Full-Stack Developer"), 1-2 CTA (Lihat Project / Hubungi Saya)
2. **About** — Foto profil (opsional), bio 2-3 baris, tech stack badges (kategorisasi: Frontend, Backend, Tools, dll)
3. **Projects Grid** — Responsive grid (1 col mobile, 2 tablet, 3 desktop), card: cover image, title, tag pills, 2 button (Repo / Demo)
4. **Filter Bar** — Sticky di atas grid: search input + tag filter pills (horizontal scroll di mobile)
5. **Contact/Footer** — Email (mailto), GitHub, LinkedIn, download CV, copyright

### Edge Case UX
- **Empty state**: "Belum ada project" + ilustrasi SVG
- **No cover**: Placeholder SVG generik (berwarna acak per project)
- **Loading**: Skeleton loader saat filter/search (meski client-side, untuk UX smooth)
- **Error image**: Fallback ke placeholder kalau cover gagal load
- **Reduced motion**: Respect `prefers-reduced-motion` untuk animasi

---

## 7. Arsitektur Teknis (Ringkas)

### Stack
| Layer | Teknologi | Alasan |
|-------|-----------|--------|
| **Generator** | Node.js (ESM) + `glob` + `fs/promises` | Native, no heavy deps, familiar |
| **Template** | Template literal JS (no engine) | Zero dependency, full control |
| **Styling** | CSS Custom Properties + CSS Grid/Flexbox | Native, performant, themable |
| **JS Runtime** | Vanilla ES Modules (`<script type="module">`) | No bundler needed untuk MVP |
| **Deploy** | GitHub Actions → `gh-pages` branch | Gratis, native GitHub integration |
| **Hosting** | GitHub Pages (custom domain ready) | Gratis, SSL otomatis, CDN global |

### Struktur Folder
```
portogw/
├── projects/                    # SOURCE OF TRUTH - auto-scanned
│   ├── project-satu/
│   │   ├── project.json         # metadata wajib
│   │   └── cover.png            # opsional (400x300 recommended)
│   └── project-dua/
│       ├── project.json
│       └── cover.png
├── src/
│   ├── generate.js              # generator script
│   ├── template.js              # HTML template (string literal)
│   ├── styles.css               # all styles
│   └── app.js                   # client-side filter/search/darkmode
├── public/                      # static assets (favicon, fonts, dll)
├── .github/workflows/
│   └── deploy.yml               # GitHub Actions
├── index.html                   # GENERATED OUTPUT (root, untuk GitHub Pages)
├── package.json
└── README.md
```

### project.json Schema
```json
{
  "slug": "project-satu",           // folder name, unique, URL-friendly
  "title": "Nama Project",
  "tagline": "Deskripsi singkat 1 baris",
  "description": "Deskripsi lengkap (markdown supported)",
  "tags": ["React", "Node.js", "PostgreSQL", "Tailwind"],
  "cover": "cover.png",             // relatif ke folder project
  "repo_url": "https://github.com/user/repo",
  "demo_url": "https://demo.example.com",
  "start_date": "2024-01",          // YYYY-MM
  "end_date": "2024-03",            // YYYY-MM atau "present"
  "featured": false,                // tampil di hero/featured section
  "status": "completed"             // completed | in-progress | archived
}
```

### Data Flow (ASCII)
```
projects/*/project.json
        │
        ▼
┌───────────────────┐
│  generate.js      │  (build time)
│  - glob folders   │
│  - parse JSON     │
│  - sort by date   │
│  - render template│
└─────────┬─────────┘
          │
          ▼
    index.html  ◄────┐
          │          │
          ▼          │
   GitHub Pages      │ (deploy time)
   (static hosting)  │
          │          │
          ▼          │
   Browser ──────────┘ (runtime)
   - loads index.html
   - app.js hydrates filter/search/darkmode
```

### Integrasi Eksternal
- **GitHub API**: Hanya untuk GitHub Actions auth (GH_TOKEN)
- **Fonts**: Self-hosted (Inter, JetBrains Mono) atau Google Fonts dengan `preconnect`
- **Icons**: Inline SVG (heroicons/lucide subset) — zero request

---

## 8. Rencana Rilis

| Sprint | Fokus | Deliverable | Definition of Done |
|--------|-------|-------------|---------------------|
| 1 | Fondasi & Generator | `generate.js` + `template.js` + `styles.css` + `app.js` | `npm run build` produce valid `index.html` dengan 2 project dummy |
| 2 | UI/UX Polish | Dark mode, filter, search, responsive, accessibility | Lighthouse > 90, keyboard nav works, mobile OK |
| 3 | Deploy Pipeline | GitHub Actions workflow + GitHub Pages config | Push ke `main` → live di `username.github.io/portogw` |
| 4 | Content & Launch | Isi project asli, foto profil, bio, CV | Site live dengan project nyata, custom domain (opsional) |

---

## 9. Risiko & Mitigasi

| Risiko | Probabilitas | Dampak | Mitigasi |
|--------|--------------|--------|----------|
| Generator script error saat parse JSON | Sedang | Build gagal | Validasi schema wajib (Zod/JSON Schema), error message jelas |
| Cover image besar bikin load lambat | Tinggi | Performa buruk | Resize otomatis di build (sharp) atau batasin max 200KB, WebP |
| GitHub Pages base path issue (subpath) | Tinggi | Asset 404 | Config `basePath` di generator, gunakan relative URL |
| Tag filter case-sensitive | Rendah | UX buruk | Normalisasi tag ke lowercase saat build & runtime |
| Project > 50 bikin grid lambat | Rendah | Performa | Virtual scroll / pagination (fase 2) |
| Custom domain SSL delay | Rendah | Site tidak aman | GitHub Pages handle otomatis, cuma tunggu DNS propagate |

---

## 10. Pertanyaan Terbuka

- [ ] **Custom domain?** Mau pakai `username.github.io/portogw` atau domain sendiri (mis: `namakamu.dev`)?
- [ ] **Foto profil?** Sudah punya file atau butuh placeholder dulu?
- [ ] **CV/Resume PDF?** Mau include link download CV di contact section?
- [ ] **Tech stack categories** untuk About section: mau kategori apa aja? (contoh: Frontend, Backend, Database, DevOps, Mobile, Testing, dll)
- [ ] **Color theme preference?** Ada warna favorit/brand color? Atau pakai palette netral modern (slate/emerald/amber)?
- [ ] **Font preference?** Inter + JetBrains Mono (default modern), atau ada font lain?
- [ ] **Animation level?** Minimal (hanya hover/transition) atau mau micro-interaction lebih kaya (framer-motion style tapi vanilla)?

---

## Lampiran: Referensi Desain (untuk `design-tokens.md` nanti)

**Inspirasi visual** (dari riset):
- **Brittany Chiang** — Clean, single-page, tag filter, dark mode toggle lampu
- **Cassie Codes** — Interaksi mikro (lampu toggle), animasi halus
- **Lynn Fisher** — Redesign tiap tahun, personality kuat
- **Bruno Simon** — 3D/interaktif (terlalu complex untuk MVP, tapi vibe-nya bagus)
- **Folioport / microfolio** — Data-driven, folder-based, static generation

**Design tokens baseline** (akan di-refine di `design-tokens.md`):
```css
:root {
  /* Color - Light */
  --bg: #fafafa;
  --bg-elevated: #ffffff;
  --fg: #0f0f0f;
  --fg-muted: #525252;
  --primary: #007838;      /* emerald-700 */
  --primary-hover: #00602e;
  --accent: #f59e0b;       /* amber-500 */
  --border: #e5e5e5;
  --card-shadow: 0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06);
  
  /* Color - Dark (override via [data-theme="dark"]) */
  --bg: #0a0a0a;
  --bg-elevated: #171717;
  --fg: #fafafa;
  --fg-muted: #a3a3a3;
  --primary: #0ea16b;      /* emerald-500 */
  --primary-hover: #14b878;
  --accent: #fbbf24;       /* amber-400 */
  --border: #272727;
  --card-shadow: 0 1px 3px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.2);
  
  /* Spacing */
  --space-xs: 0.25rem;   /* 4px */
  --space-sm: 0.5rem;    /* 8px */
  --space-md: 1rem;      /* 16px */
  --space-lg: 1.5rem;    /* 24px */
  --space-xl: 2rem;      /* 32px */
  --space-2xl: 3rem;     /* 48px */
  --space-3xl: 4rem;     /* 64px */
  
  /* Typography */
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', monospace;
  --text-xs: 0.75rem;    /* 12px */
  --text-sm: 0.875rem;   /* 14px */
  --text-base: 1rem;     /* 16px */
  --text-lg: 1.125rem;   /* 18px */
  --text-xl: 1.25rem;    /* 20px */
  --text-2xl: 1.5rem;    /* 24px */
  --text-3xl: 2rem;      /* 32px */
  --text-4xl: 2.5rem;    /* 40px */
  
  /* Radius */
  --radius-sm: 0.25rem;  /* 4px */
  --radius-md: 0.5rem;   /* 8px */
  --radius-lg: 0.75rem;  /* 12px */
  --radius-xl: 1rem;     /* 16px */
  --radius-full: 9999px;
  
  /* Transition */
  --transition-fast: 150ms ease;
  --transition-base: 250ms ease;
  --transition-slow: 350ms ease;
  
  /* Breakpoints */
  --bp-sm: 480px;
  --bp-md: 768px;
  --bp-lg: 1024px;
  --bp-xl: 1440px;
}
```

---

**Next Step**: Setelah review PRD ini, kita lanjut ke **skill `grilling`** untuk stress-test spek, lalu **`ui-scout`** / **`extract-design-system`** untuk finalisasi `design-tokens.md`, baru mulai implementasi.