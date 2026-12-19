import type { FormalEducationItem, InformalEducationItem } from '../types/education';
import idNetworkersImg from '../assets/id-networkers.png';

export const educationCategories = [
  { id: 'formal' as const, code: '01', label: 'FORMAL' },
  { id: 'informal' as const, code: '02', label: 'INFORMAL' },
];

export const formalEducation: FormalEducationItem[] = [
  {
    id: 'edu-sd',
    type: 'formal',
    startYear: '2015',
    endYear: '2021',
    institution: 'Hidayatullah Islamic Elementary School',
    status: 'Completed',
  },
  {
    id: 'edu-smp',
    type: 'formal',
    startYear: '2021',
    endYear: '2024',
    institution: 'Junior High School 21 Semarang (SMPN 21 Semarang)',
    status: 'Completed',
  },
  {
    id: 'edu-smk',
    type: 'formal',
    startYear: '2024',
    endYear: 'PRESENT',
    institution: 'Vocational High School 7 Semarang (SMKN 7 Semarang)',
    status: 'Ongoing',
  },
];

/**
 * Informal education records.
 * Left intentionally empty until actual courses, workshops, bootcamps,
 * self-learning logs, or certifications are provided.
 */
export const informalEducation: InformalEducationItem[] = [
  {
    id: 'inf-idn-cybersec',
    type: 'informal',
    category: 'Industrial Class',
    title: 'Cybersecurity Industrial Class',
    provider: 'ID-Networkers',
    year: '2026 — 2027',
    description:
      'Learning cybersecurity fundamentals through hands-on Capture The Flag (CTF) challenges and guided lab exploration.',
    image: idNetworkersImg,
    imageAlt: 'ID-Networkers — Indonesian IT Expert Factory logo',
    highlights: ['Security Basics', 'CTF Challenges', 'Lab Exploration'],
  },
];

export const informalTracks = [
  'Online Courses',
  'Workshops',
  'Bootcamps',
  'Self-Learning',
  'Certifications',
] as const;
