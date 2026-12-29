import type { NavLink } from '@/interface';

export const navLinks: NavLink[] = [
  { label: 'Servicios', href: '/#capabilities' },
  { label: 'Proyectos', href: '/customers' },
  { label: 'Nosotros', href: '/about' },
  { label: 'Contacto', href: '/pricing#sales' },
];

export const menuLinks: NavLink[] = [{ label: 'Home', href: '/' }, ...navLinks];

export const routeLabels: Record<string, string> = {
  '/': 'Inicio',
  '/customers': 'Proyectos',
  '/pricing': 'Contacto',
  '/journal': 'Notas',
  '/about': 'Nosotros',
};
