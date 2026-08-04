// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ===== MOBILE DRAWER =====
const hamburger     = document.getElementById('hamburger');
const mobileDrawer  = document.getElementById('mobileDrawer');
const drawerClose   = document.getElementById('drawerClose');
const drawerOverlay = document.getElementById('drawerOverlay');

function openDrawer() {
  mobileDrawer.classList.add('open');
  drawerOverlay.classList.add('show');
  hamburger.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeDrawer() {
  mobileDrawer.classList.remove('open');
  drawerOverlay.classList.remove('show');
  hamburger.classList.remove('open');
  document.body.style.overflow = '';
}
if (hamburger) hamburger.addEventListener('click', openDrawer);
if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);
document.querySelectorAll('.mobile-drawer nav a').forEach(a => a.addEventListener('click', closeDrawer));

// ===== ACTIVE NAV LINK (scroll spy) =====
const allSections = document.querySelectorAll('section[id]');
const navLinks    = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  const scrollY = window.scrollY + 120;
  let current = '';
  allSections.forEach(sec => {
    if (scrollY >= sec.offsetTop) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}
window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

// ===== TYPED TEXT =====
const roles = [
  'Computer Science Engineer',
  'SAP ABAP Developer',
  'GenAI & Web Dev Intern',
  'Python Developer',
  'SQL & Database Retrieval',
];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById('typedText');

function type() {
  if (!typedEl) return;
  const current = roles[roleIndex];
  typedEl.textContent = isDeleting
    ? current.substring(0, charIndex--)
    : current.substring(0, charIndex++);

  let delay = isDeleting ? 55 : 95;
  if (!isDeleting && charIndex === current.length + 1) {
    delay = 2000; isDeleting = true;
  } else if (isDeleting && charIndex === -1) {
    isDeleting = false; charIndex = 0;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }
  setTimeout(type, delay);
}
type();

// ===== SKILL BAR ANIMATION =====
document.querySelectorAll('.skill-fill').forEach(fill => {
  const w = fill.style.width;
  fill.setAttribute('data-w', w);
  fill.style.width = '0';
});
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(fill => {
        fill.style.width = fill.getAttribute('data-w');
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.skills-bars').forEach(el => skillObserver.observe(el));

// ===== FADE-UP ANIMATIONS =====
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.07, rootMargin: '0px 0px -36px 0px' });

document.querySelectorAll(
  '.service-card, .exp-card, .proj-card, .edu-card, .cert-card, .contact-item, .about-card'
).forEach(el => {
  el.classList.add('fade-up');
  fadeObserver.observe(el);
});

// ===== CONTACT FORM + SUCCESS POPUP =====
const form = document.getElementById('contactForm');
const popupOverlay = document.getElementById('popupOverlay');
const popupClose   = document.getElementById('popupClose');

function showPopup() {
  popupOverlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function hidePopup() {
  popupOverlay.classList.remove('show');
  document.body.style.overflow = '';
}

if (form) {
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    try {
      const data = new FormData(form);
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });
      if (response.ok) {
        form.reset();
        showPopup();
      } else {
        btn.innerHTML = '<i class="fas fa-exclamation-circle"></i> Failed. Try again.';
        btn.style.background = '#ef4444';
        setTimeout(() => {
          btn.innerHTML = original;
          btn.style.background = '';
          btn.disabled = false;
        }, 3000);
        return;
      }
    } catch {
      btn.innerHTML = '<i class="fas fa-exclamation-circle"></i> Network error.';
      btn.style.background = '#ef4444';
      setTimeout(() => {
        btn.innerHTML = original;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
      return;
    }

    btn.innerHTML = original;
    btn.disabled = false;
  });
}

if (popupClose)   popupClose.addEventListener('click', hidePopup);
if (popupOverlay) popupOverlay.addEventListener('click', function(e) {
  if (e.target === popupOverlay) hidePopup();
});

// ===== FOOTER YEAR =====
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
