import type { AwardItem } from '../types/award';
import clashOfMindsImg from '../assets/awards/clash-of-minds.jpg';
import dinamik21Img from '../assets/awards/dinamik-21.jpg';
import techtonic3Img from '../assets/awards/techtonic-3.jpg';

export const awards: AwardItem[] = [
  {
    id: 'award-01',
    number: '01',
    rank: '3rd Winner',
    title: 'Clash of Minds',
    description:
      'Awarded 3rd Place Winner in Clash of Minds 2026 organized by the Computer Engineering Department, Universitas Diponegoro (07 March 2026).',
    certificateLabel: 'View Certificate',
    certificateUrl:
      'https://drive.google.com/file/d/1Qvvkfu_khVcaMZulkQeHaIu2MRtMRT9F/view',
    accent: 'sky',
    image: clashOfMindsImg,
    imageAlt: 'Clash of Minds 2026 3rd Place Winner certificate for Hanin Maryam Khairunnisa',
  },
  {
    id: 'award-02',
    number: '02',
    rank: '1st Winner',
    title: 'DINAMIK 21',
    description:
      'Secured 1st Place with team TIMNAS (SMKN 7 Semarang) at DINAMIK 21 organized by Universitas Pendidikan Indonesia with the cultural educational game TAPAK.',
    certificateStatus: 'Certificate on process',
    accent: 'lime',
    image: dinamik21Img,
    imageAlt: 'DINAMIK 21 1st Winner announcement featuring team TIMNAS from SMKN 7 Semarang',
  },
  {
    id: 'award-03',
    number: '03',
    rank: 'Top 5 Poster & Best Poster',
    title: 'Techtonic 3.0',
    description:
      'Selected as Top 5 Poster & Best Poster at Techtonic 3.0 Mini Competition for SPIRULIGHT, a semi-scientific poster about a Spirulina photobioreactor for CO₂ capture.',
    certificateStatus: 'Certificate on process',
    instagramUrl:
      'https://www.instagram.com/p/Df9Ax-5BbJV/?jplx=MXdsNmJqMG94czB6aw==',
    accent: 'coral',
    image: techtonic3Img,
    imageAlt: 'Techtonic 3.0 Top 5 Poster feature showcasing SPIRULIGHT by Hanin Maryam Khairunnisa',
  },
];
