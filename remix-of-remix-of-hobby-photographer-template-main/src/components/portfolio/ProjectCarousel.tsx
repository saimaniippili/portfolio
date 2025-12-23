import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '@/types';
import { ProjectCard } from './ProjectCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ProjectCarouselProps {
  projects: Project[];
  title?: string;
}

/**
 * Horizontal scrolling carousel for projects
 * Reduces vertical scrolling by showing projects in a horizontal layout
 */
export function ProjectCarousel({ projects, title }: ProjectCarouselProps) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  
  // Filter out any undefined projects to prevent errors
  const validProjects = projects.filter(project => project && project.id);
  
  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 300;
      const newPosition = direction === 'left' 
        ? Math.max(0, scrollPosition - scrollAmount)
        : scrollPosition + scrollAmount;
      
      carouselRef.current.scrollTo({
        left: newPosition,
        behavior: 'smooth'
      });
      
      setScrollPosition(newPosition);
    }
  };
  
  // Check if scrolling is possible
  const canScrollLeft = scrollPosition > 0;
  const canScrollRight = true; // We'll assume there's content to scroll to

  if (validProjects.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      {title && (
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-light tracking-wide text-foreground">{title}</h3>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className="rounded-full h-8 w-8 p-0"
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => scroll('right')}
              className="rounded-full h-8 w-8 p-0"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      )}
      
      <div className="relative">
        <div 
          ref={carouselRef}
          className="flex gap-8 overflow-x-auto pb-6 hide-scrollbar"
          style={{ 
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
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
                className="flex-shrink-0"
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
        </div>
      </div>
    </div>
  );
}