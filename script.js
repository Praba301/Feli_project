/* =============================================
   FELISHA CHRISTY — CREATIVE PORTFOLIO
   script.js — Interactivity & Animations
   ============================================= */

'use strict';

/* ---------- NAVBAR: Scroll shadow & active link ---------- */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

function updateNavbar() {
  // Scroll shadow
  if (window.scrollY > 10) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active link highlight based on scroll position
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) {
      current = sec.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-section') === current) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

/* ---------- HAMBURGER MENU ---------- */
const hamburger  = document.getElementById('hamburger');
const navLinksEl = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksEl.classList.toggle('open');
});

// Close menu on link click
navLinksEl.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
  });
});

/* ---------- SMOOTH SCROLL for all anchor links ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ---------- SCROLL REVEAL ---------- */
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

function setupReveal() {
  // Add reveal class to key elements
  const targets = [
    '.profile-container',
    '.folder-cover',
    '.project-title',
    '.video-card',
    '.vlog-card',
    '.tiktok-card',
    '.poster-card',
    '.cert-card',
    '.contact-card',
    '.contact-headline',
    '.design-block',
    '.project-block',
  ];

  targets.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      // Stagger delay for grid children
      const delay = Math.min(i * 0.08, 0.5);
      el.style.transitionDelay = delay + 's';
      revealObserver.observe(el);
    });
  });
}

setupReveal();

/* ---------- HERO TITLE — letter hover wiggle ---------- */
document.querySelectorAll('.title-block').forEach(letter => {
  letter.addEventListener('mouseenter', () => {
    letter.style.transform = `translateY(-6px) rotate(${(Math.random() - 0.5) * 10}deg)`;
  });
  letter.addEventListener('mouseleave', () => {
    letter.style.transform = '';
  });
});

/* ---------- TIKTOK CARDS — tooltip on hover ---------- */
const tiktokCards = document.querySelectorAll('.tiktok-card');

// Create shared tooltip element
const tooltip = document.createElement('div');
tooltip.style.cssText = `
  position: fixed;
  background: rgba(42,42,62,.92);
  color: #fff;
  padding: 8px 14px;
  border-radius: 10px;
  font-size: .82rem;
  font-family: 'Nunito', sans-serif;
  font-weight: 700;
  max-width: 200px;
  line-height: 1.4;
  pointer-events: none;
  z-index: 9999;
  opacity: 0;
  transform: translateY(4px);
  transition: opacity .2s, transform .2s;
  box-shadow: 0 4px 14px rgba(0,0,0,.25);
`;
document.body.appendChild(tooltip);

tiktokCards.forEach(card => {
  card.addEventListener('mouseenter', e => {
    tooltip.textContent = card.getAttribute('data-label') || '';
    tooltip.style.opacity = '1';
    tooltip.style.transform = 'translateY(0)';
  });
  card.addEventListener('mousemove', e => {
    tooltip.style.left = (e.clientX + 14) + 'px';
    tooltip.style.top  = (e.clientY - 28) + 'px';
  });
  card.addEventListener('mouseleave', () => {
    tooltip.style.opacity = '0';
    tooltip.style.transform = 'translateY(4px)';
  });
});

/* ---------- PROFILE ICONS — Fun hover bounce ---------- */
document.querySelectorAll('.icon-badge').forEach(badge => {
  badge.addEventListener('click', () => {
    badge.style.transform = 'scale(1.4) rotate(20deg)';
    setTimeout(() => { badge.style.transform = ''; }, 300);
  });
});

/* ---------- VLOG NUM — Underline wiggle on hover ---------- */
document.querySelectorAll('.vlog-num').forEach(num => {
  num.addEventListener('mouseenter', () => {
    num.style.letterSpacing = '2px';
  });
  num.addEventListener('mouseleave', () => {
    num.style.letterSpacing = '';
  });
});

/* ---------- FOLDER DECO — Float emoji ---------- */
document.querySelectorAll('.folder-deco').forEach(deco => {
  let offset = 0;
  let dir    = 1;
  function floatEmoji() {
    offset += 0.04 * dir;
    if (offset > 6 || offset < 0) dir *= -1;
    deco.style.transform = `translateY(${offset}px)`;
    requestAnimationFrame(floatEmoji);
  }
  floatEmoji();
});

/* ---------- CONTACT CARD — Subtle tilt on mousemove ---------- */
const contactCard = document.querySelector('.contact-card');
if (contactCard) {
  contactCard.addEventListener('mousemove', e => {
    const rect = contactCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    contactCard.style.transform = `perspective(600px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
  });
  contactCard.addEventListener('mouseleave', () => {
    contactCard.style.transform = '';
  });
}

/* ---------- PAGE LOAD animation ---------- */
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity .5s ease';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 50);
});

/* ---------- CURSOR: custom pink dot ---------- */
(function createCustomCursor() {
  const dot = document.createElement('div');
  dot.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    width: 12px; height: 12px;
    background: #e07aac;
    border-radius: 50%;
    pointer-events: none;
    z-index: 99999;
    transform: translate(-50%, -50%);
    transition: transform .12s ease, background .2s;
    mix-blend-mode: multiply;
  `;

  const ring = document.createElement('div');
  ring.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    width: 36px; height: 36px;
    border: 2.5px solid #8fa8d8;
    border-radius: 50%;
    pointer-events: none;
    z-index: 99998;
    transform: translate(-50%, -50%);
    transition: transform .25s ease, width .2s, height .2s;
  `;

  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mx = -100, my = -100;
  let rx = -100, ry = -100;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';
  });

  function animateRing() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Grow ring on hoverable elements
  document.querySelectorAll('a, button, .tiktok-card, .title-block, .icon-badge').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width  = '56px';
      ring.style.height = '56px';
      dot.style.transform = 'translate(-50%, -50%) scale(1.6)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width  = '36px';
      ring.style.height = '36px';
      dot.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  });

  // Hide on touch devices
  if ('ontouchstart' in window) {
    dot.style.display  = 'none';
    ring.style.display = 'none';
  }
})();

/* ---------- FEED STRIP: pause on hover already handled via CSS ---------- */

console.log('✨ Felisha Christy Portfolio — Ready!');