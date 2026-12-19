export type ProjectCategory = 'design' | 'programming';

export type ProjectAccent = 'sky' | 'lime' | 'lavender' | 'coral' | 'mint';

export type ProjectAspect = 'portrait' | 'landscape' | 'square' | 'wide';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectCardTheme {
  surface: string;
  text: string;
  mutedText: string;
  border: string;
  buttonClass: string;
  previewBg: string;
}

export interface Project {
  id: string;
  slug: string;
  slotCode: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  discipline: string;
  recognition?: string;
  role?: string;
  problem?: string;
  solution?: string;
  year: string;
  summary: string;
  coverImage?: string;
  gallery: string[];
  featured: boolean;
  isPlaceholder: boolean;
  aspect: ProjectAspect;
  accent: ProjectAccent;
  cardTheme?: ProjectCardTheme;
  tools?: string[];
  links: ProjectLink[];
}
