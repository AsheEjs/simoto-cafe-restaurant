// ─── Shared functionality across all pages ────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initScrollReveal();
  initParallax();
  initMobileNav();
});

// ── Navigation ────────────────────────────────────────────────
function initNav() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Mark active link based on current page
  const links = navbar.querySelectorAll('.nav-links a');
  links.forEach(link => {
    if (link.href === window.location.href) link.classList.add('active');
  });
}

// ── Mobile Nav ────────────────────────────────────────────────
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const closeBtn  = document.querySelector('.mobile-nav .close-btn');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
  closeBtn?.addEventListener('click',  () => mobileNav.classList.remove('open'));
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileNav.classList.remove('open'));
  });
}

// ── Scroll Reveal ─────────────────────────────────────────────
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.12 });

  els.forEach(el => observer.observe(el));
}

// ── Hero Parallax (homepage only) ─────────────────────────────
function initParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const bg     = hero.querySelector('[data-speed="0.3"]');
  const grain  = hero.querySelector('[data-speed="0.15"]');
  const dots   = hero.querySelector('[data-speed="0.08"]');
  const float1 = hero.querySelector('.hero-float-1');
  const float2 = hero.querySelector('.hero-float-2');
  const float3 = hero.querySelector('.hero-float-3');

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top)  / rect.height - 0.5;

    move(bg,     x * 30,  y * 30);
    move(grain,  x * 18,  y * 18);
    move(dots,   x * 10,  y * 10);
    move(float1, x * -22, y * -22);
    move(float2, x * -35, y * -35);
    move(float3, x * -15, y * -15);
  });

  hero.addEventListener('mouseleave', () => {
    [bg, grain, dots, float1, float2, float3].forEach(el => {
      if (el) el.style.transform = 'translate(0, 0)';
    });
  });

  function move(el, x, y) {
    if (el) el.style.transform = `translate(${x}px, ${y}px)`;
  }
}

// ── Utility: format number with Persian digits ─────────────────
function toPersianNum(n) {
  return String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
}
