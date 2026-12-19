import { motion, useTransform, type MotionValue } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../types/project';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface CardTheme {
  surface: string;
  text: string;
  mutedText: string;
  border: string;
  pillBg: string;
  pillText: string;
  buttonClass: string;
  previewBg: string;
}

const cardThemes: readonly CardTheme[] = [
  {
    surface: 'bg-[#95B1EE]',
    text: 'text-[#0B1126]',
    mutedText: 'text-[#0B1126]/80',
    border: 'border-[#364C84]',
    pillBg: 'bg-[#FFFDF5]',
    pillText: 'text-[#364C84]',
    buttonClass:
      'bg-[#364C84] text-[#FFFDF5] hover:bg-[#E7F1A8] hover:text-[#0B1126] border border-[#364C84]',
    previewBg: 'bg-[#FFFDF5]',
  },
  {
    surface: 'bg-[#FFFDF5]',
    text: 'text-[#0B1126]',
    mutedText: 'text-[#0B1126]/78',
    border: 'border-[#364C84]',
    pillBg: 'bg-[#E7F1A8]',
    pillText: 'text-[#0B1126]',
    buttonClass:
      'bg-[#364C84] text-[#FFFDF5] hover:bg-[#95B1EE] hover:text-[#0B1126] border border-[#364C84]',
    previewBg: 'bg-[#95B1EE]/25',
  },
  {
    surface: 'bg-[#E7F1A8]',
    text: 'text-[#0B1126]',
    mutedText: 'text-[#0B1126]/80',
    border: 'border-[#364C84]',
    pillBg: 'bg-[#FFFDF5]',
    pillText: 'text-[#364C84]',
    buttonClass:
      'bg-[#364C84] text-[#FFFDF5] hover:bg-[#FFFDF5] hover:text-[#364C84] border border-[#364C84]',
    previewBg: 'bg-[#FFFDF5]',
  },
  {
    surface: 'bg-[#364C84]',
    text: 'text-[#FFFDF5]',
    mutedText: 'text-[#FFFDF5]/85',
    border: 'border-[#0E2375]',
    pillBg: 'bg-[#E7F1A8]',
    pillText: 'text-[#0B1126]',
    buttonClass:
      'bg-[#E7F1A8] text-[#0B1126] hover:bg-[#95B1EE] hover:text-[#0B1126] border border-[#E7F1A8]',
    previewBg: 'bg-[#FFFDF5]/10',
  },
];

function CardThumbnail({ project, theme }: { project: Project; theme: CardTheme }) {
  if (project.coverImage) {
    return (
      <img
        src={project.coverImage}
        alt={project.title}
        loading="lazy"
        className="h-full w-full object-cover object-top"
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col justify-between p-5 md:p-7 ${theme.previewBg}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`rounded-full border border-[#364C84]/40 px-3 py-1 font-display text-[11px] font-bold tracking-[0.14em] uppercase ${theme.pillBg} ${theme.pillText}`}
        >
          {project.slotCode}
        </span>
        <span className={`font-sans text-[11px] font-semibold tracking-[0.12em] uppercase ${theme.mutedText}`}>
          {project.year}
        </span>
      </div>

      <div aria-hidden="true" className="my-auto py-3">
        {project.category === 'design' ? (
          <svg viewBox="0 0 260 130" className="mx-auto w-full max-w-[240px]">
            <rect
              x="6"
              y="10"
              width="112"
              height="110"
              rx="12"
              fill="#FFFDF5"
              stroke="#364C84"
              strokeWidth="2.5"
            />
            <circle cx="62" cy="65" r="28" fill="#95B1EE" stroke="#364C84" strokeWidth="2.5" />
            <rect x="134" y="18" width="118" height="46" rx="10" fill="#364C84" />
            <rect
              x="134"
              y="76"
              width="86"
              height="32"
              rx="16"
              fill="#E7F1A8"
              stroke="#364C84"
              strokeWidth="2.5"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 260 130" className="mx-auto w-full max-w-[240px]">
            <rect x="6" y="12" width="248" height="106" rx="12" fill="#0B1126" />
            <circle cx="26" cy="30" r="4" fill="#E7F1A8" />
            <circle cx="40" cy="30" r="4" fill="#95B1EE" />
            <circle cx="54" cy="30" r="4" fill="#FFFDF5" />
            <rect x="24" y="52" width="116" height="10" rx="5" fill="#FFFDF5" />
            <rect x="24" y="72" width="174" height="10" rx="5" fill="#95B1EE" />
            <rect x="24" y="92" width="88" height="10" rx="5" fill="#E7F1A8" />
          </svg>
        )}
      </div>

      <p className={`font-sans text-[11px] font-medium ${theme.mutedText}`}>
        Editable slot in <code className="font-mono">src/data/projects.ts</code>
      </p>
    </div>
  );
}

export interface ParallaxCardItemProps {
  project: Project;
  index: number;
  themeIndex: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  onSeeMore: (project: Project) => void;
}

export function ParallaxCardItem({
  project,
  index,
  themeIndex,
  progress,
  range,
  targetScale,
  onSeeMore,
}: ParallaxCardItemProps) {
  const reducedMotion = useReducedMotion();
  const scale = useTransform(progress, range, [1, reducedMotion ? 1 : targetScale]);
  const fallbackTheme = cardThemes[themeIndex % cardThemes.length];
  const theme = project.cardTheme
    ? {
        ...fallbackTheme,
        ...project.cardTheme,
      }
    : fallbackTheme;

  return (
    <div
      className="sticky top-[80px] pb-5 md:top-[90px] md:pb-8"
      style={{
        paddingTop: `${index * 10}px`,
      }}
    >
      <motion.article
        style={{ scale }}
        className={`relative origin-top rounded-[18px] border-2 p-4 shadow-[0_10px_26px_rgba(11,17,38,0.08)] md:rounded-[20px] md:p-5 ${theme.surface} ${theme.border} ${theme.text}`}
      >
        <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-12 md:gap-5">
          {/* Left Column: Title, Description, View Project */}
          <div className="flex flex-col justify-between md:col-span-6">
            <div>
              <h3 className="font-display text-xl leading-[1.12] font-bold tracking-[-0.025em] md:text-2xl">
                {project.title}
              </h3>

              <p
                className={`mt-2 max-w-md font-sans text-xs leading-[1.55] md:text-sm ${theme.mutedText}`}
              >
                {project.summary}
              </p>
            </div>

            <div className="mt-4">
              <motion.button
                type="button"
                onClick={() => onSeeMore(project)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className={`inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-[16px] px-4 py-2 font-sans text-xs font-bold tracking-[0.12em] uppercase transition-colors duration-200 ${theme.buttonClass}`}
              >
                <span>View Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.button>
            </div>
          </div>

          {/* Right Column: Compact Thumbnail */}
          <div className="md:col-span-6">
            <div className="aspect-[16/9] max-h-[210px] w-full overflow-hidden rounded-xl border border-[#364C84]/35">
              <CardThumbnail project={project} theme={theme} />
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
