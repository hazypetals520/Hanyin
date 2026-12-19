import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from '../components/ui/SectionHeading';
import { CategorySwitcher } from '../components/ui/CategorySwitcher';
import { Timeline, type TimelineEntry } from '../components/ui/timeline';
import smkn7Img from '../assets/smkn7-semarang.jpg';
import {
  educationCategories,
  formalEducation,
  informalEducation,
  informalTracks,
} from '../data/education';
import type { EducationCategory } from '../types/education';

export function EducationPage() {
  const [activeTab, setActiveTab] = useState<EducationCategory>('formal');

  const timelineItems = useMemo<TimelineEntry[]>(
    () =>
      formalEducation.map((item, idx) => ({
        id: item.id,
        period: `${item.startYear} — ${item.endYear}`,
        title: item.institution,
        lane: idx % 2 === 0 ? 'top' : 'bottom',
      })),
    [],
  );

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [activeTab]);

  return (
    <section
      id="education"
      className="dark-surface relative bg-[var(--color-deep-blue)] pt-24 pb-20 text-[var(--color-warm-white)] sm:pt-28 sm:pb-24 md:pt-20 md:pb-16"
    >
      <div className="editorial-container">
        <SectionHeading
          title="EDUCATION"
          as="h2"
          titleId="education-title"
          align="center"
          tone="dark"
          bordered={false}
        />

        <div className="mt-6 flex justify-center md:mt-8">
          <CategorySwitcher
            options={educationCategories}
            activeId={activeTab}
            onChange={setActiveTab}
            ariaLabel="Education categories"
            layoutGroupId="education"
            tone="dark"
          />
        </div>
      </div>

      <div
        role="tabpanel"
        id={`panel-education-${activeTab}`}
        aria-labelledby={`tab-education-${activeTab}`}
        className="mt-6 md:mt-8"
      >
        {activeTab === 'formal' ? (
          <Timeline
            items={timelineItems}
            title="Formal Journey"
            periodLabel="2015 — PRESENT"
            backgroundColor="var(--color-deep-blue, #0e2375)"
            textColor="var(--color-warm-white, #f7f5ee)"
            mutedTextColor="rgba(247, 245, 238, 0.78)"
            activeColor="var(--color-lime-cream, #e6f49b)"
            imageUrl={smkn7Img}
            imageAlt="Vocational High School 7 Semarang (SMKN 7 Semarang)"
            duration={1.1}
          />
        ) : (
          <div className="editorial-container py-6 md:py-10">
            <motion.div
              key="informal"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-3xl"
            >
              {informalEducation.length > 0 ? (
                <div
                  className={
                    informalEducation.length === 1
                      ? 'mx-auto flex max-w-3xl justify-center'
                      : 'grid grid-cols-1 gap-6 md:grid-cols-2'
                  }
                >
                  {informalEducation.map((item, idx) => (
                    <motion.article
                      key={item.id}
                      whileHover={{ y: -4 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                      className={`group relative w-full overflow-hidden rounded-[22px] border border-[var(--color-warm-white)]/16 bg-gradient-to-br from-[#1b38a3] via-[#13297d] to-[#0b1854] shadow-[0_24px_60px_rgba(6,13,44,0.45)] ${
                        informalEducation.length === 1 ? 'max-w-[720px]' : ''
                      }`}
                    >
                      {/* Subtle ambient glow accents for depth */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full bg-[var(--color-sky-blue)]/18 blur-3xl transition-opacity duration-300 group-hover:opacity-90"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-24 -left-16 h-52 w-52 rounded-full bg-[var(--color-lime-cream)]/14 blur-3xl"
                      />

                      <div className="relative flex flex-col items-center justify-center gap-6 p-6 text-center sm:flex-row sm:items-center sm:gap-7 sm:p-7 sm:text-left">
                        {/* Visual Emblem Column */}
                        {item.image ? (
                          <div className="relative flex shrink-0 items-center justify-center">
                            <div className="relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-[18px] border-2 border-[var(--color-warm-white)]/20 bg-[#b30816] shadow-[0_14px_30px_rgba(6,13,44,0.4)] transition-transform duration-300 group-hover:scale-[1.03] group-hover:-rotate-1 sm:h-44 sm:w-44">
                              <img
                                src={item.image}
                                alt={item.imageAlt ?? item.provider ?? item.title}
                                className="h-full w-full object-contain object-center"
                              />
                            </div>
                            <span
                              aria-hidden="true"
                              className="absolute -top-2.5 -left-2.5 inline-flex h-8 w-8 items-center justify-center rounded-[10px] border border-[var(--color-deep-blue)] bg-[var(--color-lime-cream)] font-display text-xs font-bold text-[var(--color-deep-blue)] shadow-md"
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                          </div>
                        ) : null}

                        {/* Editorial Detail Column */}
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                              <span className="rounded-[10px] bg-[var(--color-lime-cream)] px-3 py-1 font-sans text-[11px] font-bold tracking-[0.12em] text-[var(--color-deep-blue)] uppercase">
                                {item.category}
                              </span>
                              {item.year ? (
                                <span className="rounded-[10px] border border-dashed border-[var(--color-sky-blue)]/55 bg-[#0b1126]/30 px-3 py-1 font-display text-[11px] font-semibold tracking-[0.1em] text-[var(--color-sky-blue)] uppercase">
                                  {item.year}
                                </span>
                              ) : null}
                            </div>

                            <h3 className="font-display mt-4 text-2xl leading-[1.08] font-bold tracking-[-0.025em] text-[var(--color-warm-white)] md:text-[1.75rem]">
                              {item.title}
                            </h3>

                            {item.provider ? (
                              <p className="mt-1.5 font-sans text-sm font-semibold text-[var(--color-lime-cream)]/95">
                                {item.provider}
                              </p>
                            ) : null}

                            {item.description ? (
                              <p className="mt-3 font-sans text-sm leading-[1.6] text-[var(--color-warm-white)]/82">
                                {item.description}
                              </p>
                            ) : null}
                          </div>

                          {item.highlights && item.highlights.length > 0 ? (
                            <div className="mt-5 border-t border-dashed border-[var(--color-warm-white)]/18 pt-4">
                              <ul className="flex flex-wrap justify-center gap-2 sm:justify-start">
                                {item.highlights.map((tag) => (
                                  <li
                                    key={tag}
                                    className="rounded-[10px] border border-[var(--color-warm-white)]/16 bg-[var(--color-warm-white)]/8 px-2.5 py-1 font-sans text-[11px] font-medium tracking-[0.04em] text-[var(--color-warm-white)]/90"
                                  >
                                    {tag}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              ) : (
                <div className="rounded-[var(--card-radius)] bg-[#152d8b] p-8 md:p-12">
                  <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
                    <div className="max-w-xl">
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-lime-cream)] text-[var(--color-deep-blue)]">
                        <BookOpen className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--color-warm-white)] md:text-3xl">
                        Informal Learning Log — Ready to Populate
                      </h3>
                      <p className="mt-3 font-sans text-base leading-[1.6] text-[var(--color-warm-white)]/80">
                        No informal education records have been added yet. Add verified entries
                        inside{' '}
                        <code className="rounded bg-[#0b1126]/50 px-1.5 py-0.5 font-mono text-xs text-[var(--color-lime-cream)]">
                          src/data/education.ts
                        </code>{' '}
                        under{' '}
                        <code className="font-mono text-xs text-[var(--color-lime-cream)]">
                          informalEducation
                        </code>
                        .
                      </p>
                    </div>

                    <div className="w-full max-w-sm rounded-2xl bg-[#0b1126]/35 p-6">
                      <p className="font-display text-xs font-bold tracking-[0.16em] text-[var(--color-lime-cream)] uppercase">
                        Supported Categories
                      </p>
                      <ul className="mt-4 space-y-2.5">
                        {informalTracks.map((track, idx) => (
                          <li
                            key={track}
                            className="flex items-center justify-between border-b border-[var(--color-hairline-light)] pb-2 font-sans text-sm font-medium text-[var(--color-warm-white)] last:border-b-0 last:pb-0"
                          >
                            <span>{track}</span>
                            <span className="font-display text-xs text-[var(--color-sky-blue)]">
                              0{idx + 1}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
