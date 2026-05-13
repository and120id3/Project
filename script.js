/* ===== PORTFOLIO JAVASCRIPT ===== */

// ── Navbar scroll effect ──────────────────────────────────────────────────────
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Navbar glass effect
  navbar.classList.toggle('scrolled', scrollY > 50);

  // Back-to-top button
  backToTop.classList.toggle('visible', scrollY > 400);

  // Active nav link based on section in view
  updateActiveNavLink();
});

// ── Mobile hamburger menu ─────────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }
});

// ── Active nav link tracking ──────────────────────────────────────────────────
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < bottom) {
      navLinkEls.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

// ── Typewriter effect ─────────────────────────────────────────────────────────
const roles = [
  'beautiful UIs.',
  'scalable APIs.',
  'fast web apps.',
  'open-source tools.',
  'great experiences.',
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const roleTextEl = document.getElementById('role-text');

function typeWriter() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    roleTextEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    roleTextEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === currentRole.length) {
    delay = 2000; // Pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }

  setTimeout(typeWriter, delay);
}

// Start typewriter after hero animation
setTimeout(typeWriter, 1400);

// ── Scroll reveal animations ──────────────────────────────────────────────────
function addRevealClasses() {
  const targets = [
    '.section-header',
    '.about-text',
    '.about-cards',
    '.skill-category',
    '.proficiency-bars',
    '.project-card',
    '.contact-info',
    '.contact-form',
    '.info-card',
  ];

  targets.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${i * 0.08}s`;
    });
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

function observeRevealElements() {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

addRevealClasses();
observeRevealElements();

// ── Animated stat counters ────────────────────────────────────────────────────
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);

  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-number').forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        animateCounter(el, target);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.about-stats');
if (statsSection) statsObserver.observe(statsSection);

// ── Skill bar animations ──────────────────────────────────────────────────────
const barsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach(bar => {
        const width = bar.dataset.width;
        setTimeout(() => { bar.style.width = `${width}%`; }, 200);
      });
      barsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const proficiencySection = document.querySelector('.proficiency-bars');
if (proficiencySection) barsObserver.observe(proficiencySection);

// ── Project filter ────────────────────────────────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      const category = card.dataset.category;
      const show = filter === 'all' || category === filter;

      if (show) {
        card.classList.remove('hidden');
        // Trigger re-animation
        card.style.animation = 'none';
        card.offsetHeight; // reflow
        card.style.animation = '';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ── Contact form validation & submission ──────────────────────────────────────
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const formSuccess = document.getElementById('form-success');

function validateField(id, errorId, validator, message) {
  const field = document.getElementById(id);
  const error = document.getElementById(errorId);
  const value = field.value.trim();

  if (!validator(value)) {
    field.classList.add('error');
    error.textContent = message;
    return false;
  } else {
    field.classList.remove('error');
    error.textContent = '';
    return true;
  }
}

function validateForm() {
  const nameOk = validateField('name', 'name-error',
    v => v.length >= 2, 'Please enter your name (at least 2 characters).');

  const emailOk = validateField('email', 'email-error',
    v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Please enter a valid email address.');

  const subjectOk = validateField('subject', 'subject-error',
    v => v.length >= 3, 'Please enter a subject (at least 3 characters).');

  const messageOk = validateField('message', 'message-error',
    v => v.length >= 10, 'Please enter a message (at least 10 characters).');

  return nameOk && emailOk && subjectOk && messageOk;
}

// Live validation on blur
['name', 'email', 'subject', 'message'].forEach(id => {
  const field = document.getElementById(id);
  field.addEventListener('blur', () => {
    const errorId = `${id}-error`;
    if (id === 'name') validateField(id, errorId, v => v.length >= 2, 'Please enter your name (at least 2 characters).');
    if (id === 'email') validateField(id, errorId, v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Please enter a valid email address.');
    if (id === 'subject') validateField(id, errorId, v => v.length >= 3, 'Please enter a subject (at least 3 characters).');
    if (id === 'message') validateField(id, errorId, v => v.length >= 10, 'Please enter a message (at least 10 characters).');
  });

  // Clear error on input
  field.addEventListener('input', () => {
    field.classList.remove('error');
    document.getElementById(`${id}-error`).textContent = '';
  });
});

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  // Simulate sending
  const btnText = submitBtn.querySelector('.btn-text');
  const btnLoader = submitBtn.querySelector('.btn-loader');

  submitBtn.disabled = true;
  btnText.hidden = true;
  btnLoader.hidden = false;

  setTimeout(() => {
    submitBtn.disabled = false;
    btnText.hidden = false;
    btnLoader.hidden = true;
    formSuccess.hidden = false;
    contactForm.reset();

    setTimeout(() => { formSuccess.hidden = true; }, 5000);
  }, 1800);
});

// ── Back to top ───────────────────────────────────────────────────────────────
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Smooth scroll for anchor links ───────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ── Skill tag hover ripple ────────────────────────────────────────────────────
document.querySelectorAll('.skill-tag').forEach(tag => {
  tag.addEventListener('mouseenter', function () {
    this.style.transform = 'scale(1.05)';
  });
  tag.addEventListener('mouseleave', function () {
    this.style.transform = 'scale(1)';
  });
});

// ── Cursor glow effect (desktop only) ────────────────────────────────────────
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  });
}

// ── Init ──────────────────────────────────────────────────────────────────────
updateActiveNavLink();
