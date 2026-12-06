/* ==========================================================================
  CONFIGURACIÓN: EDITA AQUÍ VUESTRAS FOTOS Y TEXTOS DE LAS CARTAS
   ========================================================================== */
const CONFIGURACION = {
  fechaAniversario: '2025-12-08',

  // Recuerdos que van apareciendo en la línea del tiempo al hacer scroll.
  // Cada elemento puede incluir una foto o una carta interactiva junto al texto.
  historia: [
    {
      fecha: '08 · 12 · 2025',
      titulo: 'El día que te pedí ser mi novia',
      texto:
        'No sabes lo nervioso que estaba cuando te escribí esto, pero ahora lo recuerdo y no me arrepiento de nada. Te amo mi niña preciosa ❤️❤️❤️🫶🫶',
      tipoExtra: 'foto',
      extra: {
        imagen: 'fotos/foto0.jpg',
        etiquetaPlaceholder: 'Foto · Cuando te pedí ser mi novia',
        pistaPlaceholder: 'Guarda tu imagen en fotos/foto0.jpg',
        pie: 'El día que empezó todo ♥',
        fecha: '08 dic 2025',
      },
    },
    {
      fecha: '19 · 12 · 2025',
      titulo: 'Nuestro primer recuerdo juntitos',
      texto:
        'Aún recuerdo este dia como si fuera ayer, los dos con verguenza de pedirle al otro sacarnos nuestras primeras fotos juntos. Te amo ❤️❤️🫶🫶🫶',
      tipoExtra: 'foto',
      extra: {
        imagen: 'fotos/foto1.jpg',
        etiquetaPlaceholder: 'Foto 1 · Nuestro comienzo',
        pistaPlaceholder: 'Guarda tu imagen en fotos/foto1.jpg',
        pie: 'El principio de nuestra historia',
        fecha: '19 dic 2025',
      },
    },
    {
      fecha: 'Cartita de amor',
      titulo: 'Una pequeña carta expresando mi amor por ti',
      texto:
        'Espero que te guste mi vida',
      tipoExtra: 'carta',
      cartaId: 'carta-inicio',
    },
    {
      fecha: 'Un detalle para ti',
      titulo: 'El regalo que te he hecho',
      texto:
        'Se que parece que no es mucho, pero le he puesto todo mi amor a este regalo y me ha costado un poco conseguirlo. Espero que te guste mi vida',
      tipoExtra: 'foto',
      extra: {
        imagen: 'fotos/regalo.jpg',
        etiquetaPlaceholder: 'Foto · Tu regalo',
        pistaPlaceholder: 'Guarda tu imagen en fotos/regalo.jpg',
        pie: 'Hecho con todo mi amor para ti ♥',
        fecha: '08 · 12 · 2026',
      },
    },
    {
      fecha: '08 · 12 · 2026',
      titulo: 'Feliz aniversario mi amor',
      texto:
        'Una cartita para celebrar el primer año de muchos, Te amo ❤️❤️',
      tipoExtra: 'carta',
      cartaId: 'carta-aniversario',
    },
  ],

  // Galería de fotos tipo Polaroid (pon tus archivos en la carpeta "fotos/")
  fotos: [
    {
      imagen: 'fotos/foto1.jpg',
      etiquetaPlaceholder: 'Foto 1',
      pistaPlaceholder: 'fotos/foto1.jpg',
      fecha: '08 · 12 · 2025',
      pie: 'Nuestra primera foto especial',
    },
    {
      imagen: 'fotos/foto2.jpg',
      etiquetaPlaceholder: 'Foto 2',
      pistaPlaceholder: 'fotos/foto2.jpg',
      fecha: '😍😍😍😍',
      pie: 'Simplemente BOFF',
    },
    {
      imagen: 'fotos/foto3.jpg',
      etiquetaPlaceholder: 'Foto 3',
      pistaPlaceholder: 'fotos/foto3.jpg',
      fecha: 'Ese pelo 😍😍😍😍😍😍😍😍😍',
      pie: 'Me encanta',
    },
    {
      imagen: 'fotos/foto4.jpg',
      etiquetaPlaceholder: 'Foto 4',
      pistaPlaceholder: 'fotos/foto4.jpg',
      fecha: '8oaifg87liwhdl8ydhwaiosh',
      pie: 'De verdad que no puedo 😍😍😍😍😍😍😍😍😍😍(De mis fotos favoritas) ',
    },
    {
      imagen: 'fotos/foto5.jpg',
      etiquetaPlaceholder: 'Foto 5',
      pistaPlaceholder: 'fotos/foto5.jpg',
      fecha: 'Mi foto favorita juntos',
      pie: 'Me encanta todo de esta foto, tu pelo, tu sonrisa, tu lengua, esos ojitos preciosos que tienes.',
    },
    {
      imagen: 'fotos/foto6.jpg',
      etiquetaPlaceholder: 'Foto 6',
      pistaPlaceholder: 'fotos/foto6.jpg',
      fecha: 'JIJIJIJi',
      pie: 'La primera foto tuya que me pasaste y una de las que mas me gusta, esa carita preciosa que tienes, ese pelo, esos ojitos. Me encanta 🥰🥰',
    },
  ],

  // Cartas interactivas (sustituye "parrafos" por los textos escritos por ti)
  cartas: [
    {
      id: 'carta-inicio',
      etiqueta: 'Carta I · Para recordar',
      titulo: 'Desde aquel 8 de diciembre',
      firma: 'Con todo mi cariño, siempre tuyo',
      parrafos: [
        'Desde que somos novios, soy el hombre más feliz del mundo. No existen palabras suficientes para expresar todo lo que siento por ti ni para explicar lo mucho que significas para mí. Cada día que pasa me doy cuenta de la suerte que tengo de tenerte a mi lado y de lo especial que eres para mí.',
        'Gracias por hacer que mi vida vaya a mejor desde que estoy contigo. Gracias por cada sonrisa, cada momento, cada abrazo y cada pequeño detalle que hace que mis días sean mucho mejores. No sabes lo feliz que me hace poder decir que soy tu novio, poder compartir mi vida contigo y saber que tengo a una persona tan maravillosa a mi lado.',
        'Quiero que sepas que voy a hacer todo lo posible para verte feliz, para cuidarte, apoyarte y demostrarte cada día lo importante que eres para mí. Quiero seguir creando recuerdos contigo, vivir muchísimas experiencias juntos y que esto que tenemos siga creciendo cada día más.',
        'Te amo, te quiero, te aprecio y nunca dejaré de hacerlo. No importa cuánto tiempo pase, siempre voy a estar agradecido por haberte encontrado. Eres lo mejor que me ha pasado nunca y no cambiaría por nada del mundo todo lo que estamos viviendo juntos.',
        'Te amo muchísimo, mi amor. 🫶🫶🫶',
      ],
    },
    {
      id: 'carta-detalles',
      etiqueta: 'Carta II · Pequeñas cosas',
      titulo: 'Lo que más me gusta de ti',
      firma: 'Tu fan número uno jejeje ♥',
      parrafos: [
        'Adoro tu forma de reir, la manera en la que me miras, cuando te pones nerviosa al decirte cosas bonitas, adoro esos ojitos preciosos cuando me miras. Amo tu voz, tu cara, tu cuerpo y todo de ti.',
        'Me haces sentirme querido y me encanta, cada vez que te veo siento algo en mi cuerpo que no puedo explicar, un amor tan intenso que nunca dejaré de sentir. Amo cuando me dices cosas bonitas, cuando me dices lo guapo que soy, o simplemente me dices algo sobre mi cuerpo o sobre mi y me haces sentirme mejor conmigo mismo.',
        'No sabes lo mucho que me has ayudado llamandome guapo, mono, precioso, hermoso todos los dias ni lo agradecido que estoy contigo por ello mi vida. Gracias por ser como eres y nunca cambies',
        'Te quiero, te amo, te adoro y nunca te dejaré de querer mi nila preciosa, mi princesa, mi vida, mi todo y sobre todo, Mi Amor ❤️❤️❤️❤️🫶🫶🫶🫶🫶',
      ],
    },
    {
      id: 'carta-aniversario',
      etiqueta: 'Carta III · Nuestro aniversario',
      titulo: 'Por todo lo que viene',
      firma: 'Te quiero muchísimo ♥',
      parrafos: [
        'Feliz aniversario, mi amor. Gracias por cada abrazo, cada aventura, cada sonrisa y por hacer que desde el 08/12/2025 todo sea mucho más bonito contigo. Desde que llegaste a mi vida, cada momento tiene algo especial y no puedo estar más feliz de compartirlo contigo.',
        'Ojalá sigamos sumando fotos, viajes, tardes tranquilas, cartas y muchísimos recuerdos juntos durante muchísimo tiempo más. Que este sea solo uno de los muchísimos aniversarios que nos quedan por celebrar. Te amo muchísimo, mi vida. ❤️',
      ],
    },
  ],
};

