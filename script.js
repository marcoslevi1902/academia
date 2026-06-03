// Header scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  nav.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});
nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Counter animation
const stats = document.querySelectorAll('.stat strong[data-count]');
const animateCounter = (el) => {
  const target = parseInt(el.dataset.count, 10);
  const duration = 2000;
  const start = performance.now();
  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString('pt-BR');
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString('pt-BR');
  };
  requestAnimationFrame(update);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);
stats.forEach((s) => counterObserver.observe(s));

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
revealEls.forEach((el) => revealObserver.observe(el));

// Planos toggle mensal/anual
const toggleBtns = document.querySelectorAll('.planos__toggle-btn');
const planos = document.querySelectorAll('.plano');

toggleBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    toggleBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const period = btn.dataset.period;
    planos.forEach((plano) => {
      const value = plano.dataset[period];
      plano.querySelector('.plano__value').textContent = value;
    });
  });
});

// Horários da semana
const schedule = {
  seg: [
    { hora: '06:00', aula: 'Spinning', sala: 'Estúdio A' },
    { hora: '07:00', aula: 'HIIT', sala: 'Box' },
    { hora: '08:00', aula: 'Yoga', sala: 'Estúdio B' },
    { hora: '12:00', aula: 'Funcional', sala: 'Box' },
    { hora: '18:00', aula: 'CrossFit', sala: 'Box' },
    { hora: '19:00', aula: 'Boxing', sala: 'Ring' },
    { hora: '20:00', aula: 'Pilates', sala: 'Estúdio B' },
  ],
  ter: [
    { hora: '06:00', aula: 'Musculação guiada', sala: 'Peso livre' },
    { hora: '07:30', aula: 'Tabata', sala: 'Box' },
    { hora: '18:00', aula: 'Spinning', sala: 'Estúdio A' },
    { hora: '19:00', aula: 'Muay Thai', sala: 'Ring' },
    { hora: '20:00', aula: 'Yoga', sala: 'Estúdio B' },
  ],
  qua: [
    { hora: '06:00', aula: 'CrossFit', sala: 'Box' },
    { hora: '07:00', aula: 'Pilates', sala: 'Estúdio B' },
    { hora: '12:00', aula: 'Spinning', sala: 'Estúdio A' },
    { hora: '18:00', aula: 'HIIT', sala: 'Box' },
    { hora: '19:30', aula: 'Boxing', sala: 'Ring' },
  ],
  qui: [
    { hora: '06:00', aula: 'Yoga', sala: 'Estúdio B' },
    { hora: '07:00', aula: 'Spinning', sala: 'Estúdio A' },
    { hora: '18:00', aula: 'Funcional', sala: 'Box' },
    { hora: '19:00', aula: 'CrossFit', sala: 'Box' },
    { hora: '20:00', aula: 'Pilates', sala: 'Estúdio B' },
  ],
  sex: [
    { hora: '06:00', aula: 'HIIT', sala: 'Box' },
    { hora: '07:00', aula: 'Spinning', sala: 'Estúdio A' },
    { hora: '12:00', aula: 'Yoga', sala: 'Estúdio B' },
    { hora: '17:00', aula: 'CrossFit', sala: 'Box' },
    { hora: '18:30', aula: 'Boxing', sala: 'Ring' },
  ],
  sab: [
    { hora: '08:00', aula: 'CrossFit', sala: 'Box' },
    { hora: '09:00', aula: 'Spinning', sala: 'Estúdio A' },
    { hora: '10:00', aula: 'Yoga', sala: 'Estúdio B' },
    { hora: '11:00', aula: 'Funcional família', sala: 'Box' },
  ],
};

const horariosTable = document.getElementById('horariosTable');
const horariosTabs = document.querySelectorAll('.horarios-tab');

function renderSchedule(day) {
  const classes = schedule[day] || [];
  if (!classes.length) {
    horariosTable.innerHTML = '<p style="color: var(--text-muted); text-align: center;">Sem aulas neste dia.</p>';
    return;
  }
  horariosTable.innerHTML = classes
    .map(
      (c) => `
    <div class="horario-row">
      <span class="hora">${c.hora}</span>
      <span>${c.aula}</span>
      <span class="sala">${c.sala}</span>
    </div>
  `
    )
    .join('');
}

horariosTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    horariosTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    renderSchedule(tab.dataset.day);
  });
});
renderSchedule('seg');

// Depoimentos slider
const track = document.getElementById('depoimentosTrack');
const depPrev = document.getElementById('depPrev');
const depNext = document.getElementById('depNext');
const scrollAmount = 400;

depPrev?.addEventListener('click', () => {
  track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
});
depNext?.addEventListener('click', () => {
  track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
});

// Form submit
const form = document.getElementById('contatoForm');
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('✓ Solicitação enviada! Entraremos em contato em breve.');
  form.reset();
});

// Phone mask simple
const telefoneInput = document.getElementById('telefone');
telefoneInput?.addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 11);
  if (v.length > 6) {
    v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
  } else if (v.length > 2) {
    v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
  } else if (v.length > 0) {
    v = `(${v}`;
  }
  e.target.value = v;
});
