// Nav scroll effect
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// Mobile burger
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav__links');

burger.addEventListener('click', () => {
  const isOpen = navLinks.classList.contains('nav--open');
  navLinks.classList.toggle('nav--open', !isOpen);
});

// Cerrar menú al hacer click en un link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('nav--open'));
});

// Countdown — próximo evento 20 Jun 2026 22:00
const cdDias  = document.getElementById('cd-dias');
const cdHoras = document.getElementById('cd-horas');
const cdMin   = document.getElementById('cd-min');
const cdSeg   = document.getElementById('cd-seg');

if (cdDias) {
  const eventDate = new Date('2026-06-20T22:00:00');

  function updateCountdown() {
    const diff = eventDate - new Date();
    if (diff <= 0) {
      [cdDias, cdHoras, cdMin, cdSeg].forEach(el => el.textContent = '00');
      return;
    }
    cdDias.textContent  = String(Math.floor(diff / 86400000)).padStart(2, '0');
    cdHoras.textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
    cdMin.textContent   = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    cdSeg.textContent   = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// Selector de paquete VIP
const pkgOptions = document.querySelectorAll('.pkg-option');
const pkgNote    = document.getElementById('pkgNote');
const pkgInput   = document.getElementById('paquete');

if (pkgOptions.length) {
  const bebidasGroup = document.getElementById('bebidasGroup');

  function selectPkg(btn) {
    pkgOptions.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const min  = btn.dataset.min;
    const name = btn.querySelector('.pkg-option__name').textContent;
    pkgInput.value = name;
    if (min) {
      pkgNote.textContent = min;
      pkgNote.style.display = 'block';
      if (bebidasGroup) bebidasGroup.style.display = 'block';
    } else {
      pkgNote.style.display = 'none';
      if (bebidasGroup) bebidasGroup.style.display = 'none';
    }
  }

  pkgOptions.forEach(btn => btn.addEventListener('click', () => selectPkg(btn)));

  // Auto-seleccionar si viene de vip.html con ?paquete=
  const urlPkg = new URLSearchParams(window.location.search).get('paquete');
  if (urlPkg) {
    const match = [...pkgOptions].find(b => b.dataset.pkg === urlPkg);
    if (match) {
      selectPkg(match);
      match.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
}

// Formulario de reserva
const reservaForm = document.getElementById('reservaForm');
if (reservaForm) {
  reservaForm.addEventListener('submit', function (e) {
    e.preventDefault();
    this.style.display = 'none';
    document.getElementById('formSuccess').classList.add('visible');
  });
}

// Filtros del menú
document.querySelectorAll('.menu-filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.menu-filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    document.querySelectorAll('.menu-section').forEach(section => {
      if (filter === 'all' || section.dataset.category === filter) {
        section.classList.remove('hidden');
      } else {
        section.classList.add('hidden');
      }
    });
  });
});

// Scroll-in animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .event, .gf-item, .gsh, .policy, .dresscode__col, .ubicacion__item, .section__title, .section__label, .cta-banner__inner').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