/* ==========================================================================
   ICONOS SVG REUTILIZABLES
   ========================================================================== */
const SVG_NS = 'http://www.w3.org/2000/svg';

function createSvgIcon(pathD, size = 18, stroke = false) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('aria-hidden', 'true');

  if (stroke) {
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
  } else {
    svg.setAttribute('fill', 'currentColor');
  }

  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', pathD);
  svg.appendChild(path);
  return svg;
}

const HEART_PATH =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';
const CAMERA_PATH =
  'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z';

/* ==========================================================================
   COMPONENTES DE FOTOS Y CARTAS
   ========================================================================== */
function createPhotoMedia(photoData, isLandscape = false, onPhotoLoad = null) {
  const media = document.createElement('div');
  media.className = isLandscape
    ? 'polaroid__media polaroid__media--landscape'
    : 'polaroid__media';

  const placeholder = document.createElement('div');
  placeholder.className = 'photo-placeholder';

  const iconWrap = document.createElement('div');
  iconWrap.className = 'photo-placeholder__icon';
  iconWrap.appendChild(createSvgIcon(CAMERA_PATH, 24, true));

  const label = document.createElement('p');
  label.className = 'photo-placeholder__label';
  label.textContent = photoData.etiquetaPlaceholder || 'Vuestra foto aquí';

  const hint = document.createElement('p');
  hint.className = 'photo-placeholder__hint';
  hint.textContent = photoData.pistaPlaceholder || photoData.imagen;

  placeholder.append(iconWrap, label, hint);
  media.appendChild(placeholder);

  if (photoData.imagen) {
    const img = document.createElement('img');
    img.className = 'polaroid__img';
    img.alt = photoData.pie || 'Recuerdo nuestro';
    img.style.opacity = '0';

    const baseWithoutExt = photoData.imagen.replace(/\.[^/.]+$/, '');
    const candidates = [
      photoData.imagen,
      `${baseWithoutExt}.jpeg`,
      `${baseWithoutExt}.png`,
      `${baseWithoutExt}.webp`,
      `${baseWithoutExt}.jpg.jpeg`,
      `${baseWithoutExt}.jpg.jpg`,
    ];
    const uniqueCandidates = [...new Set(candidates)];
    let candidateIndex = 0;

    img.addEventListener('load', () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        const ratio = img.naturalWidth / img.naturalHeight;
        const clamped = Math.min(Math.max(ratio, 0.56), 1.85);
        media.style.aspectRatio =
          ratio === clamped ? `${img.naturalWidth} / ${img.naturalHeight}` : String(clamped);
      }
      img.style.opacity = '1';
      placeholder.style.display = 'none';
      if (typeof onPhotoLoad === 'function') {
        onPhotoLoad(img);
      }
    });

    img.addEventListener('error', () => {
      candidateIndex += 1;
      if (candidateIndex < uniqueCandidates.length) {
        img.src = uniqueCandidates[candidateIndex];
      } else {
        img.remove();
      }
    });

    img.src = uniqueCandidates[0];
    media.appendChild(img);
  }

  return media;
}

