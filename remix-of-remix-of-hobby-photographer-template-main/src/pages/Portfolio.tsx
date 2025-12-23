import { useState } from 'react';
import { usePortfolio } from '@/contexts/PortfolioContext';
import { SEOHead } from '@/components/seo/SEOHead';
import { motion } from 'framer-motion';
import { ProjectCarousel } from '@/components/portfolio/ProjectCarousel';

export default function Portfolio() {
  const { projects } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState('all');

  // Define categories based on the ProjectCategory type
  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'machine-learning', label: 'Machine Learning' },
    { id: 'nlp', label: 'Natural Language Processing' },
    { id: 'data-analysis', label: 'Data Analysis' },
    { id: 'web-dev', label: 'Web Development' },
    { id: 'cloud', label: 'Cloud Solutions' }
  ];

  // Get projects by category
  const getProjectsByCategory = (category: string) => {
    if (category === 'all') return projects;
    return projects.filter(project => project.category === category);
  };

  return (
    <>
      <SEOHead 
        title="Portfolio"
        description="Browse my complete portfolio featuring machine learning, NLP, data analysis, and web development projects."
      />
      
      <div className="min-h-screen">
        <section className="relative py-16 md:py-24 px-6 lg:px-8 border-b border-border">
          <div className="max-w-7xl mx-auto text-center space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-wide mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Portfolio
              </h1>
              <p className="text-base md:text-lg text-muted-foreground font-light tracking-wide max-w-2xl mx-auto">
                A curated collection of data science and machine learning projects
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-12 md:py-16 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            {/* Category navigation at the top */}
            <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
              {categories.map((category, index) => {
                const isActive = activeCategory === category.id;
                
                return (
                  <motion.button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`relative px-6 py-2.5 text-sm font-light tracking-wide rounded-full transition-all duration-300 ${
                      isActive
                        ? 'text-primary-foreground shadow-md'
                        : 'text-muted-foreground hover:text-foreground border border-border hover:border-foreground/20'
                    }`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Active background */}
                    {isActive && (
                      <motion.div
                        layoutId="activeCategory"
                        className="absolute inset-0 bg-primary rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    
                    {/* Text */}
                    <span className="relative z-10">{category.label}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Project display area */}
            <div className="space-y-16">
              {/* Show all projects in one carousel when 'all' is selected */}
              {activeCategory === 'all' ? (
                <div className="space-y-16">
                  {categories.filter(cat => cat.id !== 'all').map(category => {
                    const categoryProjects = getProjectsByCategory(category.id);
                    if (categoryProjects.length === 0) return null;
                    
                    return (
                      <ProjectCarousel 
                        key={category.id}
                        projects={categoryProjects}
                        title={category.label}
                      />
                    );
                  })}
                </div>
              ) : (
                // Show projects for selected category
                <ProjectCarousel 
                  projects={getProjectsByCategory(activeCategory)}
                  title={categories.find(cat => cat.id === activeCategory)?.label || 'Projects'}
                />
              )}
            </div>
          </div>
        </section>

        <div className="h-16" />
      </div>
    </>
  );
}