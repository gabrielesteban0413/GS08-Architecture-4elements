import { site } from '@/data/site';

export const hero = {
  lines: [{ text: 'Diseñamos espacios.' }, { text: 'Medimos', accent: 'el mundo.' }],
  intro: `Arquitectura, topografía y planimetría para transformar ideas en espacios precisos, funcionales y posibles.`,
};

export const logosSection = {
  label: 'Cuatro disciplinas, una sola visión',
};

export const manifesto = {
  eyebrow: `La esencia de ${site.name}`,
  parts: [
    { text: 'El agua transforma.' },
    { image: '/images/manifesto-face.jpg' },
    { text: 'El fuego da forma.' },
    { image: '/images/manifesto-city.jpg' },
    { text: 'La tierra sostiene.' },
    { image: '/images/manifesto-hand.jpg' },
    { text: 'El aire deja respirar cada espacio.' },
  ] as ({ text: string } | { image: string })[],
  hint: 'Drag across the line, or tap it',
};

export const productStory = {
  title: ['Terreno,', 'arquitectura.'],
  heroImage: '/images/journal-face.jpg',
  tiles: [
    'gallery-corridor',
    'journal-noise',
    'gallery-street',
    'manifesto-city',
    'gallery-desk',
    'journal-light',
    'gallery-tower',
    'product-reveal',
    'journal-blur',
    'gallery-road',
    'capability-lights',
    'journal-swirl',
    'about-city',
    'gallery-window',
  ].map((name) => `/images/${name}.jpg`),
  acts: [
    {
      tab: 'Collect',
      title: 'Every signal, in one place.',
      body: 'Metrics, tickets, calls and docs stream in from the tools your team already uses.',
      count: 12480,
      unit: 'signals today',
    },
    {
      tab: 'Filter',
      title: 'The noise, filtered out.',
      body: `${site.name} knows what normal looks like for each number, so routine movement stays quiet.`,
      count: 37,
      unit: 'real changes',
    },
    {
      tab: 'Flag',
      title: 'The moment, flagged.',
      body: 'One change worth acting on, sent to the person who owns it, with the cause attached.',
      count: 1,
      unit: 'brief sent',
    },
  ],
};

export const capabilities = {
  title: 'Soluciones que conectan la idea con el lugar.',
  detect: {
    title: 'Topografía',
    body: 'Levantamientos precisos y diagnóstico del terreno para tomar decisiones desde una base confiable.',
    label: 'Medición 3D',
  },
  connect: {
    title: 'Arquitectura 2D y 3D',
    body: 'Planos técnicos, visualizaciones y recorridos que hacen visible el proyecto antes de construirlo.',
    image: '/images/capability-lights.jpg',
  },
  rank: {
    title: 'Remodelaciones',
    body: 'Intervenciones integrales para renovar hogares y negocios sin perder su esencia.',
    items: [
      { title: 'Residencial', value: 'Habitaciones' },
      { title: 'Comercial', value: 'Locales' },
      { title: 'Restauración', value: 'Espacios' },
    ],
  },
  brief: {
    title: 'Planimetría',
    body: 'Documentación clara, organizada y lista para ejecutar.',
    text: 'La precisión técnica convierte una visión en un proyecto constructivo.',
  },
  privacy: {
    title: 'Acompañamiento',
    body: 'Trabajamos contigo desde el diagnóstico inicial hasta el detalle final.',
  },
};

export const howItWorks = {
  title: 'Del terreno a la realización.',
  watchHint: 'Explora el proceso',
};

export const storiesSection = {
  title: 'Espacios con identidad.',
  body: `Cada proyecto nace de escuchar el lugar, entender sus usos y encontrar el equilibrio entre técnica y sensibilidad.`,
  cta: { label: 'Ver proyectos', href: '/customers' },
};

export const proofSection = {
  title: 'Lo que construimos juntos.',
};

export const closingCta = {
  title: 'Tu próximo espacio empieza aquí.',
  body: 'Cuéntanos tu idea y definamos juntos el camino para hacerla realidad.',
};
