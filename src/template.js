export function renderTemplate({
  basePath,
  siteTitle,
  siteDescription,
  authorName,
  authorEmail,
  githubUser,
  linkedinUrl,
  featuredHtml,
  projectsHtml,
  filterTagsHtml,
  categoryBadgesHtml,
  projectCount,
  jsonLd,
  buildTime,
}) {
  const canonicalUrl = `https://${githubUser}.github.io${basePath}/`;
  
  return `<!DOCTYPE html>
<html lang="id" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${siteDescription}">
  <meta name="author" content="${authorName}">
  <meta name="theme-color" content="#007838" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0ea16b" media="(prefers-color-scheme: dark)">
  <meta name="color-scheme" content="light dark">
  
  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:title" content="${siteTitle}">
  <meta property="og:description" content="${siteDescription}">
  <meta property="og:image" content="${basePath}/public/assets/og-placeholder.svg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${siteTitle}">
  <meta name="twitter:description" content="${siteDescription}">
  <meta name="twitter:image" content="${basePath}/public/assets/og-placeholder.svg">
  
  <!-- JSON-LD Structured Data -->
  <script type="application/ld+json">${jsonLd}</script>
  
  <!-- Preconnect for fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="${basePath}/public/assets/" crossorigin>
  
  <!-- Fonts: Inter Variable + JetBrains Mono Variable -->
  <link rel="preload" as="font" type="font/woff2" href="https://fonts.gstatic.com/s/inter/v19/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiJ-Ek-_EeA.woff2" crossorigin>
  <link rel="preload" as="font" type="font/woff2" href="https://fonts.gstatic.com/s/jetbrainsmono/v23/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKk.woff2" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&family=JetBrains+Mono:opsz,wght@14..24,100..800&display=swap" rel="stylesheet">
  
  <!-- Favicon & PWA -->
  <link rel="icon" type="image/svg+xml" href="${basePath}/public/icon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="${basePath}/public/assets/favicon.ico">
  <link rel="icon" type="image/png" sizes="16x16" href="${basePath}/public/assets/icon-16.png">
  <link rel="apple-touch-icon" href="${basePath}/public/assets/apple-touch-icon.png">
  <link rel="manifest" href="${basePath}/public/assets/manifest.json">
  
  <!-- Styles -->
  <link rel="stylesheet" href="${basePath}/public/assets/styles.css">
  
  <title>${siteTitle}</title>
</head>
<body>
  <!-- Skip link for accessibility -->
  <a href="#main" class="skip-link">Lewati ke konten utama</a>
  
  <!-- Theme toggle (early, no flash) -->
  <button class="theme-toggle" id="themeToggle" aria-label="Toggle dark mode" title="Toggle dark mode">
    <svg class="theme-toggle__icon theme-toggle__icon--sun" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
    <svg class="theme-toggle__icon theme-toggle__icon--moon" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
  </button>
  
  <header class="header" role="banner">
    <div class="container header__inner">
      <a href="${basePath}/" class="logo" aria-label="${authorName} - Home">
        <svg class="logo__mark" aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="8" fill="currentColor"></rect>
          <path d="M8 16L14 22L24 10" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
        <span class="logo__text">${authorName}</span>
      </a>
      <nav class="nav" role="navigation" aria-label="Navigasi utama">
        <ul class="nav__list">
          <li><a class="nav__link" href="#about">Tentang</a></li>
          <li><a class="nav__link" href="#projects">Project</a></li>
          <li><a class="nav__link" href="#contact">Kontak</a></li>
        </ul>
      </nav>
    </div>
  </header>
  
  <main id="main" role="main">
    <!-- Hero Section -->
    <section class="hero" aria-labelledby="hero-title">
      <div class="container hero__inner">
        <div class="hero__content">
          <p class="hero__eyebrow">Hi, saya</p>
          <h1 id="hero-title" class="hero__name">${authorName}</h1>
          <p class="hero__tagline">Full-Stack Developer • Open Source</p>
          <div class="hero__cta">
            <a href="#projects" class="btn btn--primary">Lihat Project</a>
            <a href="#contact" class="btn btn--secondary">Hubungi Saya</a>
          </div>
          <div class="hero__social" role="list" aria-label="Social links">
            <a class="hero__social-link" href="https://github.com/${githubUser}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
            </a>
            <a class="hero__social-link" href="${linkedinUrl}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a class="hero__social-link" href="mailto:${authorEmail}" aria-label="Email">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            </a>
          </div>
        </div>
        <div class="hero__visual" aria-hidden="true">
          <div class="hero__blob"></div>
          <div class="hero__blob hero__blob--2"></div>
          <div class="hero__blob hero__blob--3"></div>
        </div>
      </div>
      <div class="hero__scroll" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </div>
    </section>
    
    <!-- About Section -->
    <section id="about" class="section about" aria-labelledby="about-title">
      <div class="container">
        <header class="section__header">
          <h2 id="about-title" class="section__title">Tentang Saya</h2>
          <p class="section__subtitle">Pengembang perangkat lunak dari kompetensi Rekayasa Perangkat Lunak dengan pengalaman praktik kerja lapangan sebagai Junior Programmer.</p>
        </header>
        <div class="about__grid">
          <div class="about__content">
            <p class="about__text">Fokus membangun aplikasi web yang bersih, modular, dan efisien melalui GitHub hingga deployment di Vercel. Saat ini aktif mendalami antarmuka digital di Figma serta eksplorasi arsitektur AI lokal dan tool routing model.</p>
            <div class="about__categories" role="list" aria-label="Kategori keahlian">
              ${categoryBadgesHtml}
            </div>
          </div>
          <div class="about__stats" role="list" aria-label="Statistik">
            <div class="stat" role="listitem">
              <span class="stat__value">${projectCount}</span>
              <span class="stat__label">Project</span>
            </div>
            <div class="stat" role="listitem">
              <span class="stat__value">${new Set([].concat(...Object.values(JSON.parse(jsonLd).knowsAbout || []))).size}</span>
              <span class="stat__label">Teknologi</span>
            </div>
            <div class="stat" role="listitem">
              <span class="stat__value">∞</span>
              <span class="stat__label">Belajar</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Projects Section -->
    <section id="projects" class="section projects" aria-labelledby="projects-title">
      <div class="container">
        <header class="section__header">
          <h2 id="projects-title" class="section__title">Project</h2>
          <p class="section__subtitle">${projectCount} project • Filter by tag atau cari</p>
        </header>
        
        <!-- Filter & Search -->
        <div class="projects__toolbar" role="search" aria-label="Filter dan cari project">
          <div class="search-wrapper">
            <svg class="search__icon" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input type="search" class="search__input" id="searchInput" placeholder="Cari project..." aria-label="Cari project by nama atau deskripsi" autocomplete="off">
            <button type="button" class="search__clear" id="searchClear" aria-label="Hapus pencarian" hidden>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>
          <div class="filter" role="group" aria-label="Filter by tag">
            ${filterTagsHtml}
          </div>
        </div>
        
        <!-- Featured Projects -->
        ${featuredHtml ? `
        <div class="projects__featured" aria-label="Project unggulan">
          <h3 class="projects__featured-title">Unggulan</h3>
          <div class="projects__grid" id="projectsGrid">
            ${featuredHtml}
          </div>
        </div>
        ` : ''}
        
        <!-- All Projects -->
        <div class="projects__all" aria-label="Semua project">
          ${featuredHtml ? '<h3 class="projects__all-title">Semua Project</h3>' : ''}
          <div class="projects__grid" id="projectsGrid">
            ${projectsHtml}
          </div>
        </div>
        
        <!-- Empty state -->
        <div class="projects__empty" id="emptyState" hidden>
          <svg class="projects__empty-icon" aria-hidden="true" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 13.5V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3.5"></path><path d="M16 9h.01"></path><path d="M16 5h.01"></path><path d="M12 9h.01"></path><path d="M12 5h.01"></path><path d="M8 9h.01"></path><path d="M8 5h.01"></path></svg>
          <p class="projects__empty-text">Tidak ada project yang cocok</p>
          <p class="projects__empty-hint">Coba ubah filter atau kata kunci pencarian</p>
        </div>
      </div>
    </section>
    
    <!-- Contact Section -->
    <section id="contact" class="section contact" aria-labelledby="contact-title">
      <div class="container">
        <header class="section__header">
          <h2 id="contact-title" class="section__title">Hubungi Saya</h2>
          <p class="section__subtitle">Terbuka untuk kolaborasi, freelance, atau sekadar ngobrol soal tech</p>
        </header>
        <div class="contact__grid">
          <div class="contact__info">
            <p class="contact__text">Cara tercepat: email atau DM di LinkedIn. Biasa balas dalam 1-2 hari kerja.</p>
            <ul class="contact__list" role="list">
              <li class="contact__item">
                <svg class="contact__icon" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                <div>
                  <span class="contact__label">Email</span>
                  <a class="contact__value" href="mailto:${authorEmail}" id="emailLink">${authorEmail}</a>
                  <button type="button" class="contact__copy" data-copy="${authorEmail}" aria-label="Salin email">Salin</button>
                </div>
              </li>
              <li class="contact__item">
                <svg class="contact__icon" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                <div>
                  <span class="contact__label">GitHub</span>
                  <a class="contact__value" href="https://github.com/${githubUser}" target="_blank" rel="noopener noreferrer">github.com/${githubUser}</a>
                </div>
              </li>
              <li class="contact__item">
                <svg class="contact__icon" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                <div>
                  <span class="contact__label">LinkedIn</span>
                  <a class="contact__value" href="${linkedinUrl}" target="_blank" rel="noopener noreferrer">linkedin.com/in/naufalabdillahrafa</a>
                </div>
              </li>
            </ul>
          </div>
          <div class="contact__cta">
            <p class="contact__cta-text">Atau download CV</p>
            <a href="${basePath}/public/assets/cv.pdf" class="btn btn--primary" id="cvLink" download>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
              Download CV (PDF)
            </a>
            <p class="contact__cta-hint">Belum tersedia • Placeholder</p>
          </div>
        </div>
      </div>
    </section>
  </main>
  
  <footer class="footer" role="contentinfo">
    <div class="container footer__inner">
      <p class="footer__copyright">&copy; ${new Date().getFullYear()} ${authorName}. Dibangun dengan <span aria-hidden="true">❤️</span> dan vanilla JS.</p>
      <p class="footer__meta">Generated at ${new Date(buildTime).toLocaleString('id-ID')} • <a href="https://github.com/${githubUser}/portogw" target="_blank" rel="noopener noreferrer">Source code</a></p>
    </div>
  </footer>
  
  <!-- App script -->
  <script type="module" src="${basePath}/public/assets/app.js"></script>
</body>
</html>`;
}