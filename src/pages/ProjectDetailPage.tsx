import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { projects } from '../data/projects';
import { RevealWords } from '../components/animation/RevealWords';
import { ScrollReveal } from '../components/animation/ScrollReveal';
import { Button } from '../components/ui/Button';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? projects[index] : undefined;

  useEffect(() => {
    if (project) {
      document.title = `${project.title} | Collections | HANIN®`;
    } else {
      document.title = 'Project Not Found | HANIN®';
    }
  }, [project]);

  if (!project) {
    return (
      <div className="editorial-container py-20 md:py-28">
        <h1 className="font-display text-4xl font-bold text-[var(--color-deep-blue)] md:text-5xl">
          Project slot not found.
        </h1>
        <p className="mt-4 max-w-md font-sans text-base text-[var(--color-ink)]/80">
          The requested collection entry does not exist in{' '}
          <code className="font-mono text-sm">src/data/projects.ts</code>.
        </p>
        <div className="mt-8">
          <Button to="/collections" variant="primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Collections</span>
          </Button>
        </div>
      </div>
    );
  }

  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <div className="editorial-container py-10 md:py-16">
      <div className="mb-8">
        <Link
          to="/collections"
          className="inline-flex min-h-11 items-center gap-2 font-sans text-xs font-bold tracking-[0.16em] text-[var(--color-deep-blue)] uppercase transition-colors hover:text-[var(--color-ink)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Collections</span>
        </Link>
      </div>

      {/* Hero Header */}
      <header className="border-b border-[var(--color-hairline)] pb-10">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-[var(--color-deep-blue)] bg-[var(--color-lime-cream)] px-3.5 py-1 font-sans text-xs font-bold tracking-[0.14em] text-[var(--color-deep-blue)] uppercase">
            {project.categoryLabel}
          </span>
          <span className="font-sans text-xs font-semibold tracking-[0.14em] text-[var(--color-ink)]/65 uppercase">
            {project.discipline} · {project.year}
          </span>
        </div>

        <RevealWords
          text={project.title}
          as="h1"
          immediate
          className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.94] font-bold tracking-[-0.035em] text-[var(--color-deep-blue)]"
        />
      </header>

      {/* Main Visual Canvas */}
      <ScrollReveal immediate delay={0.14} className="mt-10">
        {project.coverImage ? (
          <div className="overflow-hidden rounded-[var(--card-radius)] border border-[var(--color-hairline-strong)] bg-[var(--color-warm-surface)]">
            <img
              src={project.coverImage}
              alt={project.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex aspect-[16/9] flex-col justify-between rounded-[var(--card-radius)] border-2 border-dashed border-[var(--color-deep-blue)]/45 bg-[var(--color-warm-surface)] p-8 md:p-14">
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-[var(--color-deep-blue)] bg-[var(--color-warm-white)] px-3.5 py-1 font-display text-xs font-bold tracking-[0.16em] text-[var(--color-deep-blue)] uppercase">
                {project.slotCode}
              </span>
              <span className="font-sans text-xs font-semibold tracking-[0.14em] text-[var(--color-ink)]/65 uppercase">
                Editable Placeholder
              </span>
            </div>
            <div className="my-auto max-w-xl">
              <h2 className="font-display text-2xl font-bold text-[var(--color-deep-blue)] md:text-3xl">
                Ready for Project Visuals
              </h2>
              <p className="mt-3 font-sans text-sm leading-[1.6] text-[var(--color-ink)]/80 md:text-base">
                Add <code className="font-mono text-xs">coverImage</code> and{' '}
                <code className="font-mono text-xs">gallery</code> image paths inside{' '}
                <code className="font-mono text-xs">src/data/projects.ts</code> to showcase your
                actual screenshots, wireframes, posters, or system diagrams here.
              </p>
            </div>
          </div>
        )}
      </ScrollReveal>

      {/* Overview & Details */}
      <div className="mt-12 grid grid-cols-1 gap-8 border-b border-[var(--color-hairline)] pb-14 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--color-deep-blue)]">
            Overview
          </h2>
          <p className="mt-4 font-sans text-base leading-[1.7] text-[var(--color-ink)]/85">
            {project.summary}
          </p>
        </div>

        <aside className="rounded-[var(--card-radius)] border border-[var(--color-hairline-strong)] bg-[var(--color-warm-surface)] p-6 md:col-span-5">
          <h3 className="font-display text-sm font-bold tracking-[0.16em] text-[var(--color-deep-blue)] uppercase">
            Project Metadata
          </h3>
          <dl className="mt-4 space-y-3 font-sans text-sm">
            <div className="flex justify-between gap-4 border-b border-[var(--color-hairline)] pb-2">
              <dt className="text-[var(--color-ink)]/65">Category</dt>
              <dd className="font-semibold text-[var(--color-deep-blue)]">
                {project.categoryLabel}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[var(--color-hairline)] pb-2">
              <dt className="text-[var(--color-ink)]/65">Discipline</dt>
              <dd className="font-semibold text-[var(--color-deep-blue)]">
                {project.discipline}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--color-ink)]/65">Year</dt>
              <dd className="font-semibold text-[var(--color-deep-blue)]">{project.year}</dd>
            </div>
          </dl>

          {project.links.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--color-deep-blue)] bg-[var(--color-warm-white)] px-4 py-2 font-sans text-xs font-bold tracking-[0.12em] text-[var(--color-deep-blue)] uppercase transition-colors hover:bg-[var(--color-sky-blue)]"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : null}
        </aside>
      </div>

      {/* Gallery Grid if supplied */}
      {project.gallery.length > 0 ? (
        <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {project.gallery.map((imgSrc, idx) => (
            <div
              key={imgSrc}
              className="overflow-hidden rounded-[var(--card-radius)] border border-[var(--color-hairline-strong)]"
            >
              <img
                src={imgSrc}
                alt={`${project.title} gallery ${idx + 1}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </section>
      ) : null}

      {/* Next / Previous Navigation */}
      <nav
        aria-label="Adjacent collection slots"
        className="mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
      >
        <Link
          to={`/collections/${prevProject.slug}`}
          className="group inline-flex items-center gap-3 rounded-2xl border border-[var(--color-hairline-strong)] bg-[var(--color-warm-white)] px-5 py-4 transition-colors hover:border-[var(--color-deep-blue)]"
        >
          <ArrowLeft className="h-4 w-4 text-[var(--color-deep-blue)]" aria-hidden="true" />
          <div>
            <p className="font-sans text-[11px] font-bold tracking-[0.14em] text-[var(--color-ink)]/60 uppercase">
              Previous
            </p>
            <p className="font-display text-base font-bold text-[var(--color-deep-blue)]">
              {prevProject.title}
            </p>
          </div>
        </Link>

        <Link
          to={`/collections/${nextProject.slug}`}
          className="group inline-flex items-center justify-end gap-3 rounded-2xl border border-[var(--color-hairline-strong)] bg-[var(--color-warm-white)] px-5 py-4 text-right transition-colors hover:border-[var(--color-deep-blue)]"
        >
          <div>
            <p className="font-sans text-[11px] font-bold tracking-[0.14em] text-[var(--color-ink)]/60 uppercase">
              Next
            </p>
            <p className="font-display text-base font-bold text-[var(--color-deep-blue)]">
              {nextProject.title}
            </p>
          </div>
          <ArrowRight className="h-4 w-4 text-[var(--color-deep-blue)]" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
