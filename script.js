/* =============================================
   PRAKRUTHI — PORTFOLIO SCRIPT
   Vanilla JS | No frameworks
   ============================================= */

'use strict';

/* ---- TYPED TEXT EFFECT ---- */
const typedEl   = document.getElementById('typed-text');
const phrases   = ['Data Analyst', 'Problem Solver', 'IoT Enthusiast', 'ML Explorer'];
let phraseIdx   = 0;
let charIdx     = 0;
let isDeleting  = false;
let typingTimer = null;

function typeLoop() {
  const current = phrases[phraseIdx];

  if (isDeleting) {
    typedEl.textContent = current.slice(0, --charIdx);
  } else {
    typedEl.textContent = current.slice(0, ++charIdx);
  }

  let delay = isDeleting ? 60 : 110;

  if (!isDeleting && charIdx === current.length) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx  = (phraseIdx + 1) % phrases.length;
    delay      = 300;
  }

  typingTimer = setTimeout(typeLoop, delay);
}

typeLoop();


/* ---- NAVBAR SCROLL BEHAVIOUR ---- */
const navbar = document.getElementById('navbar');
const backTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Sticky style
  navbar.classList.toggle('scrolled', scrollY > 40);

  // Back-to-top visibility
  backTop.classList.toggle('show', scrollY > 420);

  // Active nav link highlight
  highlightNavLink();
}, { passive: true });


/* ---- ACTIVE NAV LINK HIGHLIGHT ---- */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

function highlightNavLink() {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === `#${current}`
    );
  });
}


/* ---- HAMBURGER MENU ---- */
const hamburger = document.getElementById('hamburger');
const navList   = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  navList.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu when a link is clicked
navList.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navList.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Close menu on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navList.classList.remove('open');
  }
});


/* ---- SCROLL REVEAL ---- */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings inside the same parent
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
      const delay    = siblings.indexOf(entry.target) * 90;

      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);

      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold:  0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));


/* ---- BACK TO TOP ---- */
backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ---- SMOOTH SCROLL for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = target.getBoundingClientRect().top + window.scrollY - 75;
    window.scrollTo({ top: offset, behavior: 'smooth' });
  });
});


/* ---- CONTACT FORM VALIDATION & SUBMISSION ---- */
const form       = document.getElementById('contact-form');
const submitBtn  = document.getElementById('submit-btn');
const successMsg = document.getElementById('form-success');

const fields = {
  name    : { el: document.getElementById('form-name'),    errEl: document.getElementById('name-error') },
  email   : { el: document.getElementById('form-email'),   errEl: document.getElementById('email-error') },
  subject : { el: document.getElementById('form-subject'), errEl: document.getElementById('subject-error') },
  message : { el: document.getElementById('form-message'), errEl: document.getElementById('message-error') },
};

function validateEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

function setError(field, msg) {
  field.el.classList.add('error');
  field.errEl.textContent = msg;
}

function clearError(field) {
  field.el.classList.remove('error');
  field.errEl.textContent = '';
}

// Live validation on blur
Object.values(fields).forEach(field => {
  field.el.addEventListener('blur', () => validateField(field));
  field.el.addEventListener('input', () => {
    if (field.el.classList.contains('error')) validateField(field);
  });
});

function validateField(field) {
  const val = field.el.value.trim();
  if (field.el.id === 'form-email') {
    if (!val)               { setError(field, 'Email is required.'); return false; }
    if (!validateEmail(val)){ setError(field, 'Enter a valid email address.'); return false; }
  } else {
    if (!val) {
      const label = field.el.previousElementSibling?.textContent || 'This field';
      setError(field, `${label} is required.`);
      return false;
    }
  }
  clearError(field);
  return true;
}

function validateAll() {
  return Object.values(fields).reduce((acc, field) => validateField(field) && acc, true);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!validateAll()) return;

  // Simulate sending
  submitBtn.disabled   = true;
  submitBtn.querySelector('.btn-text').textContent = 'Sending…';

  await new Promise(r => setTimeout(r, 1400));

  // Reset
  submitBtn.disabled   = false;
  submitBtn.querySelector('.btn-text').textContent = 'Send Message';
  form.reset();

  // Show success
  successMsg.classList.add('show');
  setTimeout(() => successMsg.classList.remove('show'), 5000);
});


/* ---- SKILL TAG MICRO-ANIMATION on hover ---- */
document.querySelectorAll('.skill-tag').forEach(tag => {
  tag.addEventListener('mouseenter', () => {
    tag.style.setProperty('--scale', '1.08');
  });
  tag.addEventListener('mouseleave', () => {
    tag.style.removeProperty('--scale');
  });
});


/* ---- STAT COUNTER ANIMATION ---- */
const statNums = document.querySelectorAll('.stat-num');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el      = entry.target;
    const raw     = el.textContent.trim();
    const isFloat = raw.includes('.');
    const suffix  = raw.replace(/[\d.]/g, '');   // e.g. '+', '/'
    const target  = parseFloat(raw);
    const duration = 1200;
    const start   = performance.now();

    function tick(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = target * eased;
      el.textContent = (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });

statNums.forEach(el => counterObserver.observe(el));


/* ---- HERO PARALLAX on mouse move (desktop only) ---- */
if (window.matchMedia('(min-width: 768px)').matches) {
  const heroShapes = document.querySelectorAll('.shape');

  document.getElementById('hero').addEventListener('mousemove', (e) => {
    const { innerWidth: W, innerHeight: H } = window;
    const dx = (e.clientX / W - 0.5) * 2;   // -1 to 1
    const dy = (e.clientY / H - 0.5) * 2;

    heroShapes.forEach((shape, idx) => {
      const depth = (idx + 1) * 8;
      shape.style.transform = `translate(${dx * depth}px, ${dy * depth}px)`;
    });
  });
}


/* ---- PROJECT CARD TILT EFFECT (desktop) ---- */
if (window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect  = card.getBoundingClientRect();
      const cx    = rect.left + rect.width  / 2;
      const cy    = rect.top  + rect.height / 2;
      const dx    = (e.clientX - cx) / (rect.width  / 2);   // -1 to 1
      const dy    = (e.clientY - cy) / (rect.height / 2);   // -1 to 1
      card.style.transform = `translateY(-6px) rotateX(${-dy * 4}deg) rotateY(${dx * 4}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}


/* ---- NAVBAR HEIGHT CSS VAR SYNC ---- */
function syncNavHeight() {
  document.documentElement.style.setProperty('--nav-h', navbar.offsetHeight + 'px');
}
syncNavHeight();
window.addEventListener('resize', syncNavHeight, { passive: true });
