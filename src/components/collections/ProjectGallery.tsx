import { AnimatePresence } from 'motion/react';
import type { Project } from '../../types/project';
import { ProjectCard } from '../cards/ProjectCard';

const spanByIndex = [
  'md:col-span-7',
  'md:col-span-5',
  'md:col-span-6',
  'md:col-span-6',
  'md:col-span-5',
  'md:col-span-7',
];

export function ProjectGallery({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
      <AnimatePresence mode="popLayout">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            gridClassName={spanByIndex[index % spanByIndex.length]}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
