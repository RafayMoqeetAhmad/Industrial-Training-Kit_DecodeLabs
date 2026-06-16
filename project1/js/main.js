/* =============================================
   DecodeLabs – Project 1: main.js
   Pure vanilla JS — no frameworks, no libraries
   ============================================= */

'use strict';

// ── Nav Toggle (mobile) ──────────────────────
const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu when a link is clicked
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// ── Active Nav Link on Scroll ────────────────
const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const observerOptions = {
  root: null,
  rootMargin: '-40% 0px -40% 0px',
  threshold: 0
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          'active',
          link.getAttribute('href') === `#${entry.target.id}`
        );
      });
    }
  });
}, observerOptions);

sections.forEach(section => observer.observe(section));

// ── Header scroll shadow ─────────────────────
const header = document.querySelector('.site-header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    header.style.boxShadow = '0 4px 20px rgba(44,36,24,0.15)';
  } else {
    header.style.boxShadow = '0 2px 8px rgba(44,36,24,0.08)';
  }
}, { passive: true });

// ── Fade-in on scroll (simple reveal) ────────
const revealEls = document.querySelectorAll(
  '.pillar-card, .toolkit-card, .roadmap-step, .qual-card, .info-card, .project-card'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity    = '1';
      entry.target.style.transform  = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObserver.observe(el);
});

// ── Blueprint animated bars (hero) ───────────
const bpBlocks = document.querySelectorAll('.bp-block, .bp-tile, .bp-sidebar');
bpBlocks.forEach((el, i) => {
  el.style.animationDelay = `${i * 0.15}s`;
  el.style.animation = 'bpPulse 3s ease-in-out infinite';
});

// Inject keyframe once
if (!document.getElementById('bp-keyframes')) {
  const style = document.createElement('style');
  style.id = 'bp-keyframes';
  style.textContent = `
    @keyframes bpPulse {
      0%, 100% { opacity: 0.6; }
      50%       { opacity: 1; }
    }
  `;
  document.head.appendChild(style);
}
