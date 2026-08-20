// ---- Menú móvil ----
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav__links');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('is-open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('is-open'));
  });
}

// ---- Filtro del Blog (blog / proyectos / congresos / prensa / publicaciones / reconocimientos) ----
const entryFilters = document.querySelectorAll('#blog .filter');
const blogEntries = document.querySelectorAll('#blog .entry');
entryFilters.forEach(btn => {
  btn.addEventListener('click', () => {
    entryFilters.forEach(b => b.classList.remove('filter--active'));
    btn.classList.add('filter--active');
    const filter = btn.dataset.filter;
    blogEntries.forEach(entry => {
      const match = filter === 'todos' || entry.dataset.type === filter;
      entry.classList.toggle('is-hidden', !match);
    });
  });
});

// ---- Cross-reference: CV <-> Blog ----
// Al hacer click en un ícono "⤢", además de saltar al ancla, resalta
// brevemente el elemento destino para que quede claro el vínculo.
function highlightTarget(id) {
  const target = document.getElementById(id);
  if (!target) return;
  target.classList.remove('is-linked');
  // fuerza reflow para poder re-disparar la animación si se clickea dos veces
  void target.offsetWidth;
  target.classList.add('is-linked');
  setTimeout(() => target.classList.remove('is-linked'), 1700);
}

document.querySelectorAll('.xref').forEach(link => {
  link.addEventListener('click', () => {
    const targetId = link.dataset.xrefTarget;
    if (targetId) setTimeout(() => highlightTarget(targetId), 300);
  });
});

// Si se entra directo con un #hash (ej. alguien comparte el link a un logro puntual)
window.addEventListener('load', () => {
  if (window.location.hash) {
    const id = window.location.hash.substring(1);
    setTimeout(() => highlightTarget(id), 400);
  }
});

// ---- Renderizado de TeX (KaTeX) ----
// Requiere katex.min.js y auto-render.min.js cargados en el <head>.
window.addEventListener('load', () => {
  if (window.renderMathInElement) {
    renderMathInElement(document.body, {
      delimiters: [
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false },
        { left: "$$", right: "$$", display: true }
      ],
      throwOnError: false
    });
  }
});

// ---- Animación al hacer scroll ----
const revealTargets = document.querySelectorAll('.section, .quote');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealTargets.forEach(el => observer.observe(el));
