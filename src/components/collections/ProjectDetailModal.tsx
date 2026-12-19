import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, Maximize2, X } from 'lucide-react';
import type { Project } from '../../types/project';
import { useLenis } from '../../hooks/useLenis';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const [fullImageProjectId, setFullImageProjectId] = useState<string | null>(null);
  const isFullImageOpen = Boolean(project?.coverImage && fullImageProjectId === project.id);
  const { stopScroll, startScroll } = useLenis();

  useEffect(() => {
    if (project) {
      stopScroll();
    } else {
      startScroll();
    }

    return () => {
      startScroll();
    };
  }, [project, stopScroll, startScroll]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isFullImageOpen) {
          setFullImageProjectId(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, isFullImageOpen, onClose]);

  const handleCloseAll = () => {
    setFullImageProjectId(null);
    onClose();
  };

  return (
    <>
      <AnimatePresence>
        {project ? (
          <motion.div
            key="project-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                handleCloseAll();
              }
            }}
            className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto overscroll-contain bg-[#0b1126]/72 p-4 backdrop-blur-sm md:p-6"
          >
            <motion.div
              key={project.id}
              data-lenis-prevent
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="my-auto max-h-[88dvh] w-[min(94vw,840px)] overflow-y-auto overscroll-contain rounded-2xl border-2 border-[var(--color-deep-blue)] bg-[var(--color-warm-white)] p-6 text-[var(--color-ink)] shadow-2xl md:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--color-hairline)] pb-4">
                <div>
                  <h2
                    id="project-modal-title"
                    className="font-display text-2xl font-bold tracking-[-0.025em] text-[var(--color-deep-blue)] md:text-3xl"
                  >
                    {project.title}
                  </h2>
                </div>

                <button
                  type="button"
                  autoFocus
                  onClick={handleCloseAll}
                  aria-label="Close project details"
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[14px] border border-[var(--color-deep-blue)] text-[var(--color-deep-blue)] transition-colors hover:bg-[var(--color-deep-blue)] hover:text-[var(--color-warm-white)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6">
                {project.coverImage ? (
                  <button
                    type="button"
                    onClick={() => setFullImageProjectId(project.id)}
                    aria-label={`View full image for ${project.title}`}
                    className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-[var(--color-hairline-strong)] bg-[var(--color-warm-surface)]"
                  >
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="max-h-[48dvh] w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-[14px] border border-[var(--color-deep-blue)] bg-[var(--color-warm-white)]/92 px-3 py-1.5 font-sans text-[11px] font-bold tracking-[0.08em] text-[var(--color-deep-blue)] uppercase shadow-sm backdrop-blur-sm">
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      <span>View Full Image</span>
                    </span>
                  </button>
                ) : (
                  <div className="flex aspect-[16/9] flex-col justify-between rounded-xl border-2 border-dashed border-[var(--color-deep-blue)]/45 bg-[var(--color-warm-surface)] p-6 md:p-8">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-[var(--color-deep-blue)] bg-[var(--color-warm-white)] px-3 py-1 font-display text-xs font-bold tracking-[0.16em] text-[var(--color-deep-blue)] uppercase">
                        {project.slotCode}
                      </span>
                      <span className="font-sans text-xs font-semibold tracking-[0.14em] text-[var(--color-ink)]/65 uppercase">
                        {project.year}
                      </span>
                    </div>
                    <p className="font-sans text-sm text-[var(--color-ink)]/80">
                      Add <code className="font-mono text-xs">coverImage</code> and{' '}
                      <code className="font-mono text-xs">gallery</code> in{' '}
                      <code className="font-mono text-xs">src/data/projects.ts</code> to display
                      project visuals here.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="space-y-4 md:col-span-7">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--color-deep-blue)]">
                      Overview
                    </h3>
                    <p className="mt-2 font-sans text-sm leading-[1.65] text-[var(--color-ink)]/85 md:text-base">
                      {project.summary}
                    </p>
                  </div>

                  {project.problem ? (
                    <div className="rounded-xl border border-[var(--color-hairline-strong)] bg-[var(--color-warm-surface)] p-4">
                      <h4 className="font-display text-xs font-bold tracking-[0.12em] text-[var(--color-deep-blue)] uppercase">
                        01 / The Problem
                      </h4>
                      <p className="mt-1.5 font-sans text-sm leading-[1.6] text-[var(--color-ink)]/85">
                        {project.problem}
                      </p>
                    </div>
                  ) : null}

                  {project.solution ? (
                    <div className="rounded-xl border border-[var(--color-hairline-strong)] bg-[var(--color-warm-surface)] p-4">
                      <h4 className="font-display text-xs font-bold tracking-[0.12em] text-[var(--color-deep-blue)] uppercase">
                        02 / The Solution
                      </h4>
                      <p className="mt-1.5 font-sans text-sm leading-[1.6] text-[var(--color-ink)]/85">
                        {project.solution}
                      </p>
                    </div>
                  ) : null}

                  {project.role ? (
                    <div className="rounded-xl border-2 border-dashed border-[var(--color-deep-blue)]/55 bg-[var(--color-lime-cream)]/45 p-4">
                      <h4 className="font-display text-xs font-bold tracking-[0.12em] text-[var(--color-deep-blue)] uppercase">
                        My Role &amp; Contribution
                      </h4>
                      <p className="mt-1.5 font-sans text-sm leading-[1.6] font-medium text-[var(--color-ink)]">
                        {project.role}
                      </p>
                    </div>
                  ) : null}
                </div>

                <div className="rounded-xl border border-[var(--color-hairline-strong)] bg-[var(--color-warm-surface)] p-4 md:col-span-5">
                  <dl className="space-y-2.5 font-sans text-xs">
                    {project.recognition ? (
                      <div className="flex flex-col gap-1 border-b border-[var(--color-hairline)] pb-2">
                        <dt className="text-[var(--color-ink)]/65">Recognition</dt>
                        <dd className="font-semibold text-[var(--color-deep-blue)]">
                          {project.recognition}
                        </dd>
                      </div>
                    ) : null}
                    <div className="flex justify-between gap-2 border-b border-[var(--color-hairline)] pb-2">
                      <dt className="text-[var(--color-ink)]/65">Category</dt>
                      <dd className="font-semibold text-[var(--color-deep-blue)]">
                        {project.categoryLabel}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2 border-b border-[var(--color-hairline)] pb-2 last:border-b-0 last:pb-0">
                      <dt className="text-[var(--color-ink)]/65">Context / Year</dt>
                      <dd className="font-semibold text-[var(--color-deep-blue)]">{project.year}</dd>
                    </div>
                  </dl>

                  {project.tools && project.tools.length > 0 ? (
                    <div className="mt-4 border-t border-[var(--color-hairline)] pt-3">
                      <p className="font-display text-[11px] font-bold tracking-[0.12em] text-[var(--color-deep-blue)] uppercase">
                        Tools &amp; Technologies
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {project.tools.map((tool) => (
                          <li
                            key={tool}
                            className="rounded-[10px] border border-[var(--color-hairline-strong)] bg-[var(--color-warm-white)] px-2.5 py-1 font-sans text-[11px] font-semibold text-[var(--color-deep-blue)]"
                          >
                            {tool}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {project.links.length > 0 ? (
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--color-hairline)] pt-3">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-[16px] border border-[var(--color-deep-blue)] bg-[var(--color-warm-white)] px-3 py-1.5 font-sans text-[11px] font-bold tracking-[0.1em] text-[var(--color-deep-blue)] uppercase hover:bg-[var(--color-sky-blue)]"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Full-screen Lightbox for viewing the complete uncropped project image */}
      <AnimatePresence>
        {isFullImageOpen && project?.coverImage ? (
          <motion.div
            key="full-image-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`Full image preview: ${project.title}`}
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setFullImageProjectId(null);
              }
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto overscroll-contain bg-[#0b1126]/82 p-4 backdrop-blur-sm md:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="my-auto max-h-[94dvh] w-[min(96vw,1120px)] overflow-y-auto overscroll-contain rounded-2xl border-2 border-[var(--color-deep-blue)] bg-[var(--color-warm-white)] p-4 text-[var(--color-ink)] shadow-2xl md:p-6"
            >
              <div className="flex flex-col items-center">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="max-h-[78dvh] w-auto max-w-full rounded-xl border border-[var(--color-hairline-strong)] object-contain"
                />
                <div className="mt-5 flex w-full justify-center">
                  <button
                    type="button"
                    autoFocus
                    onClick={() => setFullImageProjectId(null)}
                    className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[18px] border border-[var(--color-deep-blue)] bg-[var(--color-deep-blue)] px-8 py-2.5 font-sans text-xs font-bold tracking-[0.16em] text-[var(--color-warm-white)] uppercase transition-colors hover:bg-[var(--color-lime-cream)] hover:text-[var(--color-deep-blue)]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
