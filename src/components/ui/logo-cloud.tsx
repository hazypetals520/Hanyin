'use client';

import * as React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Tooltip } from '@base-ui/react/tooltip';

export type BrandLogo = {
  image?: string;
  icon?: React.ReactNode;
  name: string;
  category?: string;
};

export type LogoCloudProps = {
  brandLogos?: BrandLogo[];
  username?: string;
  githubHandle?: string;
  profileUrl?: string;
  summary?: string;
  /** Seconds for one full marquee loop */
  duration?: number;
  className?: string;
};

interface ContributionCell {
  level: 0 | 1 | 2 | 3 | 4;
  count: number;
  date: Date;
}

const CONTRIBUTION_LEVEL_STYLES: Record<ContributionCell['level'], string> = {
  0: 'bg-[#0e2375]/10',
  1: 'bg-[#95b1ee]/65',
  2: 'bg-[#70c8ff]',
  3: 'bg-[#364c84]',
  4: 'bg-[var(--color-deep-blue)]',
};

const CONTRIBUTION_LEVEL_COUNTS = [0, 1, 3, 5, 8] as const;
const CONTRIBUTION_ROWS = 6;
const CONTRIBUTION_COLUMNS = 39;
const TOTAL_CONTRIBUTION_CELLS = CONTRIBUTION_ROWS * CONTRIBUTION_COLUMNS;
const LATEST_CONTRIBUTION_DATE = new Date(2026, 11, 18);

// Weighted fallback distribution resembling realistic activity cadence
const CONTRIBUTION_LEVEL_WEIGHTS = [42, 24, 18, 11, 5];

const cx = (...classes: Array<string | false | undefined>) =>
  classes.filter(Boolean).join(' ');

const createRandom = (seed: number) => {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
};

const buildFallbackGrid = (): ContributionCell[][] => {
  const random = createRandom(5202026);

  return Array.from({ length: CONTRIBUTION_ROWS }, (_, rowIndex) =>
    Array.from({ length: CONTRIBUTION_COLUMNS }, (_, columnIndex) => {
      const roll = random() * 100;
      let cumulative = 0;
      let level: ContributionCell['level'] = 4;

      for (let i = 0; i < CONTRIBUTION_LEVEL_WEIGHTS.length; i++) {
        cumulative += CONTRIBUTION_LEVEL_WEIGHTS[i];
        if (roll < cumulative) {
          level = i as ContributionCell['level'];
          break;
        }
      }

      const daysAgo =
        TOTAL_CONTRIBUTION_CELLS - 1 - (columnIndex * CONTRIBUTION_ROWS + rowIndex);
      const date = new Date(LATEST_CONTRIBUTION_DATE);
      date.setDate(date.getDate() - daysAgo);

      return {
        level,
        count: CONTRIBUTION_LEVEL_COUNTS[level],
        date,
      };
    }),
  );
};

const FALLBACK_CONTRIBUTION_GRID = buildFallbackGrid();

const MARQUEE_CSS = `
@keyframes logo-cloud-10-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(calc(-100% - var(--marquee-gap))); }
}
.logo-cloud-10-track { animation: logo-cloud-10-marquee var(--marquee-duration) linear infinite; }
.logo-cloud-10-track[data-reverse='true'] { animation-direction: reverse; }
.logo-cloud-10-marquee:hover .logo-cloud-10-track,
.logo-cloud-10-marquee:focus-within .logo-cloud-10-track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .logo-cloud-10-track { animation: none; }
}
`;

type MarqueeRowProps = {
  logos: BrandLogo[];
  duration: number;
  reverse?: boolean;
  label: string;
};

const MarqueeRow = ({ logos, duration, reverse = false, label }: MarqueeRowProps) => (
  <div
    role="group"
    aria-label={label}
    style={
      {
        '--marquee-duration': `${duration}s`,
        '--marquee-gap': '0.75rem',
      } as React.CSSProperties
    }
    className="logo-cloud-10-marquee flex gap-[var(--marquee-gap)] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
  >
    {Array.from({ length: 4 }, (_, copy) => (
      <div
        key={copy}
        aria-hidden={copy > 0 ? true : undefined}
        data-reverse={reverse}
        className="logo-cloud-10-track flex shrink-0 justify-around gap-[var(--marquee-gap)]"
      >
        {logos.map((logo, logoIndex) => (
          <div
            key={`${logo.name}-${logoIndex}`}
            className="inline-flex h-12 shrink-0 items-center gap-2.5 rounded-[14px] border border-[var(--color-hairline-strong)] bg-[var(--color-warm-surface)] px-4 text-[var(--color-deep-blue)] transition-colors duration-200 hover:bg-[var(--color-lime-cream)]"
          >
            {logo.icon ? (
              <span className="flex items-center justify-center text-[var(--color-deep-blue)]">
                {logo.icon}
              </span>
            ) : logo.image ? (
              <img
                src={logo.image}
                alt={copy > 0 ? '' : logo.name}
                loading="lazy"
                className="h-5 w-5 object-contain"
              />
            ) : null}
            <span className="font-display text-xs font-bold tracking-[0.06em] whitespace-nowrap uppercase md:text-sm">
              {logo.name}
            </span>
          </div>
        ))}
      </div>
    ))}
  </div>
);

