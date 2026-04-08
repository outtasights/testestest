/* ============================================================
   KECC Consulting — Shared JS (nav + footer injection)
   ============================================================ */

(function () {
  'use strict';

  /* ── Logo SVG ─────────────────────────────────────────────── */
  const logoSVG = `
  <svg class="logo-svg" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Outer hexagon ring -->
    <polygon points="24,2 44,13 44,35 24,46 4,35 4,13" stroke="#0E7C7B" stroke-width="2.5" fill="none"/>
    <!-- Inner hexagon -->
    <polygon points="24,10 38,18 38,30 24,38 10,30 10,18" stroke="#0E7C7B" stroke-width="1.5" fill="rgba(14,124,123,0.08)"/>
    <!-- Center dot -->
    <circle cx="24" cy="24" r="4" fill="#0E7C7B"/>
    <!-- Molecule bonds -->
    <line x1="24" y1="20" x2="24" y2="12" stroke="#C9A84C" stroke-width="1.5"/>
    <line x1="24" y1="28" x2="24" y2="36" stroke="#C9A84C" stroke-width="1.5"/>
    <line x1="20.5" y1="22" x2="13.5" y2="18" stroke="#C9A84C" stroke-width="1.5"/>
    <line x1="27.5" y1="26" x2="34.5" y2="30" stroke="#C9A84C" stroke-width="1.5"/>
    <line x1="20.5" y1="26" x2="13.5" y2="30" stroke="#C9A84C" stroke-width="1.5"/>
    <line x1="27.5" y1="22" x2="34.5" y2="18" stroke="#C9A84C" stroke-width="1.5"/>
    <!-- Node circles -->
    <circle cx="24" cy="11" r="2.5" fill="#C9A84C"/>
    <circle cx="24" cy="37" r="2.5" fill="#C9A84C"/>
    <circle cx="13" cy="17.5" r="2.5" fill="#C9A84C"/>
    <circle cx="35" cy="17.5" r="2.5" fill="#C9A84C"/>
    <circle cx="13" cy="30.5" r="2.5" fill="#C9A84C"/>
    <circle cx="35" cy="30.5" r="2.5" fill="#C9A84C"/>
  </svg>`;

  /* ── Nav HTML ─────────────────────────────────────────────── */
  const navLinks = [
    { href: 'index.html',     label: 'Home' },
    { href: 'services.html',  label: 'Services' },
    { href: 'pricing.html',   label: 'Pricing' },
    { href: 'about.html',     label: 'About' },
    { href: 'resources.html', label: 'Resources' },
    { href: 'contact.html',   label: 'Contact' },
  ];

  function getCurrentPage() {
    const path = window.location.pathname;
    const filename = path.split('/').pop() || 'index.html';
    return filename || 'index.html';
  }

  function buildNav() {
    const current = getCurrentPage();
    const linksHTML = navLinks.map(l => {
      const isActive = (l.href === current || (current === '' && l.href === 'index.html')) ? ' class="active"' : '';
      return `<li><a href="${l.href}"${isActive}>${l.label}</a></li>`;
    }).join('');

    return `
    <nav id="navbar" role="navigation" aria-label="Main navigation">
      <div class="container">
        <div class="nav-inner">
          <a href="index.html" class="nav-logo" aria-label="KECC Consulting Home">
            ${logoSVG}
            <div class="nav-logo-text">KECC<span>FDA Consulting</span></div>
          </a>
          <ul class="nav-links">${linksHTML}</ul>
          <a href="contact.html" class="btn btn-primary nav-cta btn-sm">Get Started</a>
          <button class="hamburger" id="hamburger-btn" aria-label="Toggle menu" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
      <div id="mobile-menu" role="region" aria-label="Mobile navigation">
        <ul class="nav-links">${linksHTML}</ul>
        <div class="nav-cta">
          <a href="contact.html" class="btn btn-primary">Get Started</a>
        </div>
      </div>
    </nav>`;
  }

  /* ── Footer HTML ──────────────────────────────────────────── */
  function buildFooter() {
    return `
    <footer id="footer" role="contentinfo">
      <div class="container">
        <div class="footer-inner">
          <div class="footer-brand">
            <a href="index.html" class="footer-logo">
              ${logoSVG}
              <div class="footer-logo-text">KECC Consulting<span>FDA Regulatory LLC</span></div>
            </a>
            <p>Bridging Chinese brands to US FDA compliance with speed, clarity, and AI-assisted precision.</p>
          </div>
          <div class="footer-col">
            <h5>Services</h5>
            <ul>
              <li><a href="services.html">Label Compliance Review</a></li>
              <li><a href="services.html">Amazon/TikTok Audit</a></li>
              <li><a href="services.html">FDA US Agent</a></li>
              <li><a href="services.html">MoCRA Package</a></li>
              <li><a href="services.html">GMP Gap Analysis</a></li>
              <li><a href="services.html">Medical Device Support</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h5>Company</h5>
            <ul>
              <li><a href="about.html">About Us</a></li>
              <li><a href="pricing.html">Pricing</a></li>
              <li><a href="resources.html">Resources</a></li>
              <li><a href="contact.html">Contact</a></li>
              <li><a href="mailto:info@keccfda.com">info@keccfda.com</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2026 KECC Consulting LLC &nbsp;·&nbsp; 17731 Irvine Blvd STE 205, Tustin CA 92780</p>
          <p>FDA regulatory consulting firm &nbsp;·&nbsp; <strong style="color:rgba(255,255,255,.5)">keccfda.com</strong></p>
        </div>
      </div>
    </footer>`;
  }

  /* ── Inject nav & footer ──────────────────────────────────── */
  function inject() {
    // Inject navbar before body content
    const navPlaceholder = document.getElementById('nav-placeholder');
    if (navPlaceholder) {
      navPlaceholder.outerHTML = buildNav();
    } else {
      document.body.insertAdjacentHTML('afterbegin', buildNav());
    }

    // Inject footer
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
      footerPlaceholder.outerHTML = buildFooter();
    } else {
      document.body.insertAdjacentHTML('beforeend', buildFooter());
    }
  }

  /* ── Hamburger toggle ─────────────────────────────────────── */
  function initHamburger() {
    const btn = document.getElementById('hamburger-btn');
    const menu = document.getElementById('mobile-menu');
    if (!btn || !menu) return;
    btn.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      // Animate hamburger lines
      const spans = btn.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'translateY(7px) rotate(45deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
  }

  /* ── Navbar scroll shadow ─────────────────────────────────── */
  function initScrollShadow() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,.35)';
      } else {
        navbar.style.boxShadow = 'none';
      }
    }, { passive: true });
  }

  /* ── Smooth scroll for anchor links ──────────────────────── */
  function initSmoothScroll() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  /* ── Init ─────────────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      inject();
      initHamburger();
      initScrollShadow();
      initSmoothScroll();
    });
  } else {
    inject();
    initHamburger();
    initScrollShadow();
    initSmoothScroll();
  }

})();