function createPolaroidCard(photoData, index, isLandscape = false) {
  const button = document.createElement('button');
  button.type = 'button';
  const tiltClass = index % 2 === 0 ? 'polaroid--tilt-left' : 'polaroid--tilt-right';
  button.className = `polaroid ${tiltClass}`;

  const media = createPhotoMedia(photoData, isLandscape);

  const caption = document.createElement('div');
  caption.className = 'polaroid__caption';

  const date = document.createElement('span');
  date.className = 'polaroid__date';
  date.textContent = photoData.fecha || '';

  const title = document.createElement('p');
  title.className = 'polaroid__title';
  title.textContent = photoData.pie || '';

  caption.append(date, title);
  button.append(media, caption);

  button.addEventListener('click', () => openPhotoModal(photoData));
  return button;
}

const openedLetters = new Set();
const letterButtonsById = new Map();

function createEnvelopeCard(letter) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'envelope-card';
  button.dataset.letterId = letter.id;

  const envelope = document.createElement('div');
  envelope.className = 'envelope';

  const flap = document.createElement('div');
  flap.className = 'envelope__flap';

  const seal = document.createElement('div');
  seal.className = 'envelope__seal';
  seal.appendChild(createSvgIcon(HEART_PATH, 20));

  const peek = document.createElement('div');
  peek.className = 'envelope__peek';

  const tag = document.createElement('span');
  tag.className = 'envelope__tag';
  tag.textContent = letter.etiqueta;

  const title = document.createElement('h3');
  title.className = 'envelope__title';
  title.textContent = letter.titulo;

  const cta = document.createElement('span');
  cta.className = 'envelope__cta';
  cta.textContent = 'Toca para abrir carta →';

  peek.append(tag, title, cta);
  envelope.append(flap, seal, peek);
  button.appendChild(envelope);

  if (!letterButtonsById.has(letter.id)) {
    letterButtonsById.set(letter.id, []);
  }
  letterButtonsById.get(letter.id).push(button);

  button.addEventListener('click', () => triggerEnvelopeOpen(button, letter));
  return button;
}

