import { glob } from 'glob';
import { readFile, writeFile, mkdir, cp, rm, stat } from 'fs/promises';
import { join, dirname, extname, basename, resolve } from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const PROJECTS_DIR = join(ROOT, 'projects');
const PUBLIC_DIR = join(ROOT, 'public');
const OUTPUT_FILE = join(ROOT, 'index.html');
const ASSETS_DIR = join(ROOT, 'public', 'assets');
const ICON_SOURCE = join(PUBLIC_DIR, 'icon.svg');

// Config
const BASE_PATH = '/portogw'; // GitHub Pages subpath
const SITE_TITLE = 'Xein | Full-Stack Developer Portfolio';
const SITE_DESCRIPTION = 'Portofolio Xein — Full-Stack Developer fokus web bersih, modular, efisien. Open source enthusiast, eksplorasi AI lokal & arsitektur modern.';
const AUTHOR_NAME = 'Xein';
const AUTHOR_EMAIL = 'naufalabdillahrafa@gmail.com';
const GITHUB_USER = 'xein-al';
const LINKEDIN_URL = 'https://linkedin.com/in/naufalabdillahrafa';

// Project schema validation
const REQUIRED_FIELDS = ['slug', 'title', 'tagline', 'tags', 'repo_url'];
const VALID_STATUSES = ['completed', 'in-progress', 'archived'];

