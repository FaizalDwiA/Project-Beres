import './style.css';

// ===== CURSOR =====
const dot = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
const cursorText = document.getElementById('cursor-text');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + 'px';
  dot.style.top = my + 'px';
  cursorText.style.left = mx + 'px';
  cursorText.style.top = my + 'px';
});

function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

const cursorLabels = {
  '.btn-primary': 'Konsultasi!',
  '.btn-secondary': 'Lihat Yuk',
  '.pricing-btn': 'Pesan!',
  '.kontak-btn': 'Hubungi!',
  '.service-card': 'Selengkapnya',
  '.faq-q': 'Klik!',
  '.nav-links a': 'Go',
  '.hamburger': 'Menu',
};

document.querySelectorAll('a, button, .service-card, .faq-q, .pricing-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    document.body.classList.add('hovering');
    const label = Object.entries(cursorLabels).find(([sel]) => el.matches(sel));
    if (label) {
      cursorText.textContent = label[1];
      document.body.classList.add('show-text');
    }
  });
  el.addEventListener('mouseleave', () => {
    document.body.classList.remove('hovering', 'show-text');
  });
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== MOBILE NAV =====
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const mobileClose = document.getElementById('mobileClose');

if (hamburger) {
  hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
}
if (mobileClose) {
  mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));
}

window.closeMobileNav = function() {
  if (mobileNav) {
    mobileNav.classList.remove('open');
  }
};

// ===== FAQ =====
window.toggleFaq = function(item) {
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
};

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== STAGGER REVEAL =====
const cards = document.querySelectorAll('.service-card, .pricing-card, .faq-item');
cards.forEach((c, i) => { c.style.transitionDelay = (i % 3) * 0.1 + 's'; });

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const text = el.textContent;
    const num = parseInt(text.replace(/\D/g,''));
    const suffix = text.replace(/[\d]/g,'');
    let start = 0;
    const step = () => {
      start += Math.ceil(num / 40);
      if (start >= num) { el.innerHTML = num + '<span>' + suffix.replace('0','') + '</span>'; return; }
      el.innerHTML = start + '<span>' + suffix.replace('0','') + '</span>';
      requestAnimationFrame(step);
    };
    step();
  });
}

const heroObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounters(); heroObserver.disconnect(); } });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.hero-stats');
if (statsEl) heroObserver.observe(statsEl);
