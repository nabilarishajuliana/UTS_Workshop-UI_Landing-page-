// ══════════════════════════════════════
// 01 NAVBAR — tambah class scrolled saat scroll
// ══════════════════════════════════════
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});


// ══════════════════════════════════════
// 02 HAMBURGER — buka/tutup mobile menu
// ══════════════════════════════════════
const hamburger = document.getElementById('hamburger');

hamburger.addEventListener('click', () => {
  navbar.classList.toggle('open');
});

// Tutup menu kalau link diklik (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('open');
  });
});

// Tutup menu kalau btn-signup diklik
document.querySelector('.btn-signup')?.addEventListener('click', () => {
  navbar.classList.remove('open');
});


// ══════════════════════════════════════
// 03 SMOOTH SCROLL — untuk anchor link (#section-id)
// ══════════════════════════════════════
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    const target = document.querySelector(targetId);

    if (target) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  });
});


// ══════════════════════════════════════
// 04 SLIDE-IN — Feature Quote Left
// Teks slide dari kiri, cards slide dari kanan
// ══════════════════════════════════════
const slideObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('slide-in');
      slideObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.feature-left-text, .stacked-cards').forEach(el => {
  slideObserver.observe(el);
});


// ══════════════════════════════════════
// 05 SCROLL REVEAL — elemen fade-in saat masuk viewport
// ══════════════════════════════════════
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

const revealEls = document.querySelectorAll(
  '.testimonial-quote, .fsr-right, .post-card, #cta-form h2, .footer-nav, .fsr-left'
);

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  observer.observe(el);
});

// Stagger animasi tiap post-card
document.querySelectorAll('.post-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.1}s`;
});