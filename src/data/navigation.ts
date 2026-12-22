export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: 'Chambres', href: '/chambres' },
  { label: 'Sur place', href: '/sur-place' },
  { label: 'Accès', href: '/acces' },
];

export const footerNav: NavItem[] = [
  { label: 'Mentions légales', href: '/mentions-legales' },
  { label: 'Confidentialité', href: '/confidentialite' },
];
