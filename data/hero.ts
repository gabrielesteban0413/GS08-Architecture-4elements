import type { Moment } from '@/interface';

export const moments: Moment[] = [
  {
    client: 'Arquitectura',
    label: 'Diseño residencial',
    value: 2,
    suffix: 'D',
    image: '/images/story-halden.jpg',
    alt: 'Espacio arquitectónico con luz y sombra',
  },
  {
    client: 'Topografía',
    label: 'Medición precisa',
    value: 3,
    suffix: 'D',
    image: '/images/story-solvane.jpg',
    alt: 'Plano y terreno bajo la luz del atardecer',
  },
  {
    client: 'Remodelación',
    label: 'Espacios renovados',
    value: 360,
    suffix: '°',
    image: '/images/story-mirelab.jpg',
    alt: 'Interior contemporáneo iluminado',
  },
  {
    client: 'Comercial',
    label: 'Conceptos funcionales',
    value: 100,
    suffix: '%',
    image: '/images/story-aerowin.jpg',
    alt: 'Pasillo arquitectónico con líneas geométricas',
  },
];

export const briefPortrait = {
  image: '/images/step-brief.jpg',
  alt: 'A person in the dark, face lit by a phone screen',
};
