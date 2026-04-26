/* ── Hamburger Menü ── */
const navToggle = document.getElementById('navToggle');
const navbar    = document.getElementById('navbar');
const navLinks  = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
  navbar.classList.toggle('is-open');
});

// Menü linkine tıklayınca kapat
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('is-open');
  });
});

// Dışarı tıklayınca kapat
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navbar.classList.remove('is-open');
  }
});

/* ── Aktif Nav Link (scroll takibi) ── */
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

window.addEventListener('scroll', updateActiveNav);
updateActiveNav();

/* ── Fade-up Animasyonu (IntersectionObserver) ── */
const fadeEls = document.querySelectorAll('.fade-up');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Sıralı gecikme
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach((el, i) => {
  el.dataset.delay = (i % 4) * 80; // her 4 elemanda sıfırla
  fadeObserver.observe(el);
});

/* ── Skill Bar Animasyonu ── */
const skillBars = document.querySelectorAll('.skill-bar-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar   = entry.target;
      const width = bar.dataset.width;
      bar.style.width = width + '%';
      skillObserver.unobserve(bar);
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(bar => skillObserver.observe(bar));

/* ── İletişim Formu ── */
function handleSend() {
  const btn = document.getElementById('sendBtn');
  const txt = document.getElementById('btnText');
  const msg = document.getElementById('successMsg');

  // Basit doğrulama
  const inputs = document.querySelectorAll('.cf-input');
  let allFilled = true;
  inputs.forEach(input => {
    if (!input.value.trim()) {
      allFilled = false;
      input.style.borderColor = 'rgba(255,80,80,0.5)';
      setTimeout(() => { input.style.borderColor = ''; }, 2000);
    }
  });

  if (!allFilled) return;

  btn.classList.add('cf-btn--sent');
  txt.textContent = 'Gönderildi ✓';
  btn.disabled = true;
  msg.style.display = 'block';

  setTimeout(() => {
    btn.classList.remove('cf-btn--sent');
    txt.textContent = 'Mesajı Gönder';
    btn.disabled = false;
    msg.style.display = 'none';
    inputs.forEach(input => { input.value = ''; });
  }, 3500);
}

/* ── Smooth scroll (eski tarayıcılar için destek) ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
