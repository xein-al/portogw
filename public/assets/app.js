// ==========================================================================
// App.js - Client-side functionality
// Filter, Search, Dark Mode, Copy to Clipboard, Smooth Scroll
// ==========================================================================

(function() {
  'use strict';

  // ==========================================================================
  // State
  // ==========================================================================
  const state = {
    theme: 'light',
    activeFilter: 'all',
    searchQuery: '',
    projects: [],
  };

  // ==========================================================================
  // DOM Elements
  // ==========================================================================
  const els = {
    themeToggle: null,
    searchInput: null,
    searchClear: null,
    filterBtns: null,
    projectCards: null,
    emptyState: null,
    copyButtons: null,
    cvLink: null,
    navLinks: null,
  };

  // ==========================================================================
  // Theme Management
  // ==========================================================================
  function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    applyTheme(initialTheme);
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('theme')) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateThemeToggleAria(theme);
  }

  function toggleTheme() {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
  }

  function updateThemeToggleAria(theme) {
    if (els.themeToggle) {
      els.themeToggle.setAttribute('aria-label', theme === 'light' ? 'Aktifkan mode gelap' : 'Aktifkan mode terang');
      els.themeToggle.setAttribute('title', theme === 'light' ? 'Mode gelap' : 'Mode terang');
    }
  }

  // ==========================================================================
  // Project Filtering & Search
  // ==========================================================================
  function initProjects() {
    state.projects = Array.from(document.querySelectorAll('.project')).map(card => ({
      element: card,
      tags: (card.dataset.tags || '').toLowerCase().split(' ').filter(Boolean),
      title: (card.dataset.title || '').toLowerCase(),
      desc: (card.dataset.desc || '').toLowerCase(),
    }));
  }

  function filterProjects() {
    let visibleCount = 0;
    const query = state.searchQuery.toLowerCase().trim();
    
    for (const project of state.projects) {
      const { element, tags, title, desc } = project;
      let show = true;
      
      // Filter by tag
      if (state.activeFilter !== 'all') {
        show = tags.includes(state.activeFilter.toLowerCase());
      }
      
      // Search by title or description
      if (show && query) {
        show = title.includes(query) || desc.includes(query) || tags.some(t => t.includes(query));
      }
      
      // Apply visibility with animation
      if (show) {
        element.hidden = false;
        element.style.display = '';
        // Trigger reflow for animation
        requestAnimationFrame(() => {
          element.style.opacity = '1';
          element.style.transform = 'translateY(0)';
        });
        visibleCount++;
      } else {
        element.style.opacity = '0';
        element.style.transform = 'translateY(10px)';
        setTimeout(() => {
          if (!show) element.hidden = true;
        }, 200);
      }
    }
    
    // Toggle empty state
    if (els.emptyState) {
      els.emptyState.hidden = visibleCount > 0;
    }
    
    // Update filter button states
    updateFilterButtons();
  }

  function updateFilterButtons() {
    if (!els.filterBtns) return;
    els.filterBtns.forEach(btn => {
      const isActive = btn.dataset.filter === state.activeFilter;
      btn.classList.toggle('filter__btn--active', isActive);
      btn.setAttribute('data-active', isActive);
      btn.setAttribute('aria-pressed', isActive);
    });
  }

  function setFilter(filter) {
    state.activeFilter = filter;
    filterProjects();
  }

  function setSearch(query) {
    state.searchQuery = query;
    filterProjects();
    updateSearchClear();
  }

  function updateSearchClear() {
    if (els.searchClear) {
      els.searchClear.hidden = !state.searchQuery;
    }
  }

  function clearSearch() {
    if (els.searchInput) {
      els.searchInput.value = '';
      setSearch('');
      els.searchInput.focus();
    }
  }

  // ==========================================================================
  // Copy to Clipboard
  // ==========================================================================
  async function copyToClipboard(text, button) {
    try {
      await navigator.clipboard.writeText(text);
      showToast('Disalin ke clipboard!', 'success');
      if (button) {
        const originalText = button.textContent;
        button.textContent = 'Disalin!';
        button.disabled = true;
        setTimeout(() => {
          button.textContent = originalText;
          button.disabled = false;
        }, 2000);
      }
    } catch (err) {
      console.error('Copy failed:', err);
      showToast('Gagal menyalin', 'error');
    }
  }

  // ==========================================================================
  // Toast Notification
  // ==========================================================================
  let toastEl = null;
  let toastTimeout = null;

  function showToast(message, type = 'success') {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    
    toastEl.textContent = message;
    toastEl.className = `toast toast--${type} toast--show`;
    
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('toast--show');
    }, 3000);
  }

  // ==========================================================================
  // Smooth Scroll with Header Offset
  // ==========================================================================
  function smoothScroll(targetId) {
    const target = document.getElementById(targetId);
    if (!target) return;
    
    const headerHeight = document.querySelector('.header')?.offsetHeight || 64;
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth',
    });
    
    // Update URL without scrolling
    history.pushState(null, '', `#${targetId}`);
  }

  // ==========================================================================
  // Intersection Observer for Nav Highlight
  // ==========================================================================
  function initNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link[href^="#"]');
    
    if (!sections.length || !navLinks.length) return;
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('nav__link--active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, {
      rootMargin: '-80px 0px -60% 0px',
      threshold: 0.1,
    });
    
    sections.forEach(section => observer.observe(section));
  }

  // ==========================================================================
  // Stagger Animation on Scroll
  // ==========================================================================
  function initStaggerAnimation() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    document.querySelectorAll('.project').forEach(card => {
      card.style.animationPlayState = 'paused';
      observer.observe(card);
    });
  }

  // ==========================================================================
  // CV Link Placeholder
  // ==========================================================================
  function initCVLink() {
    if (els.cvLink) {
      els.cvLink.addEventListener('click', (e) => {
        const href = els.cvLink.getAttribute('href');
        if (href && href.includes('placeholder')) {
          e.preventDefault();
          showToast('CV belum tersedia', 'error');
        }
      });
    }
  }

  // ==========================================================================
  // Event Listeners
  // ==========================================================================
  function bindEvents() {
    // Theme toggle
    if (els.themeToggle) {
      els.themeToggle.addEventListener('click', toggleTheme);
      els.themeToggle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleTheme();
        }
      });
    }
    
    // Search input
    if (els.searchInput) {
      els.searchInput.addEventListener('input', (e) => setSearch(e.target.value));
      els.searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          clearSearch();
          els.searchInput.blur();
        }
      });
    }
    
    // Search clear
    if (els.searchClear) {
      els.searchClear.addEventListener('click', clearSearch);
    }
    
    // Filter buttons
    if (els.filterBtns) {
      els.filterBtns.forEach(btn => {
        btn.addEventListener('click', () => setFilter(btn.dataset.filter));
      });
    }
    
    // Copy buttons
    if (els.copyButtons) {
      els.copyButtons.forEach(btn => {
        btn.addEventListener('click', () => copyToClipboard(btn.dataset.copy, btn));
      });
    }
    
    // Nav links
    if (els.navLinks) {
      els.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          const href = link.getAttribute('href');
          if (href && href.startsWith('#')) {
            e.preventDefault();
            smoothScroll(href.slice(1));
          }
        });
      });
    }
    
    // Hero CTA links
    document.querySelectorAll('.hero__cta a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        smoothScroll(link.getAttribute('href').slice(1));
      });
    });
    
    // Hero scroll indicator
    const heroScroll = document.querySelector('.hero__scroll');
    if (heroScroll) {
      heroScroll.addEventListener('click', () => smoothScroll('about'));
    }
  }

  // ==========================================================================
  // Initialize
  // ==========================================================================
  function init() {
    // Cache DOM elements
    els.themeToggle = document.getElementById('themeToggle');
    els.searchInput = document.getElementById('searchInput');
    els.searchClear = document.getElementById('searchClear');
    els.filterBtns = document.querySelectorAll('.filter__btn');
    els.projectCards = document.querySelectorAll('.project');
    els.emptyState = document.getElementById('emptyState');
    els.copyButtons = document.querySelectorAll('.contact__copy');
    els.cvLink = document.getElementById('cvLink');
    els.navLinks = document.querySelectorAll('.nav__link[href^="#"]');
    
    // Initialize modules
    initTheme();
    initProjects();
    initNavHighlight();
    initStaggerAnimation();
    initCVLink();
    bindEvents();
    
    // Initial filter
    filterProjects();
    
    console.log('✅ Portfolio app initialized');
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();