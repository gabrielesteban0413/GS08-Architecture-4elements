import type { SiteConfig } from '@/interface';

export const site: SiteConfig = {
  name: 'Los 4 Elementos',
  legalName: 'Los 4 Elementos Arquitectura',
  url: 'https://los4elementos.com',
  title: 'Los 4 Elementos - Arquitectura, topografía y diseño',
  description:
    'Arquitectura, servicios de topografía, planimetría 2D y 3D, remodelación residencial y comercial.',
  email: 'hola@los4elementos.com',
  careersEmail: 'talento@los4elementos.com',
  accent: '#c7a96a',
  cta: {
    primary: { label: 'Iniciar proyecto', href: '/pricing#sales' },
    secondary: { label: 'Ver servicios', href: '/#capabilities' },
  },
  socials: [
    { label: 'X', href: 'https://x.com', icon: 'x' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com', icon: 'linkedin' },
    { label: 'GitHub', href: 'https://github.com', icon: 'github' },
  ],
};