/* ==========================================================================
   RENDERIZADO DE SECCIONES
   ========================================================================== */
function renderTimeline() {
  const container = document.getElementById('timeline-container');
  const lettersById = new Map(CONFIGURACION.cartas.map((c) => [c.id, c]));

  CONFIGURACION.historia.forEach((item, index) => {
    const row = document.createElement('article');
    row.className = 'timeline-item scroll-reveal';

    const leftSlot = document.createElement('div');
    leftSlot.className = 'timeline-item__slot timeline-item__slot--left';

    const marker = document.createElement('div');
    marker.className = 'timeline-item__marker';
    marker.appendChild(createSvgIcon(HEART_PATH, 18));

    const rightSlot = document.createElement('div');
    rightSlot.className = 'timeline-item__slot timeline-item__slot--right';

    const note = document.createElement('div');
    note.className = 'story-note';

    const noteDate = document.createElement('span');
    noteDate.className = 'story-note__date';
    noteDate.textContent = item.fecha;

    const noteTitle = document.createElement('h3');
    noteTitle.className = 'story-note__title';
    noteTitle.textContent = item.titulo;

    const noteText = document.createElement('p');
    noteText.className = 'story-note__text';
    noteText.textContent = item.texto;

    note.append(noteDate, noteTitle, noteText);

    let extraNode = null;
    if (item.tipoExtra === 'foto' && item.extra) {
      extraNode = createPolaroidCard(item.extra, index, true);
    } else if (item.tipoExtra === 'carta') {
      const letter = lettersById.get(item.cartaId);
      if (letter) {
        extraNode = createEnvelopeCard(letter);
      }
    }

    if (index % 2 === 0) {
      leftSlot.classList.add('timeline-item__slot--note');
      rightSlot.classList.add('timeline-item__slot--extra');
      leftSlot.appendChild(note);
      if (extraNode) rightSlot.appendChild(extraNode);
    } else {
      leftSlot.classList.add('timeline-item__slot--extra');
      rightSlot.classList.add('timeline-item__slot--note');
      if (extraNode) leftSlot.appendChild(extraNode);
      rightSlot.appendChild(note);
    }

    row.append(leftSlot, marker, rightSlot);
    container.appendChild(row);
  });
}

function renderGallery() {
  const container = document.getElementById('gallery-container');
  CONFIGURACION.fotos.forEach((photo, index) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'scroll-reveal';
    wrapper.style.transitionDelay = `${(index % 3) * 80}ms`;
    wrapper.appendChild(createPolaroidCard(photo, index, false));
    container.appendChild(wrapper);
  });
}

function renderLetters() {
  const container = document.getElementById('letters-container');
  CONFIGURACION.cartas.forEach((letter, index) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'scroll-reveal';
    wrapper.style.transitionDelay = `${(index % 3) * 90}ms`;
    wrapper.appendChild(createEnvelopeCard(letter));
    container.appendChild(wrapper);
  });
}

/* ==========================================================================
   CONTADOR DE DÍAS DESDE EL 08/12/2025
   ========================================================================== */