// Category mapping for About section
const CATEGORY_MAP = {
  frontend: ['React', 'Vue', 'Svelte', 'Next.js', 'Nuxt', 'Astro', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind', 'Styled Components', 'Vite', 'Webpack'],
  backend: ['Node.js', 'Express', 'NestJS', 'Fastify', 'Python', 'Django', 'FastAPI', 'Go', 'Gin', 'Rust', 'Actix', 'Java', 'Spring', 'C#', '.NET'],
  database: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite', 'Prisma', 'Drizzle', 'TypeORM', 'Supabase', 'Firebase', 'PlanetScale'],
  devops: ['Docker', 'Kubernetes', 'AWS', 'Vercel', 'Netlify', 'Cloudflare', 'GitHub Actions', 'GitLab CI', 'Terraform', 'Ansible', 'Nginx', 'Linux'],
  mobile: ['React Native', 'Flutter', 'Expo', 'Swift', 'Kotlin', 'Capacitor', 'Ionic', 'Tauri'],
  testing: ['Vitest', 'Jest', 'Playwright', 'Cypress', 'Testing Library', 'MSW', 'Supertest'],
};

function categorizeTag(tag) {
  const lowerTag = tag.toLowerCase();
  for (const [category, tags] of Object.entries(CATEGORY_MAP)) {
    if (tags.some(t => t.toLowerCase() === lowerTag)) {
      return category;
    }
  }
  return 'other';
}

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function readProjectJson(projectDir) {
  const jsonPath = join(projectDir, 'project.json');
  try {
    const content = await readFile(jsonPath, 'utf-8');
    const data = JSON.parse(content);
    return { ...data, _dir: projectDir };
  } catch (err) {
    if (err.code === 'ENOENT') {
      return null;
    }
    throw err;
  }
}

function validateProject(project) {
  const errors = [];
  for (const field of REQUIRED_FIELDS) {
    if (!project[field]) {
      errors.push(`Missing required field: ${field}`);
    }
  }
  if (project.tags && !Array.isArray(project.tags)) {
    errors.push('tags must be an array');
  }
  if (project.status && !VALID_STATUSES.includes(project.status)) {
    errors.push(`Invalid status: ${project.status}. Must be one of: ${VALID_STATUSES.join(', ')}`);
  }
  if (project.slug && project.slug !== slugify(project.slug)) {
    errors.push(`slug should be URL-friendly (lowercase, hyphens only): ${project.slug}`);
  }
  return errors;
}

function getCoverPath(project) {
  if (!project.cover) return null;
  const coverPath = join(project._dir, project.cover);
  return coverPath;
}

async function optimizeImage(inputPath, outputDir, baseName) {
  await mkdir(outputDir, { recursive: true });
  
  const webpPath = join(outputDir, `${baseName}.webp`);
  const thumbPath = join(outputDir, `${baseName}-thumb.webp`);
  
  try {
    // Main cover: max 800px width, WebP, quality 80
    await sharp(inputPath)
      .resize(800, null, { withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(webpPath);
    
    // Thumbnail: 400px width
    await sharp(inputPath)
      .resize(400, null, { withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(thumbPath);
    
    return {
      webp: `${BASE_PATH}/public/assets/${baseName}.webp`,
      thumb: `${BASE_PATH}/public/assets/${baseName}-thumb.webp`,
    };
  } catch (err) {
    console.warn(`Failed to optimize ${inputPath}:`, err.message);
    // Fallback: copy original
    const ext = extname(inputPath);
    const fallbackPath = join(outputDir, `${baseName}${ext}`);
    await cp(inputPath, fallbackPath);
    return {
      webp: `${BASE_PATH}/public/assets/${baseName}${ext}`,
      thumb: `${BASE_PATH}/public/assets/${baseName}${ext}`,
    };
  }
}

async function generateIcons() {
  try {
    await mkdir(ASSETS_DIR, { recursive: true });
    
    const iconBuffer = await readFile(ICON_SOURCE);
    
    // Favicon sizes
    const sizes = [16, 32, 48, 64, 128, 180, 192, 512];
    for (const size of sizes) {
      await sharp(iconBuffer)
        .resize(size, size)
        .png()
        .toFile(join(ASSETS_DIR, `icon-${size}.png`));
    }
    
    // Favicon.ico (16, 32, 48)
    await sharp(iconBuffer)
      .resize(48, 48)
      .png()
      .toFile(join(ASSETS_DIR, 'favicon.png'));
    
    // Generate ICO using multiple sizes (simplified - just use 32px PNG as favicon)
    await sharp(iconBuffer)
      .resize(32, 32)
      .png()
      .toFile(join(ASSETS_DIR, 'favicon.ico'));
    
    // Apple touch icon
    await sharp(iconBuffer)
      .resize(180, 180)
      .png()
      .toFile(join(ASSETS_DIR, 'apple-touch-icon.png'));
    
    // Manifest
    const manifest = {
      name: SITE_TITLE,
      short_name: 'Xein Portfolio',
      description: SITE_DESCRIPTION,
      start_url: BASE_PATH + '/',
      display: 'standalone',
      background_color: '#fafafa',
      theme_color: '#007838',
      icons: sizes.map(size => ({
        src: `${BASE_PATH}/public/assets/icon-${size}.png`,
        sizes: `${size}x${size}`,
        type: 'image/png',
        purpose: 'any maskable',
      })),
    };
    
    await writeFile(join(ASSETS_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2));
    
    console.log('✅ Icons generated');
  } catch (err) {
    console.warn('⚠️ Icon generation failed:', err.message);
  }
}

async function collectProjects() {
  const projectDirs = await glob('*/', { cwd: PROJECTS_DIR, absolute: true });
  const projects = [];
  
  for (const dir of projectDirs) {
    const project = await readProjectJson(dir);
    if (!project) {
      console.warn(`⚠️ Skipping ${basename(dir)}: no project.json`);
      continue;
    }
    
    const errors = validateProject(project);
    if (errors.length > 0) {
      console.error(`❌ Invalid project ${project.slug || basename(dir)}:`);
      errors.forEach(e => console.error(`  - ${e}`));
      continue;
    }
    
    // Process cover image
    const coverPath = getCoverPath(project);
    if (coverPath) {
      const baseName = `${project.slug}-cover`;
      const optimized = await optimizeImage(coverPath, ASSETS_DIR, baseName);
      project.coverWebp = optimized.webp;
      project.coverThumb = optimized.thumb;
    }
    
    // Categorize tags
    project.categories = {};
    for (const tag of project.tags) {
      const cat = categorizeTag(tag);
      if (!project.categories[cat]) project.categories[cat] = [];
      project.categories[cat].push(tag);
    }
    
    // Default values
    project.featured = project.featured === true;
    project.status = project.status || 'completed';
    project.startDate = project.start_date || project.startDate || '2024-01';
    project.endDate = project.end_date || project.endDate || 'present';
    
    projects.push(project);
  }
  
  // Sort: featured first, then by startDate desc
  projects.sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return new Date(b.startDate) - new Date(a.startDate);
  });
  
  return projects;
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function formatDate(dateStr) {
  if (!dateStr || dateStr === 'present') return 'Present';
  const [year, month] = dateStr.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[parseInt(month) - 1] || month} ${year}`;
}

function renderTag(tag, category) {
  const catClass = category ? `tag--${category}` : '';
  return `<span class="tag ${catClass}" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)}</span>`;
}

function renderProjectCard(project, index) {
  const coverHtml = project.coverThumb
    ? `<img class="project__cover" src="${project.coverThumb}" alt="" loading="lazy" width="400" height="300">`
    : `<div class="project__cover project__cover--placeholder" style="--placeholder-hue: ${(project.slug.split('').reduce((a, c) => a + c.charCodeAt(0), 0) * 137) % 360}"></div>`;
  
  const tagsHtml = project.tags.map(tag => renderTag(tag, categorizeTag(tag))).join('');
  
  const links = [];
  if (project.repo_url) {
    links.push(`<a class="project__link" href="${escapeHtml(project.repo_url)}" target="_blank" rel="noopener noreferrer">Repo</a>`);
  }
  if (project.demo_url) {
    links.push(`<a class="project__link project__link--demo" href="${escapeHtml(project.demo_url)}" target="_blank" rel="noopener noreferrer">Demo</a>`);
  }
  
  const statusLabel = project.status === 'in-progress' ? 'In Progress' : project.status === 'archived' ? 'Archived' : 'Completed';
  const statusClass = `status--${project.status}`;
  
  return `
    <article class="project" data-tags="${escapeHtml(project.tags.join(' '))}" data-title="${escapeHtml(project.title)}" data-desc="${escapeHtml(project.tagline)}" style="--stagger-delay: ${index * 50}ms">
      <div class="project__cover-wrapper">
        ${coverHtml}
        <span class="project__status ${statusClass}">${statusLabel}</span>
      </div>
      <div class="project__content">
        <h3 class="project__title">${escapeHtml(project.title)}</h3>
        <p class="project__tagline">${escapeHtml(project.tagline)}</p>
        <div class="project__tags" role="list">${tagsHtml}</div>
        <div class="project__meta">
          <time class="project__date" datetime="${project.startDate}">${formatDate(project.startDate)} – ${formatDate(project.endDate)}</time>
        </div>
        <div class="project__links">${links.join('')}</div>
      </div>
    </article>
  `;
}

function renderFilterTags(allTags) {
  const uniqueTags = [...new Set(allTags)].sort((a, b) => a.localeCompare(b));
  const categories = {};
  for (const tag of uniqueTags) {
    const cat = categorizeTag(tag);
    if (!categories[cat]) categories[cat] = [];
    categories[cat].push(tag);
  }
  
  let html = '<button class="filter__btn filter__btn--active" data-filter="all">Semua</button>';
  
  const categoryOrder = ['frontend', 'backend', 'database', 'devops', 'mobile', 'testing', 'other'];
  for (const cat of categoryOrder) {
    if (categories[cat] && categories[cat].length > 0) {
      for (const tag of categories[cat]) {
        html += `<button class="filter__btn" data-filter="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`;
      }
    }
  }
  
  return html;
}

