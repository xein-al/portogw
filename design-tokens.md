# Design Tokens — Portofolio Xein

> **Source of truth** untuk semua nilai desain. Semua komponen **wajib** pakai `var(--token)` — tidak hardcode warna/spacing/typography.

---

## 🎨 Color Palette

### Light Mode (default)
```css
:root {
  /* Base */
  --color-bg: #fafafa;           /* gray-50 */
  --color-bg-elevated: #ffffff;  /* white */
  --color-bg-hover: #f5f5f5;     /* gray-100 */
  --color-bg-active: #e5e5e5;    /* gray-200 */

  /* Foreground */
  --color-fg: #0f0f0f;           /* gray-950 */
  --color-fg-muted: #525252;     /* gray-600 */
  --color-fg-subtle: #a3a3a3;    /* gray-400 */
  --color-fg-inverse: #fafafa;   /* white */

  /* Primary — Emerald */
  --color-primary: #007838;      /* emerald-700 */
  --color-primary-hover: #00602e; /* emerald-800 */
  --color-primary-light: #dcfce7; /* emerald-100 */
  --color-primary-fg: #ffffff;   /* white on primary */

  /* Accent — Amber */
  --color-accent: #f59e0b;       /* amber-500 */
  --color-accent-hover: #d97706; /* amber-600 */
  --color-accent-light: #fef3c7; /* amber-100 */

  /* Border & Divider */
  --color-border: #e5e5e5;       /* gray-200 */
  --color-border-strong: #d4d4d4; /* gray-300 */
  --color-divider: #f5f5f5;      /* gray-100 */

  /* Semantic */
  --color-success: #16a34a;      /* green-600 */
  --color-success-light: #dcfce7;
  --color-warning: #f59e0b;      /* amber-500 */
  --color-warning-light: #fef3c7;
  --color-error: #dc2626;        /* red-600 */
  --color-error-light: #fee2e2;
  --color-info: #2563eb;         /* blue-600 */
  --color-info-light: #dbeafe;

  /* Focus */
  --color-focus: #007838;        /* primary */
  --color-focus-ring: rgba(0, 120, 56, 0.4);

  /* Overlay */
  --color-overlay: rgba(15, 15, 15, 0.5);
  --color-overlay-light: rgba(250, 250, 250, 0.8);
}
```

### Dark Mode (`[data-theme="dark"]`)
```css
[data-theme="dark"] {
  /* Base */
  --color-bg: #0a0a0a;           /* gray-950 */
  --color-bg-elevated: #171717;  /* gray-900 */
  --color-bg-hover: #262626;     /* gray-800 */
  --color-bg-active: #333333;    /* gray-700 */

  /* Foreground */
  --color-fg: #fafafa;           /* gray-50 */
  --color-fg-muted: #a3a3a3;     /* gray-400 */
  --color-fg-subtle: #737373;    /* gray-500 */
  --color-fg-inverse: #0a0a0a;   /* gray-950 */

  /* Primary — Emerald (lighter for dark bg) */
  --color-primary: #0ea16b;      /* emerald-500 */
  --color-primary-hover: #14b878; /* emerald-400 */
  --color-primary-light: #064e2b; /* emerald-900 */
  --color-primary-fg: #0a0a0a;   /* dark on primary */

  /* Accent — Amber */
  --color-accent: #fbbf24;       /* amber-400 */
  --color-accent-hover: #fcd34d; /* amber-300 */
  --color-accent-light: #78350f;  /* amber-900 */

  /* Border & Divider */
  --color-border: #272727;       /* gray-800 */
  --color-border-strong: #404040; /* gray-700 */
  --color-divider: #171717;      /* gray-900 */

  /* Semantic (adjusted for dark) */
  --color-success: #22c55e;      /* green-500 */
  --color-success-light: #14532d;
  --color-warning: #fbbf24;      /* amber-400 */
  --color-warning-light: #78350f;
  --color-error: #ef4444;        /* red-500 */
  --color-error-light: #7f1d1d;
  --color-info: #60a5fa;         /* blue-400 */
  --color-info-light: #1e3a5f;

  /* Focus */
  --color-focus: #0ea16b;        /* primary */
  --color-focus-ring: rgba(14, 161, 107, 0.4);

  /* Overlay */
  --color-overlay: rgba(0, 0, 0, 0.7);
  --color-overlay-light: rgba(10, 10, 10, 0.9);
}
```

