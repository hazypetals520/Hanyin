import { useState } from 'react';
import { motion } from 'motion/react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { CategorySwitcher } from '../components/ui/CategorySwitcher';
import { ProjectGallery } from '../components/collections/ProjectGallery';
import { projectCategories, projects } from '../data/projects';
import type { ProjectCategory } from '../types/project';

export function CollectionsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('design');

  const currentMeta =
    projectCategories.find((c) => c.id === activeCategory) ?? projectCategories[0];
  const filteredProjects = projects.filter((p) => p.category === activeCategory);

  return (
    <div className="editorial-container py-12 md:py-20">
      <SectionHeading
        eyebrow="02 / Archive & Works"
        title="COLLECTIONS"
        subtitle="Curated spaces for UI/UX design, graphic experiments, web development, and programming work. Placeholder slots are structured for direct project updates."
        immediate
        titleId="collections-title"
      />

      {/* Category Switcher + Scope Bar */}
      <div className="mt-10 flex flex-col items-start justify-between gap-6 xl:flex-row xl:items-center">
        <CategorySwitcher
          options={projectCategories}
          activeId={activeCategory}
          onChange={setActiveCategory}
          ariaLabel="Project categories"
          layoutGroupId="collections"
        />

        <motion.div
          key={currentMeta.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="flex flex-wrap gap-2 xl:justify-end"
        >
          {currentMeta.scope.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[var(--color-hairline-strong)] bg-[var(--color-warm-surface)] px-3 py-1 font-sans text-xs font-medium text-[var(--color-deep-blue)]"
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Active Category Gallery */}
      <div
        role="tabpanel"
        id={`panel-collections-${activeCategory}`}
        aria-labelledby={`tab-collections-${activeCategory}`}
        className="mt-10 md:mt-14"
      >
        <ProjectGallery projects={filteredProjects} />
      </div>
    </div>
  );
}