interface ApiContributionItem {
  date: string;
  count: number;
  level: number;
}

export function LogoCloud({
  brandLogos = [],
  username = '@hazypetals520',
  githubHandle = 'hazypetals520',
  profileUrl = 'https://github.com/hazypetals520',
  summary = 'GitHub contributor activity & creative stack',
  duration = 28,
  className,
}: LogoCloudProps) {
  const [grid, setGrid] = React.useState<ContributionCell[][]>(FALLBACK_CONTRIBUTION_GRID);
  const [liveSummary, setLiveSummary] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!githubHandle) return;
    const controller = new AbortController();

    fetch(`https://github-contributions-api.jogruber.de/v4/${githubHandle}?y=last`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { total?: { lastYear?: number }; contributions?: ApiContributionItem[] } | null) => {
        if (!data || !Array.isArray(data.contributions) || data.contributions.length === 0) {
          return;
        }

        const recent = data.contributions.slice(-TOTAL_CONTRIBUTION_CELLS);
        const rows: ContributionCell[][] = Array.from({ length: CONTRIBUTION_ROWS }, () => []);

        recent.forEach((entry, idx) => {
          const rowIndex = idx % CONTRIBUTION_ROWS;
          const level = Math.max(0, Math.min(4, Number(entry.level) || 0)) as ContributionCell['level'];
          rows[rowIndex].push({
            level,
            count: Number(entry.count) || 0,
            date: new Date(`${entry.date}T00:00:00`),
          });
        });

        setGrid(rows);
        if (typeof data.total?.lastYear === 'number') {
          setLiveSummary(`${data.total.lastYear} contributions on GitHub in the last year`);
        }
      })
      .catch(() => {
        // Silently keep deterministic fallback grid when offline/blocked
      });

    return () => controller.abort();
  }, [githubHandle]);

  const half = Math.ceil(brandLogos.length / 2);
  const logoRows = [brandLogos.slice(0, half), brandLogos.slice(half)];

  return (
    <div className={cx('mx-auto w-full max-w-5xl text-[var(--color-ink)]', className)}>
      <style>{MARQUEE_CSS}</style>

      <div className="flex flex-col gap-6 pt-6 md:pt-8">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display inline-flex items-center gap-1.5 text-sm font-bold tracking-[-0.01em] text-[var(--color-deep-blue)] underline-offset-4 hover:underline md:text-base"
              >
                <span>{username}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <p className="mt-0.5 font-sans text-xs text-[var(--color-ink)]/70 md:text-sm">
                {liveSummary ?? summary}
              </p>
            </div>

            <div className="flex items-center gap-1.5 font-sans text-[11px] font-medium text-[var(--color-ink)]/65">
              <span>Less</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span
                  key={lvl}
                  aria-hidden="true"
                  className={cx('inline-block h-3 w-3 rounded-[3px]', CONTRIBUTION_LEVEL_STYLES[lvl])}
                />
              ))}
              <span>More</span>
            </div>
          </div>

          <Tooltip.Provider delay={0}>
            <div
              tabIndex={0}
              role="group"
              aria-label={`GitHub contribution graph for ${username}`}
              className="overflow-x-auto rounded-lg pb-1 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-deep-blue)]"
            >
              <div className="inline-flex min-w-full flex-col gap-1.5">
                {grid.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex justify-between gap-1">
                    {row.map((cell, columnIndex) => {
                      const dateLabel = cell.date.toLocaleDateString('en-US', {
                        day: 'numeric',
                        month: 'short',
                      });
                      const text = `${cell.count} contribution${cell.count === 1 ? '' : 's'} on ${dateLabel}`;

                      return (
                        <Tooltip.Root key={columnIndex}>
                          <Tooltip.Trigger
                            render={
                              <span
                                role="img"
                                aria-label={text}
                                className={cx(
                                  'size-3.5 shrink-0 rounded-[3px] transition-transform duration-150 hover:scale-125 sm:size-4 md:size-[18px]',
                                  CONTRIBUTION_LEVEL_STYLES[cell.level],
                                )}
                              />
                            }
                          />
                          <Tooltip.Portal>
                            <Tooltip.Positioner sideOffset={6} className="isolate z-50">
                              <Tooltip.Popup className="z-50 rounded-md bg-[var(--color-deep-blue)] px-3 py-1.5 font-sans text-xs font-medium text-[var(--color-warm-white)] shadow-md">
                                <span className="font-bold">
                                  {cell.count} contribution{cell.count === 1 ? '' : 's'}
                                </span>{' '}
                                on {dateLabel}
                              </Tooltip.Popup>
                            </Tooltip.Positioner>
                          </Tooltip.Portal>
                        </Tooltip.Root>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </Tooltip.Provider>
        </div>

        <div className="border-t border-[var(--color-hairline)]" />

        <div className="min-w-0 space-y-3">
          {logoRows.map((row, rowIndex) => (
            <MarqueeRow
              key={rowIndex}
              logos={row}
              duration={duration}
              reverse={rowIndex === 1}
              label={`Tech stack tools, row ${rowIndex + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default LogoCloud;
