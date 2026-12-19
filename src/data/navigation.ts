export type SectionId = 'home' | 'collections' | 'education' | 'awards' | 'contact';

export interface NavItem {
  id: SectionId;
  href: `#${SectionId}`;
  code: string;
  label: string;
  note: string;
}

export const navItems: readonly NavItem[] = [
  { id: 'home', href: '#home', code: '01', label: 'HOME', note: 'Identity' },
  { id: 'collections', href: '#collections', code: '02', label: 'COLLECTIONS', note: 'Design & Code' },
  { id: 'education', href: '#education', code: '03', label: 'EDUCATION', note: 'Formal & Informal' },
  { id: 'awards', href: '#awards', code: '04', label: 'AWARDS', note: 'Recognition' },
  { id: 'contact', href: '#contact', code: '05', label: 'CONTACT', note: 'Get in Touch' },
];