function updateAnniversaryCounter() {
  const counterEl = document.getElementById('counter-text');
  if (!counterEl) return;

  const [year, month, day] = CONFIGURACION.fechaAniversario.split('-').map(Number);
  const start = new Date(year, month - 1, day);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const diffDays = Math.round((today - start) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    counterEl.textContent = '¡Hoy es nuestro gran día! 08 · 12 · 2025 ♥';
  } else if (diffDays > 0) {
    counterEl.textContent = `${diffDays} días sumando recuerdos desde el 08/12/2025`;
  } else {
    const remaining = Math.abs(diffDays);
    counterEl.textContent = `Faltan ${remaining} días para nuestra fecha especial · 08/12/2025`;
  }
}

/* ==========================================================================
   MODALES: ANIMACIÓN DE SOBRE + TEXTO ESCRITO POR TI
   ========================================================================== */
const letterModal = document.getElementById('letter-modal');
const modalLetterTag = document.getElementById('modal-letter-tag');
const modalLetterTitle = document.getElementById('modal-letter-title');
const modalLetterBody = document.getElementById('modal-letter-body');
const modalLetterSignature = document.getElementById('modal-letter-signature');
const closeLetterBtn = document.getElementById('close-letter-modal');
const revealAllBtn = document.getElementById('reveal-all-btn');

const photoModal = document.getElementById('photo-modal');
const modalPhotoFrame = document.getElementById('modal-photo-frame');
const modalPhotoDate = document.getElementById('modal-photo-date');
const modalPhotoCaption = document.getElementById('modal-photo-caption');
const closePhotoBtn = document.getElementById('close-photo-modal');

let activeTimeouts = [];
let lastFocusedEl = null;

function clearLetterTimers() {
  activeTimeouts.forEach((id) => clearTimeout(id));
  activeTimeouts = [];
}

function triggerEnvelopeOpen(buttonEl, letter) {
  buttonEl.classList.add('is-opening');

  setTimeout(() => {
    openLetterModal(letter, buttonEl);
    setTimeout(() => {
      buttonEl.classList.remove('is-opening');
    }, 350);
  }, 260);
}

function markLetterAsRead(letterId) {
  openedLetters.add(letterId);
  const buttons = letterButtonsById.get(letterId) || [];
  buttons.forEach((btn) => {
    btn.classList.add('is-read');
    const cta = btn.querySelector('.envelope__cta');
    if (cta) cta.textContent = 'Carta abierta ♥ · Volver a leer';
  });
}

function showEntireLetterImmediately() {
  clearLetterTimers();
  const words = modalLetterBody.querySelectorAll('.letter-word');
  words.forEach((word) => {
    word.style.animationDelay = '0ms';
    word.style.opacity = '1';
    word.style.transform = 'none';
  });
  modalLetterSignature.classList.add('is-visible');
  revealAllBtn.hidden = true;
}

function openLetterModal(letter, triggerEl) {
  clearLetterTimers();
  lastFocusedEl = triggerEl || document.activeElement;

  modalLetterTag.textContent = letter.etiqueta;
  modalLetterTitle.textContent = letter.titulo;
  modalLetterSignature.textContent = letter.firma;
  modalLetterSignature.classList.remove('is-visible');
  modalLetterBody.innerHTML = '';
  revealAllBtn.hidden = false;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let wordIndex = 0;
  const wordIntervalMs = prefersReducedMotion ? 0 : 42;

  letter.parrafos.forEach((paragraphText) => {
    const p = document.createElement('p');
    const words = paragraphText.trim().split(/\s+/);

    words.forEach((word, idx) => {
      const span = document.createElement('span');
      span.className = 'letter-word';
      span.textContent = word;
      span.style.animationDelay = `${wordIndex * wordIntervalMs}ms`;
      p.appendChild(span);

      if (idx < words.length - 1) {
        p.appendChild(document.createTextNode(' '));
      }
      wordIndex += 1;
    });

    modalLetterBody.appendChild(p);
  });

  const totalDuration = wordIndex * wordIntervalMs + 280;
  const sigTimer = setTimeout(() => {
    modalLetterSignature.classList.add('is-visible');
    revealAllBtn.hidden = true;
  }, totalDuration);
  activeTimeouts.push(sigTimer);

  letterModal.hidden = false;
  requestAnimationFrame(() => {
    letterModal.classList.add('is-open');
  });
  document.body.style.overflow = 'hidden';
  closeLetterBtn.focus();

  markLetterAsRead(letter.id);
}

function closeLetterModal() {
  clearLetterTimers();
  letterModal.classList.remove('is-open');
  document.body.style.overflow = '';

  setTimeout(() => {
    letterModal.hidden = true;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }, 300);
}