function renderCategoryBadges(categories) {
  const categoryLabels = {
    frontend: 'Frontend',
    backend: 'Backend',
    database: 'Database',
    devops: 'DevOps',
    mobile: 'Mobile',
    testing: 'Testing',
    other: 'Lainnya',
  };
  
  const categoryIcons = {
    frontend: '🌐',
    backend: '⚙️',
    database: '🗄️',
    devops: '☁️',
    mobile: '📱',
    testing: '🧪',
    other: '📦',
  };
  
  return Object.entries(categories)
    .filter(([_, tags]) => tags.length > 0)
    .map(([cat, tags]) => `
      <div class="category-badge" data-category="${cat}">
        <span class="category-badge__icon">${categoryIcons[cat] || '📦'}</span>
        <span class="category-badge__label">${categoryLabels[cat] || cat}</span>
        <span class="category-badge__count">${tags.length}</span>
      </div>
    `).join('');
}

async function generateHtml(projects) {
  const allTags = projects.flatMap(p => p.tags);
  const filterTagsHtml = renderFilterTags(allTags);
  
  // Aggregate categories for About section
  const allCategories = {};
  for (const project of projects) {
    for (const [cat, tags] of Object.entries(project.categories)) {
      if (!allCategories[cat]) allCategories[cat] = [];
      allCategories[cat].push(...tags);
    }
  }
  // Unique tags per category
  for (const cat of Object.keys(allCategories)) {
    allCategories[cat] = [...new Set(allCategories[cat])];
  }
  const categoryBadgesHtml = renderCategoryBadges(allCategories);
  
  const featuredProjects = projects.filter(p => p.featured);
  const regularProjects = projects.filter(p => !p.featured);
  
  const featuredHtml = featuredProjects.map((p, i) => renderProjectCard(p, i)).join('');
  const projectsHtml = regularProjects.map((p, i) => renderProjectCard(p, i + featuredProjects.length)).join('');
  
  // JSON-LD structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: AUTHOR_NAME,
    url: `https://${GITHUB_USER}.github.io${BASE_PATH}/`,
    email: AUTHOR_EMAIL,
    sameAs: [
      `https://github.com/${GITHUB_USER}`,
      LINKEDIN_URL,
    ],
    knowsAbout: [...new Set(allTags)],
  };
  
  // Import template
  const { renderTemplate } = await import('./template.js');
  
  return renderTemplate({
    basePath: BASE_PATH,
    siteTitle: SITE_TITLE,
    siteDescription: SITE_DESCRIPTION,
    authorName: AUTHOR_NAME,
    authorEmail: AUTHOR_EMAIL,
    githubUser: GITHUB_USER,
    linkedinUrl: LINKEDIN_URL,
    featuredHtml,
    projectsHtml,
    filterTagsHtml,
    categoryBadgesHtml,
    projectCount: projects.length,
    jsonLd: JSON.stringify(jsonLd),
    buildTime: new Date().toISOString(),
  });
}

