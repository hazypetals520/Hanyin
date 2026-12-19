import type { Project } from '../types/project';
import tapakImg from '../assets/projects/tapak.png';
import whalletImg from '../assets/projects/whallet.png';
import bekalImg from '../assets/projects/bekal.png';
import siramImg from '../assets/projects/siram.png';
import spirulightImg from '../assets/projects/spirulight.png';
import rfidAttendanceImg from '../assets/projects/rfid-attendance.png';
import oldPortfolioImg from '../assets/projects/old-portfolio.jpg';
import kilasBangsaImg from '../assets/projects/kilas-bangsa.jpg';

export const projectCategories = [
  {
    id: 'design' as const,
    code: '01',
    label: 'UI/UX & Graphic Design',
    shortLabel: 'UI/UX & Graphic Design',
    scope: [
      'UI/UX Design',
      'Website & App Interfaces',
      'Wireframes & Prototypes',
      'Graphic Design',
      'Posters & Visual Communication',
      'Branding & Visual Experiments',
    ],
  },
  {
    id: 'programming' as const,
    code: '02',
    label: 'Programming',
    shortLabel: 'Programming',
    scope: [
      'Web Development',
      'Programming Projects',
      'Networking Projects',
      'Technical Experiments',
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'design-tapak',
    slug: 'tapak',
    slotCode: '01',
    title: 'TAPAK',
    category: 'design',
    categoryLabel: 'UI/UX & Graphic Design',
    discipline: 'Educational Game UI/UX & Mascot',
    recognition: '1st Winner DINAMIK 21 — Universitas Pendidikan Indonesia',
    role: 'Mascot illustration, UI layout & game mechanics, style guide, design system, and prototyping.',
    year: 'DINAMIK 21',
    summary:
      'Cultural education game innovation using choice-driven storytelling and reflective gamification to instill local wisdom values in elementary school students.',
    coverImage: tapakImg,
    gallery: [],
    featured: true,
    isPlaceholder: false,
    aspect: 'landscape',
    accent: 'lime',
    cardTheme: {
      surface: 'bg-[#f7f5ee]',
      text: 'text-[#0e2375]',
      mutedText: 'text-[#0b1126]/78',
      border: 'border-[#0e2375]',
      buttonClass:
        'bg-[#0e2375] text-[#f7f5ee] hover:bg-[#70c8ff] hover:text-[#0b1126] border border-[#0e2375]',
      previewBg: 'bg-[#efece2]',
    },
    tools: ['Figma'],
    links: [
      {
        label: 'Figma Prototype',
        href: 'https://www.figma.com/proto/M9PIJZdIiKE9KRQBIKi62t/TAPAK-tilas?node-id=902-1926&page-id=7%3A23&starting-point-node-id=902%3A1926&t=XWS2FrfKfZk2VnyW-1',
      },
    ],
  },
  {
    id: 'design-whallet',
    slug: 'whallet',
    slotCode: '02',
    title: 'Whallet',
    category: 'design',
    categoryLabel: 'UI/UX & Graphic Design',
    discipline: 'AI Financial App UI/UX',
    recognition: 'Finalist SCOPE HMSI — UNIKA Atma Jaya',
    role: 'UI design and interactive prototyping.',
    year: 'SCOPE HMSI',
    summary:
      'Artificial Intelligence-powered financial planner app designed to help the sandwich generation manage income, family dependents, and build financial resilience in Indonesia.',
    coverImage: whalletImg,
    gallery: [],
    featured: true,
    isPlaceholder: false,
    aspect: 'landscape',
    accent: 'sky',
    cardTheme: {
      surface: 'bg-[#95b1ee]',
      text: 'text-[#0b1126]',
      mutedText: 'text-[#0b1126]/80',
      border: 'border-[#0e2375]',
      buttonClass:
        'bg-[#0e2375] text-[#f7f5ee] hover:bg-[#e6f49b] hover:text-[#0b1126] border border-[#0e2375]',
      previewBg: 'bg-[#f7f5ee]',
    },
    tools: ['Figma'],
    links: [
      {
        label: 'Figma Prototype',
        href: 'https://www.figma.com/proto/x4SJC2ULFZCGc4YQjyTu9Q/Whallet?node-id=406-1688&p=f&viewport=83%2C98%2C0.04&t=DLZPtEDlMTjF10FQ-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=406%3A1688&page-id=5%3A3&show-proto-sidebar=1',
      },
    ],
  },
  {
    id: 'design-bekal',
    slug: 'bekal',
    slotCode: '03',
    title: 'BEKAL',
    category: 'design',
    categoryLabel: 'UI/UX & Graphic Design',
    discipline: 'Mobile App UI/UX',
    recognition: 'On Process — Top 5 Finalist FSTIVAL 2.0 UAM',
    role: 'UI design and prototyping.',
    year: 'FSTIVAL 2.0',
    summary:
      'Internship (PKL) preparation application for vocational high school (SMK) students through industry insights, experience sharing, and skill development.',
    coverImage: bekalImg,
    gallery: [],
    featured: true,
    isPlaceholder: false,
    aspect: 'portrait',
    accent: 'sky',
    cardTheme: {
      surface: 'bg-[#0e2375]',
      text: 'text-[#f7f5ee]',
      mutedText: 'text-[#f7f5ee]/82',
      border: 'border-[#0e2375]',
      buttonClass:
        'bg-[#e6f49b] text-[#0b1126] hover:bg-[#70c8ff] hover:text-[#0b1126] border border-[#e6f49b]',
      previewBg: 'bg-[#f7f5ee]',
    },
    tools: ['Figma'],
    links: [
      {
        label: 'Figma Prototype',
        href: 'https://www.figma.com/proto/pmPXjPCJC2DDhpqbLSHfRP/BEKAL?node-id=31-70&t=DNAuCNzjXZnMMLIL-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=973%3A6075',
      },
    ],
  },
  {
    id: 'design-siram',
    slug: 'siram',
    slotCode: '04',
    title: 'SIRAM',
    category: 'design',
    categoryLabel: 'UI/UX & Graphic Design',
    discipline: 'IoT Dashboard UI/UX & Design System',
    recognition: 'Smart Farming Project — XII SIJA 2, SMK Negeri 7 Semarang',
    role: 'Hydroponics Dashboard, Water Capacity view, Login page, style guide, and design system.',
    year: 'Smart Farming',
    summary:
      'IoT dashboard for monitoring and controlling automated irrigation and hydroponic systems in the Smart Farming project by XII SIJA 2 at SMK Negeri 7 Semarang.',
    coverImage: siramImg,
    gallery: [],
    featured: false,
    isPlaceholder: false,
    aspect: 'landscape',
    accent: 'lime',
    cardTheme: {
      surface: 'bg-[#e6f49b]',
      text: 'text-[#0b1126]',
      mutedText: 'text-[#0b1126]/80',
      border: 'border-[#0e2375]',
      buttonClass:
        'bg-[#0e2375] text-[#f7f5ee] hover:bg-[#f7f5ee] hover:text-[#0e2375] border border-[#0e2375]',
      previewBg: 'bg-[#f7f5ee]',
    },
    tools: ['Figma'],
    links: [
      {
        label: 'Figma Design',
        href: 'https://www.figma.com/design/oycpZ5FkQMn4duJOpVGZEt/SIRAM---Website-IoT?node-id=0-1&t=l9gobaC41vBXe26h-1',
      },
    ],
  },
  {
    id: 'design-spirulight',
    slug: 'spirulight',
    slotCode: '05',
    title: 'SPIRULIGHT',
    category: 'design',
    categoryLabel: 'UI/UX & Graphic Design',
    discipline: 'Semi-Scientific Poster Design',
    recognition: 'Best Poster — Techtonic 3.0 Mini Competition',
    role: 'Poster layout and custom vector illustrations in Figma.',
    year: 'Techtonic 3.0',
    summary:
      'Semi-scientific poster about a Spirulina photobioreactor that converts CO₂ into O₂, highlighting green technology and sustainable environmental innovation.',
    coverImage: spirulightImg,
    gallery: [],
    featured: true,
    isPlaceholder: false,
    aspect: 'portrait',
    accent: 'mint',
    cardTheme: {
      surface: 'bg-[#efece2]',
      text: 'text-[#0e2375]',
      mutedText: 'text-[#0b1126]/80',
      border: 'border-[#0e2375]',
      buttonClass:
        'bg-[#0e2375] text-[#f7f5ee] hover:bg-[#e6f49b] hover:text-[#0b1126] border border-[#0e2375]',
      previewBg: 'bg-[#f7f5ee]',
    },
    tools: ['Figma'],
    links: [],
  },
  {
    id: 'design-rfid-attendance',
    slug: 'iot-rfid-attendance-dashboard',
    slotCode: '06',
    title: 'IoT RFID Attendance Dashboard',
    category: 'design',
    categoryLabel: 'UI/UX & Graphic Design',
    discipline: 'IoT Attendance System UI/UX & Dashboard Architecture',
    recognition: 'Presensi IoT RFID — SMK Negeri 7 Semarang',
    role: 'UI/UX Designer & Dashboard Architect (Data Visualization, User Flow, Component Design)',
    year: 'SMKN 7 Semarang',
    summary:
      "Dashboard to monitor students' real-time RFID scan logs, validation statuses, class attendance ratios, and password or leave approvals in one cohesive school portal.",
    problem:
      'School attendance monitoring and student leave or credential requests are often scattered across manual spreadsheets and disconnected forms, slowing down daily verification by teachers.',
    solution:
      'Designed a structured multi-view IoT attendance dashboard combining live RFID scan logs, Accepted/Declined validation badges, interactive class presence charts, and quick-action approval cards.',
    coverImage: rfidAttendanceImg,
    gallery: [],
    featured: true,
    isPlaceholder: false,
    aspect: 'landscape',
    accent: 'sky',
    cardTheme: {
      surface: 'bg-[#95b1ee]',
      text: 'text-[#0b1126]',
      mutedText: 'text-[#0b1126]/80',
      border: 'border-[#0e2375]',
      buttonClass:
        'bg-[#0e2375] text-[#f7f5ee] hover:bg-[#e6f49b] hover:text-[#0b1126] border border-[#0e2375]',
      previewBg: 'bg-[#f7f5ee]',
    },
    tools: ['Figma'],
    links: [
      {
        label: 'Figma Design',
        href: 'https://www.figma.com/design/4iybXLacSUuQvCd2WqXCwQ/Dashboard-IoT?node-id=0-1&t=23pWnHD02w0yOF8p-1',
      },
    ],
  },
  {
    id: 'code-old-portfolio',
    slug: 'old-portfolio-website',
    slotCode: '07',
    title: 'Old Portfolio Website',
    category: 'programming',
    categoryLabel: 'Programming',
    discipline: 'Personal Web Development & UI Exploration',
    role: 'Solo Designer & Developer (UI Exploration, Frontend Coding, Netlify Deployment)',
    year: 'Web Exploration',
    summary:
      'My old portfolio website that always reminds me to learn and explore more.',
    problem:
      'First steps in web design often face the challenge of bridging raw code with visual aesthetics, requiring iterative hands-on experiments to master design fundamentals.',
    solution:
      'Constructed a personal digital identity with neon accents, project showcases, and interactive hover states that marked the start of my UI/UX and web development pathway.',
    coverImage: oldPortfolioImg,
    gallery: [],
    featured: true,
    isPlaceholder: false,
    aspect: 'landscape',
    accent: 'sky',
    cardTheme: {
      surface: 'bg-[#0e2375]',
      text: 'text-[#f7f5ee]',
      mutedText: 'text-[#f7f5ee]/82',
      border: 'border-[#0e2375]',
      buttonClass:
        'bg-[#e6f49b] text-[#0b1126] hover:bg-[#70c8ff] hover:text-[#0b1126] border border-[#e6f49b]',
      previewBg: 'bg-[#0b1126]',
    },
    tools: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'],
    links: [
      {
        label: 'Live Website',
        href: 'https://hyinportfolio.netlify.app/',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/hazypetals520/Portfolio-Website',
      },
    ],
  },
  {
    id: 'code-kilas-bangsa',
    slug: 'kilas-bangsa',
    slotCode: '08',
    title: 'Kilas Bangsa',
    category: 'programming',
    categoryLabel: 'Programming',
    discipline: 'Interactive Civic Education Web App',
    role: 'Frontend Developer & Content Architect (Web Development, Responsive Layout, Content Structuring)',
    year: 'Kelompok 1 · PPKN',
    summary:
      'Educational website about Indonesia SWOT.',
    problem:
      'Indonesian national development studies and civic education materials are traditionally delivered through dense textbooks without structured visual frameworks.',
    solution:
      "Engineered an accessible, engaging web platform breaking down Indonesia's strategic SWOT matrix with categorized analysis cards, national development pillars, and responsive typography.",
    coverImage: kilasBangsaImg,
    gallery: [],
    featured: true,
    isPlaceholder: false,
    aspect: 'landscape',
    accent: 'lime',
    cardTheme: {
      surface: 'bg-[#e6f49b]',
      text: 'text-[#0b1126]',
      mutedText: 'text-[#0b1126]/80',
      border: 'border-[#0e2375]',
      buttonClass:
        'bg-[#0e2375] text-[#f7f5ee] hover:bg-[#f7f5ee] hover:text-[#0e2375] border border-[#0e2375]',
      previewBg: 'bg-[#f7f5ee]',
    },
    tools: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'Vercel'],
    links: [
      {
        label: 'Live Website',
        href: 'https://swot-ppkn-kelompok1.vercel.app/',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/hazypetals520/WebsiteSWOTPPKN',
      },
    ],
  },
];