---

## 📐 Spacing Scale (4px base)

```css
:root {
  --space-0: 0;
  --space-1: 0.25rem;   /* 4px  */
  --space-2: 0.5rem;    /* 8px  */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  --space-24: 6rem;     /* 96px */

  /* Semantic spacing */
  --space-section: var(--space-16);     /* section gap */
  --space-component: var(--space-8);    /* component gap */
  --space-element: var(--space-4);      /* element gap */
  --space-inline: var(--space-2);       /* inline gap */
}
```

---

## 🔤 Typography

### Font Families
```css
:root {
  --font-sans: 'Inter Variable', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', 'Fira Code', 'SF Mono', monospace;
  --font-display: var(--font-sans); /* bisa diganti jika perlu */
}
```

### Font Sizes (fluid clamp)
```css
:root {
  /* Static scale */
  --text-xs: 0.75rem;     /* 12px */
  --text-sm: 0.875rem;    /* 14px */
  --text-base: 1rem;      /* 16px */
  --text-lg: 1.125rem;    /* 18px */
  --text-xl: 1.25rem;     /* 20px */
  --text-2xl: 1.5rem;     /* 24px */
  --text-3xl: 2rem;       /* 32px */
  --text-4xl: 2.5rem;     /* 40px */
  --text-5xl: 3rem;       /* 48px */

  /* Fluid clamp (min, preferred, max) */
  --text-fluid-sm: clamp(0.875rem, 0.875rem + 0vw, 0.875rem);
  --text-fluid-base: clamp(1rem, 1rem + 0vw, 1rem);
  --text-fluid-lg: clamp(1.125rem, 1.125rem + 0vw, 1.125rem);
  --text-fluid-xl: clamp(1.25rem, 1.2rem + 0.5vw, 1.5rem);
  --text-fluid-2xl: clamp(1.5rem, 1.3rem + 1vw, 2rem);
  --text-fluid-3xl: clamp(2rem, 1.5rem + 2.5vw, 3rem);
  --text-fluid-4xl: clamp(2.5rem, 1.8rem + 3.5vw, 4rem);
}
```

### Font Weights
```css
:root {
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
}
```

### Line Heights
```css
:root {
  --leading-none: 1;
  --leading-tight: 1.1;
  --leading-snug: 1.375;
  --leading-normal: 1.5;
  --leading-relaxed: 1.625;
  --leading-loose: 2;
}
```

### Letter Spacing
```css
:root {
  --tracking-tighter: -0.05em;
  --tracking-tight: -0.025em;
  --tracking-normal: 0;
  --tracking-wide: 0.025em;
  --tracking-wider: 0.05em;
  --tracking-widest: 0.1em;
}
```

---

## 📏 Border Radius

```css
:root {
  --radius-none: 0;
  --radius-sm: 0.25rem;    /* 4px  */
  --radius-md: 0.5rem;     /* 8px  */
  --radius-lg: 0.75rem;    /* 12px */
  --radius-xl: 1rem;       /* 16px */
  --radius-2xl: 1.5rem;    /* 24px */
  --radius-full: 9999px;

  /* Semantic */
  --radius-card: var(--radius-xl);
  --radius-button: var(--radius-md);
  --radius-badge: var(--radius-full);
  --radius-input: var(--radius-md);
  --radius-modal: var(--radius-2xl);
}
```

---

## 🌫 Shadows & Elevation