async function copyStaticAssets() {
  // Copy src/styles.css and src/app.js to public/assets
  await mkdir(ASSETS_DIR, { recursive: true });
  
  await cp(join(ROOT, 'src', 'styles.css'), join(ASSETS_DIR, 'styles.css'), { force: true });
  await cp(join(ROOT, 'src', 'app.js'), join(ASSETS_DIR, 'app.js'), { force: true });
  
  console.log('✅ Static assets copied');
}

async function main() {
  const isWatch = process.argv.includes('--watch');
  
  console.log('🚀 Generating portfolio...');
  const startTime = Date.now();
  
  try {
    // Clean previous assets (keep manifest/icons)
    try {
      await rm(ASSETS_DIR, { recursive: true, force: true });
    } catch {}
    
    // Generate icons
    await generateIcons();
    
    // Collect and process projects
    const projects = await collectProjects();
    console.log(`📦 Found ${projects.length} project(s)`);
    
    // Generate HTML
    const html = await generateHtml(projects);
    await writeFile(OUTPUT_FILE, html);
    console.log(`✅ index.html generated (${(html.length / 1024).toFixed(1)} KB)`);
    
    // Copy static assets
    await copyStaticAssets();
    
    console.log(`✨ Done in ${Date.now() - startTime}ms`);
    
    if (isWatch) {
      console.log('👀 Watching for changes... (not implemented yet)');
    }
  } catch (err) {
    console.error('❌ Generation failed:', err);
    process.exit(1);
  }
}

main();