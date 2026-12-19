export type EducationCategory = 'formal' | 'informal';

export interface FormalEducationItem {
  id: string;
  type: 'formal';
  startYear: string;
  endYear: string;
  institution: string;
  status: 'Completed' | 'Ongoing';
}

export interface InformalEducationItem {
  id: string;
  type: 'informal';
  category:
    | 'Online Course'
    | 'Workshop'
    | 'Bootcamp'
    | 'Industrial Class'
    | 'Self-Learning'
    | 'Certification';
  title: string;
  provider?: string;
  year?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  highlights?: string[];
}
