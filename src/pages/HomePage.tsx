import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HomeHero } from '../components/home/HomeHero';
import { RevealWords } from '../components/animation/RevealWords';
import { ScrollReveal } from '../components/animation/ScrollReveal';
import { ProjectCard } from '../components/cards/ProjectCard';
import { Button } from '../components/ui/Button';
import { projects } from '../data/projects';

const pillars = [
  {
    code: '01',
    title: 'Design Craft',
    description:
      'Exploring UI/UX interfaces, graphic design, posters, and editorial typography.',
    accent: 'bg-[var(--color-sky-blue)]',
  },
  {
    code: '02',
    title: 'Technical Curiosity',
    description:
      'Building web applications, programming experiments, and networking systems.',
    accent: 'bg-[var(--color-lime-cream)]',
  },
  {
    code: '03',
    title: 'Continuous Growth',
    description:
      'Rooted in structured formal education and hands-on competitive achievements.',
    accent: 'bg-[var(--color-lavender)]',
  },
];

const directory = [
  { code: '01', name: 'Collections', caption: 'UI/UX, Graphic & Code', to: '/collections' },
  { code: '02', name: 'Education', caption: 'Formal & Informal Path', to: '/education' },
  { code: '03', name: 'Awards', caption: 'Three Milestones', to: '/awards' },
  { code: '04', name: 'Contact', caption: 'Start a Conversation', to: '/contact' },
];

export function HomePage() {
  const teaserProjects = projects.filter((p) => p.featured).slice(0, 2);

  return (
    <div>
      <HomeHero />

      {/* Identity Pillars */}
      <section className="editorial-container py-16 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
          <RevealWords
            text="WHERE DESIGN MEETS CODE."
            as="h2"
            className="font-display max-w-2xl text-[clamp(2rem,4.5vw,3.5rem)] leading-[0.95] font-bold tracking-[-0.03em] text-[var(--color-deep-blue)]"
          />
          <span className="font-sans text-xs font-bold tracking-[0.16em] text-[var(--color-deep-blue)]/70 uppercase">
            Core Practice
          </span>
        </div>

        <ScrollReveal staggerChildren className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.code}
              data-stagger-item
              className="flex flex-col justify-between rounded-[var(--card-radius)] border border-[var(--color-hairline-strong)] bg-[var(--color-warm-white)] p-6 md:p-8"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-deep-blue)] font-display text-xs font-bold text-[var(--color-deep-blue)] ${pillar.accent}`}
                  >
                    {pillar.code}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--color-deep-blue)]">
                  {pillar.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-[1.6] text-[var(--color-ink)]/80 md:text-base">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </ScrollReveal>
      </section>

      {/* Selected Work Teaser */}
      <section className="border-y border-[var(--color-hairline)] bg-[var(--color-warm-surface)] py-16 md:py-24">
        <div className="editorial-container">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
            <div>
              <p className="mb-3 font-sans text-xs font-bold tracking-[0.18em] text-[var(--color-deep-blue)] uppercase">
                Selected Slots
              </p>
              <RevealWords
                text="COLLECTIONS PREVIEW"
                as="h2"
                className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[0.95] font-bold tracking-[-0.03em] text-[var(--color-deep-blue)]"
              />
            </div>

            <Button to="/collections" variant="secondary">
              <span>View All Collections</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
            {teaserProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                gridClassName={idx === 0 ? 'md:col-span-7' : 'md:col-span-5'}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Navigation Index */}
      <section className="editorial-container py-16 md:py-24">
        <div className="mb-8 flex items-center justify-between">
          <p className="font-sans text-xs font-bold tracking-[0.18em] text-[var(--color-deep-blue)] uppercase">
            Explore Portfolio
          </p>
          <span className="font-sans text-xs font-medium text-[var(--color-ink)]/60">
            04 Sections
          </span>
        </div>

        <ul className="divide-y divide-[var(--color-hairline-strong)] border-y border-[var(--color-hairline-strong)]">
          {directory.map((entry) => (
            <li key={entry.to}>
              <Link
                to={entry.to}
                className="group flex items-center justify-between gap-4 py-6 transition-colors md:py-8"
              >
                <div className="flex items-baseline gap-4 md:gap-8">
                  <span className="font-display text-sm font-bold tracking-[0.16em] text-[var(--color-deep-blue)]/65">
                    {entry.code}
                  </span>
                  <motion.span
                    whileHover={{ x: 6 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className="font-display text-[clamp(2rem,5vw,3.75rem)] leading-[0.95] font-bold tracking-[-0.03em] text-[var(--color-deep-blue)] group-hover:text-[var(--color-ink)]"
                  >
                    {entry.name}
                  </motion.span>
                </div>

                <div className="flex items-center gap-4">
                  <span className="hidden font-sans text-xs font-semibold tracking-[0.14em] text-[var(--color-ink)]/65 uppercase sm:inline">
                    {entry.caption}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-deep-blue)] text-[var(--color-deep-blue)] transition-colors duration-200 group-hover:bg-[var(--color-lime-cream)]"
                  >
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
