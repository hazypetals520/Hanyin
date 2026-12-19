import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, ChevronLeft, ChevronRight, Clock, ExternalLink } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import {
  SpatialCardCarousel,
  type SpatialCardItem,
} from '../components/ui/spatial-card-carousel';
import { awards } from '../data/awards';
import type { AwardAccent } from '../types/award';

const accentStyles: Record<
  AwardAccent,
  { badgeBg: string; badgeText: string; imageBg: string }
> = {
  sky: {
    badgeBg: 'bg-[var(--color-sky-blue)]',
    badgeText: 'text-[var(--color-ink)]',
    imageBg: '#f7f5ee',
  },
  lime: {
    badgeBg: 'bg-[var(--color-lime-cream)]',
    badgeText: 'text-[var(--color-deep-blue)]',
    imageBg: '#efece2',
  },
  coral: {
    badgeBg: 'bg-[var(--color-coral)]',
    badgeText: 'text-[var(--color-warm-white)]',
    imageBg: '#f7f5ee',
  },
};

export function AwardsPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = awards.length;
  const activeAward = awards[activeIndex] ?? awards[0];
  const activeAccent = accentStyles[activeAward.accent];

  const carouselItems = useMemo<SpatialCardItem[]>(
    () =>
      awards.map((award) => ({
        id: award.id,
        title: award.title,
        subtitle: award.rank,
        image: award.image,
        imageAlt: award.imageAlt,
        imageBg: accentStyles[award.accent].imageBg,
        imageFit: 'contain',
      })),
    [],
  );

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section id="awards" className="editorial-container py-20 sm:py-24 md:py-24">
      <SectionHeading
        title="AWARDS"
        as="h2"
        titleId="awards-title"
        align="center"
      />

      <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 items-center gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Active Award Details & Controls */}
        <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeAward.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display text-4xl leading-none font-bold tracking-[-0.04em] text-[var(--color-deep-blue)]/25 md:text-5xl">
                  {activeAward.number}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-[14px] border border-[var(--color-deep-blue)]/25 px-3.5 py-1.5 font-sans text-xs font-bold tracking-[0.08em] uppercase ${activeAccent.badgeBg} ${activeAccent.badgeText}`}
                >
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activeAward.rank}</span>
                </span>
              </div>

              <div>
                <h3 className="font-display text-3xl leading-[1.04] font-bold tracking-[-0.03em] text-[var(--color-deep-blue)] md:text-4xl">
                  {activeAward.title}
                </h3>
                {activeAward.description ? (
                  <p className="mt-3 max-w-md font-sans text-sm leading-[1.65] text-[var(--color-ink)]/82 md:text-base">
                    {activeAward.description}
                  </p>
                ) : null}
              </div>

              {/* Certificate status / external links */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {activeAward.certificateUrl ? (
                  <a
                    href={activeAward.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-[16px] border border-[var(--color-deep-blue)] bg-[var(--color-deep-blue)] px-4 py-2 font-sans text-xs font-bold tracking-[0.1em] text-[var(--color-warm-white)] uppercase transition-colors hover:bg-[var(--color-lime-cream)] hover:text-[var(--color-deep-blue)]"
                  >
                    <span>{activeAward.certificateLabel ?? 'View Certificate'}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}

                {activeAward.certificateStatus ? (
                  <span className="inline-flex min-h-10 items-center gap-2 rounded-[16px] border border-dashed border-[var(--color-deep-blue)]/45 bg-[var(--color-warm-surface)] px-4 py-2 font-sans text-xs font-semibold tracking-[0.06em] text-[var(--color-deep-blue)]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{activeAward.certificateStatus}</span>
                  </span>
                ) : null}

                {activeAward.instagramUrl ? (
                  <a
                    href={activeAward.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-[16px] border border-[var(--color-deep-blue)] bg-[var(--color-warm-white)] px-4 py-2 font-sans text-xs font-bold tracking-[0.1em] text-[var(--color-deep-blue)] uppercase transition-colors hover:bg-[var(--color-sky-blue)] hover:text-[var(--color-ink)]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                    <span>View Post</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Award Switcher Controls (only the 3 accessible awards) */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-hairline)] pt-5">
            <div className="flex items-center gap-2" role="tablist" aria-label="Select award">
              {awards.map((award, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={award.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`${award.number} ${award.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`inline-flex h-10 min-w-10 cursor-pointer items-center justify-center rounded-[14px] border px-3 font-display text-xs font-bold tracking-[0.1em] transition-colors ${
                      isSelected
                        ? 'border-[var(--color-deep-blue)] bg-[var(--color-deep-blue)] text-[var(--color-warm-white)]'
                        : 'border-[var(--color-hairline-strong)] bg-[var(--color-warm-white)] text-[var(--color-deep-blue)] hover:bg-[var(--color-lime-cream)]'
                    }`}
                  >
                    {award.number}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous award"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[14px] border border-[var(--color-hairline-strong)] bg-[var(--color-warm-white)] text-[var(--color-deep-blue)] transition-colors hover:border-[var(--color-deep-blue)] hover:bg-[var(--color-lime-cream)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next award"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[14px] border border-[var(--color-hairline-strong)] bg-[var(--color-warm-white)] text-[var(--color-deep-blue)] transition-colors hover:border-[var(--color-deep-blue)] hover:bg-[var(--color-lime-cream)]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Spatial Card Carousel (3 interactive awards + 6 decorative cards) */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <SpatialCardCarousel
            items={carouselItems}
            activeIndex={activeIndex}
            onActiveChange={(index) => setActiveIndex(index)}
            autoPlay
            interval={4200}
            pauseOnHover
            theme="light"
            ariaLabel="Awards 3D orbital gallery"
          />
        </div>
      </div>
    </section>
  );
}
