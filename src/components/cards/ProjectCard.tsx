import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { Project, ProjectAccent } from '../../types/project';

const accentSurface: Record<ProjectAccent, string> = {
  sky: 'bg-[var(--color-sky-blue)]',
  lime: 'bg-[var(--color-lime-cream)]',
  lavender: 'bg-[var(--color-lavender)]',
  coral: 'bg-[var(--color-coral)]',
  mint: 'bg-[var(--color-mint)]',
};

const aspectRatioClass: Record<Project['aspect'], string> = {
  portrait: 'aspect-[4/4.3]',
  landscape: 'aspect-[16/10]',
  square: 'aspect-[4/3.6]',
  wide: 'aspect-[16/9]',
};

function PlaceholderArt({ project }: { project: Project }) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between p-6 md:p-8 ${accentSurface[project.accent]}`}
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full border border-[var(--color-deep-blue)] bg-[var(--color-warm-white)] px-3 py-1 font-display text-[11px] font-bold tracking-[0.16em] text-[var(--color-deep-blue)] uppercase">
          {project.slotCode}
        </span>
        <span className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[var(--color-ink)]/75 uppercase">
          Preview Slot
        </span>
      </div>

      {/* Editorial geometric artwork */}
      <div aria-hidden="true" className="my-auto py-4">
        {project.category === 'design' ? (
          <svg viewBox="0 0 260 120" className="w-full max-w-[260px] text-[var(--color-deep-blue)]">
            <rect
              x="4"
              y="8"
              width="112"
              height="104"
              rx="10"
              fill="#F7F5EE"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <circle cx="60" cy="60" r="28" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <rect
              x="132"
              y="18"
              width="120"
              height="44"
              rx="8"
              fill="currentColor"
            />
            <rect
              x="132"
              y="74"
              width="84"
              height="28"
              rx="14"
              fill="#F7F5EE"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 260 120" className="w-full max-w-[260px] text-[var(--color-deep-blue)]">
            <rect
              x="4"
              y="10"
              width="252"
              height="100"
              rx="12"
              fill="#0E2375"
            />
            <circle cx="24" cy="28" r="4" fill="#E6F49B" />
            <circle cx="38" cy="28" r="4" fill="#70C8FF" />
            <circle cx="52" cy="28" r="4" fill="#FF6B5B" />
            <rect x="20" y="48" width="110" height="10" rx="5" fill="#F7F5EE" />
            <rect x="20" y="68" width="168" height="10" rx="5" fill="#70C8FF" />
            <rect x="20" y="88" width="84" height="10" rx="5" fill="#E6F49B" />
          </svg>
        )}
      </div>

      <p className="font-sans text-xs font-medium text-[var(--color-ink)]/80">
        Replace with actual screenshot in <code className="font-mono text-[11px]">src/data/projects.ts</code>
      </p>
    </div>
  );
}

interface ProjectCardProps {
  project: Project;
  gridClassName?: string;
}

export function ProjectCard({ project, gridClassName = '' }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className={`group ${gridClassName}`}
    >
      <Link
        to={`/collections/${project.slug}`}
        className="block rounded-[var(--card-radius)] border border-[var(--color-hairline-strong)] bg-[var(--color-warm-white)] p-3 transition-colors duration-200 hover:border-[var(--color-deep-blue)] hover:bg-[var(--color-warm-surface)] md:p-4"
      >
        <div
          className={`relative overflow-hidden rounded-[calc(var(--card-radius)-4px)] border border-[var(--color-hairline)] ${aspectRatioClass[project.aspect]}`}
        >
          <motion.div
            className="h-full w-full"
            whileHover={{ scale: 1.035 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {project.coverImage ? (
              <img
                src={project.coverImage}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ) : (
              <PlaceholderArt project={project} />
            )}
          </motion.div>
        </div>

        <div className="mt-4 flex items-start justify-between gap-4 px-1 pb-1">
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="font-sans text-[11px] font-bold tracking-[0.14em] text-[var(--color-deep-blue)] uppercase">
                {project.discipline}
              </span>
              <span aria-hidden="true" className="text-[var(--color-ink)]/35">
                ·
              </span>
              <span className="font-sans text-[11px] font-semibold tracking-[0.12em] text-[var(--color-ink)]/65 uppercase">
                {project.year}
              </span>
            </div>
            <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--color-deep-blue)] transition-colors group-hover:text-[var(--color-ink)] md:text-2xl">
              {project.title}
            </h2>
          </div>

          <span
            aria-hidden="true"
            className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-deep-blue)] text-[var(--color-deep-blue)] transition-colors duration-200 group-hover:bg-[var(--color-deep-blue)] group-hover:text-[var(--color-lime-cream)]"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