function openPhotoModal(photoData) {
  lastFocusedEl = document.activeElement;
  modalPhotoFrame.innerHTML = '';
  modalPhotoFrame.style.aspectRatio = '';

  const media = createPhotoMedia(photoData, false, (img) => {
    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
      const ratio = img.naturalWidth / img.naturalHeight;
      const clamped = Math.min(Math.max(ratio, 0.56), 1.85);
      modalPhotoFrame.style.aspectRatio =
        ratio === clamped ? `${img.naturalWidth} / ${img.naturalHeight}` : String(clamped);
    }
    media.style.aspectRatio = 'auto';
  });
  media.style.height = '100%';
  media.style.aspectRatio = 'auto';
  modalPhotoFrame.appendChild(media);

  modalPhotoDate.textContent = photoData.fecha || '';
  modalPhotoCaption.textContent = photoData.pie || '';

  photoModal.hidden = false;
  requestAnimationFrame(() => {
    photoModal.classList.add('is-open');
  });
  document.body.style.overflow = 'hidden';
  closePhotoBtn.focus();
}

function closePhotoModal() {
  photoModal.classList.remove('is-open');
  document.body.style.overflow = '';

  setTimeout(() => {
    photoModal.hidden = true;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }, 280);
}

/* ==========================================================================
   SCROLL REVEAL Y PROGRESO DE LECTURA
   ========================================================================== */
function setupScrollReveal() {
  const elements = document.querySelectorAll('.scroll-reveal');

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

function setupScrollProgress() {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    bar.style.width = `${progress}%`;
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ==========================================================================
   PÉTALOS ROSA FLOTANTES (FONDO SUTIL + RÁFAGA CELEBRACIÓN)
   ========================================================================== */
function setupPetals() {
  const canvas = document.getElementById('petals-canvas');
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const colors = [
    'rgba(244, 163, 192, 0.55)',
    'rgba(233, 128, 165, 0.45)',
    'rgba(252, 201, 220, 0.65)',
    'rgba(217, 93, 132, 0.35)',
  ];

  const createPetal = (burst = false) => ({
    x: burst ? width * (0.2 + Math.random() * 0.6) : Math.random() * width,
    y: burst ? height * 0.65 + (Math.random() * 60 - 30) : Math.random() * height,
    size: 6 + Math.random() * 7,
    speedY: burst ? -(2.2 + Math.random() * 3.5) : 0.45 + Math.random() * 0.8,
    speedX: burst ? (Math.random() - 0.5) * 4 : (Math.random() - 0.5) * 0.6,
    gravity: burst ? 0.065 : 0,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.03,
    color: colors[Math.floor(Math.random() * colors.length)],
    burst,
    life: burst ? 140 : Infinity,
  });

  const petals = Array.from({ length: 18 }, () => createPetal(false));

  const celebrateBtn = document.getElementById('celebrate-btn');
  if (celebrateBtn) {
    celebrateBtn.addEventListener('click', () => {
      for (let i = 0; i < 36; i += 1) {
        petals.push(createPetal(true));
      }
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = petals.length - 1; i >= 0; i -= 1) {
      const p = petals[i];
      p.speedY += p.gravity;
      p.x += p.speedX + Math.sin(p.angle) * 0.3;
      p.y += p.speedY;
      p.angle += p.spin;

      if (p.burst) {
        p.life -= 1;
        if (p.life <= 0 || p.y > height + 30) {
          petals.splice(i, 1);
          continue;
        }
      } else if (p.y > height + 20) {
        p.y = -20;
        p.x = Math.random() * width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}

/* ==========================================================================
   INICIALIZACIÓN GENERAL
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  updateAnniversaryCounter();
  renderTimeline();
  renderGallery();
  renderLetters();
  setupScrollReveal();
  setupScrollProgress();
  setupPetals();

  closeLetterBtn.addEventListener('click', closeLetterModal);
  revealAllBtn.addEventListener('click', showEntireLetterImmediately);
  letterModal.addEventListener('click', (event) => {
    if (event.target === letterModal) closeLetterModal();
  });

  closePhotoBtn.addEventListener('click', closePhotoModal);
  photoModal.addEventListener('click', (event) => {
    if (event.target === photoModal) closePhotoModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!letterModal.hidden) closeLetterModal();
    if (!photoModal.hidden) closePhotoModal();
  });
});
