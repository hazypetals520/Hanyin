import type { BrandLogo } from '../components/ui/logo-cloud';

const SVG_PROPS = {
  viewBox: '0 0 24 24',
  fill: 'none',
  'aria-hidden': true as const,
  className: 'h-5 w-5 shrink-0',
};

export const haninTechStack: BrandLogo[] = [
  {
    name: 'Figma',
    category: 'Design',
    icon: (
      <svg {...SVG_PROPS}>
        <path
          d="M9 3h3v6H9a3 3 0 0 1 0-6Zm3 0h3a3 3 0 0 1 0 6h-3V3ZM9 9h3v6H9a3 3 0 0 1 0-6Zm3 3a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM9 15h3v3a3 3 0 1 1-3-3Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'FigJam',
    category: 'Ideation',
    icon: (
      <svg {...SVG_PROPS}>
        <rect
          x="4"
          y="4"
          width="16"
          height="16"
          rx="4"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M8 14c1.2-3 2.5-4.5 4-4.5s2.2 3 4 1.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'Miro',
    category: 'Whiteboard',
    icon: (
      <svg {...SVG_PROPS}>
        <path
          d="M5 19V7l4.2 5L12.5 5l3 6.5L19 5v14h-2.5v-7.2L13 19h-2.2l-2.6-6.2V19H5Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    category: 'Version Control',
    icon: (
      <svg {...SVG_PROPS}>
        <path
          d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.48.09.65-.2.65-.45v-1.7c-2.65.58-3.2-1.12-3.2-1.12-.43-1.1-1.06-1.4-1.06-1.4-.86-.6.07-.58.07-.58.95.07 1.46.98 1.46.98.85 1.45 2.22 1.03 2.77.79.09-.61.33-1.03.6-1.27-2.12-.24-4.34-1.06-4.34-4.7 0-1.04.37-1.89.98-2.56-.1-.24-.42-1.21.09-2.53 0 0 .8-.26 2.62.98a9.1 9.1 0 0 1 4.76 0c1.82-1.24 2.62-.98 2.62-.98.51 1.32.19 2.29.09 2.53.61.67.98 1.52.98 2.56 0 3.65-2.22 4.46-4.35 4.69.34.3.65.88.65 1.77v2.62c0 .25.17.55.66.45A9.5 9.5 0 0 0 12 2.5Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: 'VS Code',
    category: 'Editor',
    icon: (
      <svg {...SVG_PROPS}>
        <path
          d="M17.5 3.5 9.5 11l-4-3-2 1.2v5.6l2 1.2 4-3 8 7.5 3-1.5V5l-3-1.5Zm0 4.1v8.8l-5.3-4.4 5.3-4.4Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Antigravity',
    category: 'AI IDE',
    icon: (
      <svg {...SVG_PROPS}>
        <path
          d="M5.5 19.5 12 4.5l6.5 15"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.8 14.5c2.6-1.4 5.8-1.4 8.4 0"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Claude',
    category: 'AI Assistant',
    icon: (
      <svg {...SVG_PROPS}>
        <path
          d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M7.5 4.2l9 15.6M16.5 4.2l-9 15.6M3 12h18"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Vercel',
    category: 'Deployment',
    icon: (
      <svg {...SVG_PROPS}>
        <path d="M12 4 21 19.5H3L12 4Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'React',
    category: 'Framework',
    icon: (
      <svg {...SVG_PROPS}>
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    name: 'Framer',
    category: 'Motion',
    icon: (
      <svg {...SVG_PROPS}>
        <path
          d="M6 3.5h12v5.5H12l6 6H6v-5.5h6l-6-6Zm0 11.5h6v5.5L6 15Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: 'GSAP',
    category: 'Animation',
    icon: (
      <svg {...SVG_PROPS}>
        <circle
          cx="12"
          cy="12"
          r="8.5"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M8.5 12.5c1.5-3.2 5.2-4 7-1.2-.5 3.3-3.8 4.4-7 1.2Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: '21st.dev',
    category: 'UI Registry',
    icon: (
      <svg {...SVG_PROPS}>
        <rect
          x="3.5"
          y="4.5"
          width="17"
          height="15"
          rx="3.5"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M7.5 10.2c0-1 .8-1.7 1.8-1.7s1.7.7 1.7 1.6c0 .8-.5 1.4-1.5 2.2l-2 1.7h3.6M13.8 9.2l1.4-.9v5.7"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'ReactBits',
    category: 'Components',
    icon: (
      <svg {...SVG_PROPS}>
        <rect
          x="4"
          y="4"
          width="7"
          height="7"
          rx="2"
          fill="currentColor"
        />
        <rect
          x="13"
          y="4"
          width="7"
          height="7"
          rx="3.5"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <rect
          x="4"
          y="13"
          width="7"
          height="7"
          rx="3.5"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <rect
          x="13"
          y="13"
          width="7"
          height="7"
          rx="2"
          fill="currentColor"
        />
      </svg>
    ),
  },
];
