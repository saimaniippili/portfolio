import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '@/types';
import { ProjectCard } from './ProjectCard';

interface PortfolioGridProps {
  projects: Project[];
}

/**
 * Innovative portfolio grid with compact circular design
 * No scrolling needed - all projects visible in a dynamic grid
 */
export function PortfolioGrid({ projects }: PortfolioGridProps) {
  // Filter out any undefined projects to prevent errors
  const validProjects = projects.filter(project => project && project.id);
  
  return (
    <motion.div
      layout
      className="flex flex-wrap justify-center gap-8 md:gap-12 py-8"
    >
      <AnimatePresence mode="popLayout">
        {validProjects.map((project, index) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ 
              duration: 0.5,
              delay: index * 0.1,
              layout: { duration: 0.4 }
            }}
            className="relative"
          >
            <ProjectCard
              project={project}
              aspectRatio="square"
              showCategory={true}
              index={index}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}