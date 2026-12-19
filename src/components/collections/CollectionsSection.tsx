import { useMemo, useState } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { VinylCarousel, type VinylCarouselPattern, type VinylCarouselRecord } from '../ui/vinyl-carousel';
import { LogoCloud } from '../ui/logo-cloud';
import { haninTechStack } from '../../data/techStack';
import { ProjectDetailModal } from './ProjectDetailModal';
import { projects } from '../../data/projects';
import type { Project } from '../../types/project';

interface SleevePalette {
  baseColor: string;
  mainColor: string;
  accentColor: string;
  inkColor: string;
  frameColor: string;
  pattern: VinylCarouselPattern;
}

const HANIN_SLEEVE_PALETTES: readonly SleevePalette[] = [
  {
    baseColor: '#f7f5ee',
    mainColor: '#0e2375',
    accentColor: '#70c8ff',
    inkColor: '#0e2375',
    frameColor: '#efece2',
    pattern: 'sun',
  },
  {
    baseColor: '#95b1ee',
    mainColor: '#0e2375',
    accentColor: '#e6f49b',
    inkColor: '#0b1126',
    frameColor: '#f7f5ee',
    pattern: 'stripes',
  },
  {
    baseColor: '#0e2375',
    mainColor: '#e6f49b',
    accentColor: '#70c8ff',
    inkColor: '#f7f5ee',
    frameColor: '#f7f5ee',
    pattern: 'type',
  },
  {
    baseColor: '#e6f49b',
    mainColor: '#0e2375',
    accentColor: '#70c8ff',
    inkColor: '#0b1126',
    frameColor: '#f7f5ee',
    pattern: 'grid',
  },
  {
    baseColor: '#efece2',
    mainColor: '#0e2375',
    accentColor: '#e6f49b',
    inkColor: '#0e2375',
    frameColor: '#f7f5ee',
    pattern: 'waves',
  },
  {
    baseColor: '#0e2375',
    mainColor: '#70c8ff',
    accentColor: '#e6f49b',
    inkColor: '#f7f5ee',
    frameColor: '#0b1126',
    pattern: 'grid',
  },
  {
    baseColor: '#e6f49b',
    mainColor: '#0e2375',
    accentColor: '#70c8ff',
    inkColor: '#0b1126',
    frameColor: '#f7f5ee',
    pattern: 'waves',
  },
  {
    baseColor: '#70c8ff',
    mainColor: '#0e2375',
    accentColor: '#f7f5ee',
    inkColor: '#0b1126',
    frameColor: '#f7f5ee',
    pattern: 'bar',
  },
];

export function CollectionsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const records = useMemo<VinylCarouselRecord[]>(
    () =>
      projects.map((project, index) => {
        const palette = HANIN_SLEEVE_PALETTES[index % HANIN_SLEEVE_PALETTES.length];
        const codeIndex = String(index + 1).padStart(2, '0');

        return {
          id: project.id,
          title: project.title,
          artist: project.recognition || project.discipline,
          categoryLabel: `${codeIndex} — ${project.categoryLabel}`,
          description: project.summary,
          year: project.year,
          image: project.coverImage,
          imageFit: 'contain',
          letter: project.coverImage ? undefined : codeIndex,
          pattern: palette.pattern,
          baseColor: palette.baseColor,
          mainColor: palette.mainColor,
          accentColor: palette.accentColor,
          inkColor: palette.inkColor,
          frameColor: palette.frameColor,
        };
      }),
    [],
  );

  const handleExpand = (_record: VinylCarouselRecord, index: number) => {
    const matched = projects[index];
    if (matched) {
      setSelectedProject(matched);
    }
  };

  return (
    <section
      id="collections"
      className="editorial-container pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-32 md:pb-16"
    >
      <SectionHeading
        title="COLLECTIONS"
        as="h2"
        titleId="collections-title"
        align="center"
      />

      <div className="relative mx-auto mt-6 h-[610px] w-full max-w-6xl overflow-x-clip overflow-y-visible bg-transparent sm:h-[590px] md:mt-8 md:h-[580px]">
        <VinylCarousel
          id="hanin-collections-crate"
          records={records}
          backgroundColor="transparent"
          textColor="var(--color-deep-blue, #0e2375)"
          mutedColor="rgba(11, 17, 38, 0.72)"
          accentColor="var(--color-deep-blue, #0e2375)"
          stickerTextColor="var(--color-warm-white, #f7f5ee)"
          crateColor="#364c84"
          vinylColor="#0b1126"
          crateStyle="painted"
          layout="left"
          turn={-24}
          pitch={-20}
          recordScale={0.9}
          parallax={0.85}
          spinSpeed={180}
          entrance
          showCounter
          showTicks
          stampText="HANIN — ARCHIVE"
          digHint="Scroll or drag"
          pullHint="Click sleeve to spin"
          expandLabel="View Project"
          titleFont={{ fontFamily: 'Space Grotesk', fontWeight: 700 }}
          bodyFont={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 500 }}
          monoFont={{ fontFamily: 'Space Grotesk', fontWeight: 600 }}
          onExpand={handleExpand}
        />
      </div>

      {/* Unified Tools & Tech Stack under Collections */}
      <LogoCloud
        brandLogos={haninTechStack}
        username="@hazypetals520"
        githubHandle="hazypetals520"
        profileUrl="https://github.com/hazypetals520"
        summary="GitHub contributor profile & daily toolkit"
        duration={28}
        className="mt-8 md:mt-12"
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
