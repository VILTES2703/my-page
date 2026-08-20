// =========================================================
// i18n — selector de idioma ES / EN
// =========================================================
// Cómo agregar un texto nuevo al selector de idioma:
// 1. En el HTML, agregá data-i18n="mi.clave" al elemento (o
//    data-i18n-alt="mi.clave" si es el atributo alt de una imagen).
// 2. Acá abajo, agregá "mi.clave": { es: "...", en: "..." }.
// El valor puede incluir HTML (ej. <em>, <a>, <span>) — se inserta
// tal cual con innerHTML, así que las etiquetas anidadas (como los
// íconos ⤢ de cross-reference) se preservan en los dos idiomas.

const translations = {
  "meta.title": {
    es: "Tu Nombre Apellido — Página personal",
    en: "Your Name Surname — Personal page"
  },
  "meta.description": {
    es: "Página personal de Tu Nombre — sobre mí, CV, blog y contacto.",
    en: "Your Name's personal page — about me, CV, blog and contact."
  },

  "nav.about": { es: "Sobre mí", en: "About me" },
  "nav.cv": { es: "CV", en: "CV" },
  "nav.blog": { es: "Blog", en: "Blog" },
  "nav.contact": { es: "Contacto", en: "Contact" },

  "hero.eyebrow": { es: "Tu carrera · Tu universidad · Tu ciudad, país", en: "Your field · Your university · Your city, country" },
  "hero.tagline": { es: "una frase corta que te describa — tu lema o forma de ver tu disciplina", en: "a short line that describes you — your motto or way of seeing your field" },
  "hero.btnWork": { es: "Ver mi trabajo", en: "See my work" },
  "hero.btnContact": { es: "Contacto", en: "Contact" },
  "hero.portraitAlt": { es: "Foto de Tu Nombre", en: "Photo of Your Name" },

  "quote.text": { es: "“Escribí acá una frase, cita o principio que te represente.”", en: "“Write a quote or principle here that represents you.”" },
  "quote.cite": { es: "— Autor de la cita", en: "— Quote author" },

  "about.title": { es: "Sobre <em>mí</em>", en: "About <em>me</em>" },
  "about.p1": { es: "Soy Tu Nombre, [tu profesión/disciplina] en formación, viviendo en [tu ciudad, país]. Contá en 2 o 3 líneas qué estudiás o a qué te dedicás, y en qué proyecto o tema estás enfocado ahora mismo.", en: "I'm Your Name, a [your profession/field] in training, based in [your city, country]. Say in 2–3 lines what you study or do, and what project or topic you're focused on right now." },
  "about.p2": { es: "Contá tu recorrido: de dónde venís, qué te formó, y qué convicción o motor te acompaña hoy.", en: "Tell your story: where you come from, what shaped you, and what drives you today." },
  "about.h1": { es: "Lo que me mueve", en: "What drives me" },
  "about.p3": { es: "Explicá qué te apasiona dentro de tu campo, qué intersecciones te interesan y qué proyectos o experiencias marcaron tu camino hasta ahora.", en: "Explain what excites you about your field, which intersections interest you, and which projects or experiences shaped your path so far." },
  "about.h2": { es: "Docencia / trabajo", en: "Teaching / work" },
  "about.p4": { es: "Si enseñás, trabajás o hacés consultoría, contalo acá: hace cuánto, en qué temas, y qué disfrutás de esa tarea.", en: "If you teach, work, or consult, describe it here: how long, on what topics, and what you enjoy about it." },
  "about.h3": { es: "Intereses &amp; hobbies", en: "Interests &amp; hobbies" },
  "about.chips": { es: "🏔 Hobby uno · 📖 Hobby dos · 🎵 Hobby tres · 🎮 Hobby cuatro · ✍️ Hobby cinco", en: "🏔 Hobby one · 📖 Hobby two · 🎵 Hobby three · 🎮 Hobby four · ✍️ Hobby five" },

  "cv.title": { es: "Currículum Vitae", en: "Curriculum Vitae" },
  "cv.hint": { es: 'Los ítems marcados con <span class="xref-icon" aria-hidden="true">⤢</span> se amplían — con fotos, notas de prensa o el reconocimiento en sí — en <a href="#blog">Blog</a>.', en: 'Items marked with <span class="xref-icon" aria-hidden="true">⤢</span> are expanded — with photos, press clippings, or the award itself — in the <a href="#blog">Blog</a>.' },
  "cv.btnPdf": { es: "↓ Descargar PDF", en: "↓ Download PDF" },
  "cv.groupExperience": { es: "Experiencia", en: "Experience" },
  "cv.groupEducation": { es: "Formación", en: "Education" },
  "cv.groupLangs": { es: "Idiomas &amp; herramientas", en: "Languages &amp; tools" },
  "cv.groupProfiles": { es: "Perfiles", en: "Profiles" },

  "cv.exp1.title": { es: "Puesto o rol", en: "Role or position" },
  "cv.exp1.org": { es: "Institución · Ciudad, país", en: "Institution · City, country" },
  "cv.exp1.desc": { es: "Descripción breve de la tarea, tesis o proyecto que estás realizando.", en: "Brief description of the task, thesis, or project you're working on." },

  "cv.exp2.title": { es: 'Participación en congreso\n          <a href="#blog-congreso-1" class="xref" data-xref-target="blog-congreso-1" title="Ver en Blog">⤢</a>', en: 'Conference participation\n          <a href="#blog-congreso-1" class="xref" data-xref-target="blog-congreso-1" title="See in Blog">⤢</a>' },
  "cv.exp2.org": { es: "Nombre del congreso · Ciudad", en: "Conference name · City" },
  "cv.exp2.desc": { es: "Exposición de resultados preliminares — ver la crónica completa, con fotos, en el Blog.", en: "Presentation of preliminary results — see the full story, with photos, in the Blog." },

  "cv.beca.title": { es: 'Nombre de la beca o programa\n          <a href="#blog-reconocimiento-1" class="xref" data-xref-target="blog-reconocimiento-1" title="Ver en Blog">⤢</a>', en: 'Name of the grant or program\n          <a href="#blog-reconocimiento-1" class="xref" data-xref-target="blog-reconocimiento-1" title="See in Blog">⤢</a>' },
  "cv.beca.org": { es: "Institución otorgante · Ciudad", en: "Awarding institution · City" },
  "cv.beca.desc": { es: "Breve descripción del programa o beca.", en: "Brief description of the program or grant." },

  "cv.form1.date": { es: "Esperada 2026", en: "Expected 2026" },
  "cv.form1.title": { es: "Nombre de la carrera", en: "Degree name" },
  "cv.form1.org": { es: "Universidad · Ciudad", en: "University · City" },

  "cv.tag.es": { es: "Español", en: "Spanish" },
  "cv.tag.en": { es: "Inglés", en: "English" },

  "blog.title": { es: "Blog &amp; trayectoria", en: "Blog &amp; journey" },
  "blog.hint": { es: 'Un solo lugar para todo: posteos, proyectos, congresos, prensa, publicaciones y reconocimientos. Los ítems marcados con <span class="xref-icon" aria-hidden="true">⤢</span> están conectados con un renglón puntual del <a href="#cv">CV</a>.', en: 'One place for everything: posts, projects, conferences, press, publications, and awards. Items marked with <span class="xref-icon" aria-hidden="true">⤢</span> are connected to a specific line in the <a href="#cv">CV</a>.' },

  "filter.all": { es: "Todos", en: "All" },
  "filter.blog": { es: "Blog", en: "Blog" },
  "filter.projects": { es: "Proyectos", en: "Projects" },
  "filter.conferences": { es: "Congresos", en: "Conferences" },
  "filter.press": { es: "Prensa", en: "Press" },
  "filter.publications": { es: "Publicaciones", en: "Publications" },
  "filter.awards": { es: "Reconocimientos", en: "Awards" },

  "entry.congreso1.alt": { es: "Foto en el congreso", en: "Photo at the conference" },
  "entry.congreso1.title": { es: "Nombre del congreso", en: "Conference name" },
  "entry.congreso1.body": { es: "Contá cómo fue la experiencia: qué presentaste, con quién, qué preguntas te hicieron, qué aprendiste. Es el lugar para expandir lo que en el CV es solo una línea.", en: "Tell the story: what you presented, with whom, what questions came up, what you learned. This is the place to expand on what's just one line in the CV." },

  "entry.reconocimiento1.title": { es: "Nombre de la beca o distinción", en: "Name of the grant or award" },
  "entry.reconocimiento1.body": { es: "Contá en qué consistió, quién la otorgó, cómo fue el proceso para conseguirla y qué significó para tu formación.", en: "Describe what it involved, who awarded it, what the process was like, and what it meant for your training." },

  "entry.proyecto1.title": { es: "Nombre del proyecto uno", en: "Project one name" },
  "entry.proyecto1.body": { es: "Descripción: qué problema resuelve, con qué herramientas, y tu rol en él.", en: "Description: what problem it solves, what tools it uses, and your role in it." },
  "entry.proyecto2.title": { es: "Nombre del proyecto dos", en: "Project two name" },
  "entry.proyecto2.body": { es: "Descripción: qué problema resuelve, con qué herramientas, y tu rol en él.", en: "Description: what problem it solves, what tools it uses, and your role in it." },

  "press.outlet1": { es: "Nombre del diario local", en: "Local newspaper name" },
  "press.date1": { es: "Marzo 2026", en: "March 2026" },
  "press.desc1": { es: "Una línea sobre la nota: de qué trató o por qué te entrevistaron.", en: "One line about the piece: what it covered or why you were interviewed." },
  "press.link1": { es: "Leer la nota ↗", en: "Read the article ↗" },

  "pub.title1": { es: 'Título del trabajo: una cota para <span class="tex">\\(\\int_0^1 f(x)\\,dx\\)</span>', en: 'Paper title: a bound for <span class="tex">\\(\\int_0^1 f(x)\\,dx\\)</span>' },
  "pub.venue1": { es: "Revista o congreso · 2025", en: "Journal or conference · 2025" },
  "pub.abstract1": { es: 'Resumen breve. Podés escribir fórmulas en línea como <span class="tex">\\(\\nabla \\cdot \\mathbf{E} = \\rho/\\varepsilon_0\\)</span>, o en bloque:', en: 'Brief abstract. You can write inline formulas like <span class="tex">\\(\\nabla \\cdot \\mathbf{E} = \\rho/\\varepsilon_0\\)</span>, or as a block:' },
  "pub.link1": { es: "Ver publicación ↗", en: "View publication ↗" },

  "blog.readMore": { es: "Leer más →", en: "Read more →" },
  "blog.post1.date": { es: "Marzo 2026", en: "March 2026" },
  "blog.post1.title": { es: "Título del primer posteo", en: "First post title" },
  "blog.post1.desc": { es: "Un resumen breve sobre este posteo del blog.", en: "A brief summary of this blog post." },
  "blog.post2.date": { es: "Febrero 2026", en: "February 2026" },
  "blog.post2.title": { es: "Título del segundo posteo", en: "Second post title" },
  "blog.post2.desc": { es: "Un resumen breve sobre este posteo del blog.", en: "A brief summary of this blog post." },

  "projects.viewRepo": { es: "Ver repositorio ↗", en: "View repository ↗" },

  "contact.title": { es: "Hablemos.", en: "Let's talk." },
  "contact.p": { es: "¿Tenés una pregunta, una idea para colaborar, o simplemente querés charlar? Escribime.", en: "Have a question, an idea to collaborate, or just want to chat? Write to me." },

  "footer.copyright": { es: "© 2026 · Tu ciudad, país", en: "© 2026 · Your city, country" },

  "common.tag": { es: "Etiqueta", en: "Tag" }
};

const LANG_STORAGE_KEY = "site-lang";

function applyLanguage(lang) {
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const entry = translations[key];
    if (entry && entry[lang] !== undefined) {
      el.innerHTML = entry[lang];
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach(el => {
    const key = el.getAttribute("data-i18n-alt");
    const entry = translations[key];
    if (entry && entry[lang] !== undefined) {
      el.setAttribute("alt", entry[lang]);
    }
  });

  document.querySelectorAll("[data-i18n-content]").forEach(el => {
    const key = el.getAttribute("data-i18n-content");
    const entry = translations[key];
    if (entry && entry[lang] !== undefined) {
      el.setAttribute("content", entry[lang]);
    }
  });

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("lang-btn--active", btn.dataset.lang === lang);
  });

  localStorage.setItem(LANG_STORAGE_KEY, lang);

  // El cambio de idioma reescribe el innerHTML de los bloques con TeX,
  // así que hay que volver a pedirle a KaTeX que los renderice.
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
}

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

// Idioma inicial: el que haya guardado el usuario, o español por defecto.
const savedLang = localStorage.getItem(LANG_STORAGE_KEY) || "es";
applyLanguage(savedLang);
