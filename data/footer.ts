import { site } from '@/data/site';
import type { FooterGroup } from '@/interface';

export const footerGroups: FooterGroup[] = [
  {
    title: 'Servicios',
    links: [
      { label: 'Arquitectura', href: '/#capabilities' },
      { label: 'Topografía', href: '/#capabilities' },
      { label: 'Planimetría 2D / 3D', href: '/#capabilities' },
      { label: 'Remodelaciones', href: '/#how' },
    ],
  },
  {
    title: 'Estudio',
    links: [
      { label: 'Nosotros', href: '/about' },
      { label: 'Proyectos', href: '/customers' },
      { label: 'Notas', href: '/journal' },
      { label: 'Contacto', href: '/pricing#sales' },
    ],
  },
];

export const footerCopy = {
  newsletter: {
    title: 'Recibe novedades, proyectos y ideas para construir mejor.',
    label: 'Correo electrónico',
    placeholder: 'tu@correo.com',
    note: 'Noticias ocasionales. Sin contenido invasivo.',
    loading: 'Enviando...',
    success: 'Gracias. Pronto recibirás nuestras novedades.',
    error: 'Revisa el correo e inténtalo nuevamente.',
  },
  followTitle: 'Follow',
  backToTop: 'Back to top',
  legal: `© ${new Date().getFullYear()} ${site.legalName}`,
};