```css
:root {
  /* Light mode shadows */
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
  --shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);

  /* Colored shadows (for primary/accent) */
  --shadow-primary: 0 4px 14px rgba(0, 120, 56, 0.25);
  --shadow-accent: 0 4px 14px rgba(245, 158, 11, 0.25);

  /* Semantic */
  --shadow-card: var(--shadow-sm);
  --shadow-card-hover: var(--shadow-md);
  --shadow-dropdown: var(--shadow-lg);
  --shadow-modal: var(--shadow-xl);
  --shadow-toast: var(--shadow-lg);
}

[data-theme="dark"] {
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.3);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.4), 0 1px 2px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -2px rgba(0, 0, 0, 0.3);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -4px rgba(0, 0, 0, 0.3);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 8px 10px -6px rgba(0, 0, 0, 0.3);
  --shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.5);

  --shadow-primary: 0 4px 14px rgba(14, 161, 107, 0.3);
  --shadow-accent: 0 4px 14px rgba(251, 191, 36, 0.3);
}
```

---

## ⚡ Transitions & Animation

```css
:root {
  /* Duration */
  --duration-instant: 0ms;
  --duration-fast: 100ms;
  --duration-base: 200ms;
  --duration-slow: 300ms;
  --duration-slower: 500ms;

  /* Easing */
  --ease-linear: linear;
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);

  /* Semantic transitions */
  --transition-color: var(--duration-base) var(--ease-out);
  --transition-transform: var(--duration-base) var(--ease-out);
  --transition-shadow: var(--duration-slow) var(--ease-out);
  --transition-all: var(--duration-base) var(--ease-out);
  --transition-stagger: var(--duration-slow) var(--ease-out);

  /* Stagger delays */
  --stagger-1: 0ms;
  --stagger-2: 50ms;
  --stagger-3: 100ms;
  --stagger-4: 150ms;
  --stagger-5: 200ms;
  --stagger-6: 250ms;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-instant: 0ms;
    --duration-fast: 0ms;
    --duration-base: 0ms;
    --duration-slow: 0ms;
    --duration-slower: 0ms;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 📱 Breakpoints (Mobile-first)

```css
:root {
  --bp-sm: 480px;    /* Small phone landscape */
  --bp-md: 768px;    /* Tablet portrait */
  --bp-lg: 1024px;   /* Tablet landscape / small laptop */
  --bp-xl: 1280px;   /* Desktop */
  --bp-2xl: 1536px;  /* Large desktop */

  /* Container max-widths */
  --container-sm: 640px;
  --container-md: 768px;
  --container-lg: 1024px;
  --container-xl: 1280px;
  --container-2xl: 1440px;
}
```

### Grid Columns per Breakpoint
```css
:root {
  /* Projects grid */
  --grid-cols-mobile: 1;      /* < 768px */
  --grid-cols-tablet: 2;      /* 768px - 1023px */
  --grid-cols-desktop: 3;     /* 1024px - 1279px */
  --grid-cols-wide: 4;        /* >= 1280px */

  /* Tag filter pills */
  --filter-cols-mobile: auto; /* horizontal scroll */
  --filter-cols-tablet: auto;
  --filter-cols-desktop: auto;
}
```

---

## 🧱 Z-Index Scale

```css
:root {
  --z-hide: -1;
  --z-base: 0;
  --z-raised: 10;
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-fixed: 300;
  --z-modal-backdrop: 400;
  --z-modal: 500;
  --z-popover: 600;
  --z-tooltip: 700;
  --z-toast: 800;
  --z-max: 9999;
}
```

---

## 🎯 Component-Specific Tokens

### Buttons
```css
:root {
  --btn-height-sm: 32px;
  --btn-height-md: 40px;
  --btn-height-lg: 48px;
  --btn-padding-inline-sm: var(--space-3);
  --btn-padding-inline-md: var(--space-4);
  --btn-padding-inline-lg: var(--space-6);
  --btn-font-size: var(--text-sm);
  --btn-font-weight: var(--font-weight-medium);
  --btn-gap: var(--space-2);
}
```

### Cards (Project)
```css
:root {
  --card-padding: var(--space-5);
  --card-gap: var(--space-4);
  --card-cover-aspect: 4 / 3; /* 1.333 */
  --card-cover-height: 180px;
  --card-transition: var(--transition-transform), var(--transition-shadow);
}
```

### Tags / Pills
```css
:root {
  --tag-height: 28px;
  --tag-padding-inline: var(--space-3);
  --tag-font-size: var(--text-xs);
  --tag-font-weight: var(--font-weight-medium);
  --tag-gap: var(--space-2);
  --tag-radius: var(--radius-badge);
}
```

### Inputs / Search
```css
:root {
  --input-height: 44px;
  --input-padding-inline: var(--space-4);
  --input-font-size: var(--text-base);
  --input-placeholder-color: var(--color-fg-subtle);
}
```

### Hero
```css
:root {
  --hero-min-height: 80vh;
  --hero-padding-block: var(--space-20);
  --hero-max-width: var(--container-xl);
}
```

### Section
```css
:root {
  --section-padding-block: var(--space-16);
  --section-max-width: var(--container-xl);
}
```

---

## ♿ Accessibility Tokens

```css
:root {
  /* Focus visible */
  --focus-ring-width: 2px;
  --focus-ring-offset: 2px;
  --focus-ring-color: var(--color-focus);
  --focus-ring-style: solid;

  /* Contrast targets (WCAG AA) */
  --contrast-normal: 4.5;  /* normal text */
  --contrast-large: 3;     /* large text (18px+ bold, 24px+) */
  --contrast-ui: 3;        /* UI components */

  /* Touch targets */
  --touch-target-min: 44px; /* iOS/Android minimum */
}
```

---

## 📦 Usage Rules

| Rule | Contoh Benar | Contoh Salah |
|------|--------------|--------------|
| **Wajib pakai var()** | `color: var(--color-fg)` | `color: #0f0f0f` |
| **Spacing pakai scale** | `gap: var(--space-4)` | `gap: 16px` |
| **Typography pakai token** | `font-size: var(--text-lg)` | `font-size: 18px` |
| **Shadow pakai token** | `box-shadow: var(--shadow-card)` | `box-shadow: 0 2px 8px rgba(0,0,0,.1)` |
| **Radius pakai token** | `border-radius: var(--radius-card)` | `border-radius: 16px` |
| **Transition pakai token** | `transition: var(--transition-all)` | `transition: all 0.2s ease` |
| **Breakpoint pakai token** | `@media (min-width: 768px)` → `@media (min-width: var(--bp-md))` | `@media (min-width: 768px)` |

---

## 🔗 Referensi Visual (inspeksi manual)

| Situs | Style | Highlights |
|-------|-------|------------|
| [brittanychiang.com](https://brittanychiang.com) | Clean, minimal, tag filter | Dark mode lamp toggle, smooth scroll |
| [cassie.codes](https://cassie.codes) | Playful, micro-interactions | Lamp toggle, animated SVG, stagger |
| [lynnandtonic.com](https://lynnandtonic.com) | Annual redesign, personality | Unique yearly themes, strong typography |
| [folioport](https://github.com/0xdps/folioport) | Data-driven, themes | Default/Minimal/Vibrant themes, zero-config |
| [microfolio](https://aker-dev.github.io/microfolio/) | SvelteKit, Tailwind 4 | Map/List/Grid views, shareable URL filters |

---

## 📝 Changelog

| Versi | Tanggal | Perubahan |
|-------|---------|-----------|
| 1.0.0 | 2026-12-19 | Initial tokens dari PRD + grilling decisions |

---

**Next**: Implementasi generator (`src/generate.js`) + template (`src/template.js`) + styles (`src/styles.css`) + app (`src/app.js`) mengikuti token ini.