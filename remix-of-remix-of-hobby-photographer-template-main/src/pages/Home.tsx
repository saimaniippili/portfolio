import { motion } from 'framer-motion';
import { usePortfolio } from '@/contexts/PortfolioContext';
import { getFeaturedProjects } from '@/data/projects';
import { ProjectCard } from '@/components/portfolio/ProjectCard';
import { ScrollIndicator } from '@/components/ui/ScrollIndicator';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SEOHead } from '@/components/seo/SEOHead';
import { ArrowRight, Code, Database, Brain, Cloud, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useState, useEffect, useRef } from 'react';

export default function Home() {
  const { profile, projects } = usePortfolio();
  const featuredProjects = projects.slice(0, 4);
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);
  const [nameAnimationUrl, setNameAnimationUrl] = useState<string | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    setResumeUrl(localStorage.getItem('portfolio_resume_url'));
    setNameAnimationUrl(localStorage.getItem('portfolio_name_animation_url'));
  }, []);

  return (
    <>
      <SEOHead />
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse" />
            {/* Animated background GIF behind name - Full screen */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="w-full h-full opacity-20">
                {nameAnimationUrl ? (
                  <img 
                    src={nameAnimationUrl} 
                    alt="Name background animation" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img 
                    src="/animations/data-flow.svg" 
                    alt="Data flow animation" 
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>
          </div>

          <div className="relative h-full flex flex-col items-center justify-center px-6">
            <motion.div
              className="text-center space-y-6 max-w-4xl z-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <motion.div className="flex justify-center gap-4 mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                <div className="p-3 border border-border rounded-lg bg-background/50 backdrop-blur-sm"><Code className="size-6 text-primary" /></div>
                <div className="p-3 border border-border rounded-lg bg-background/50 backdrop-blur-sm"><Database className="size-6 text-primary" /></div>
                <div className="p-3 border border-border rounded-lg bg-background/50 backdrop-blur-sm"><Brain className="size-6 text-primary" /></div>
                <div className="p-3 border border-border rounded-lg bg-background/50 backdrop-blur-sm"><Cloud className="size-6 text-primary" /></div>
              </motion.div>

              <motion.h1 className="text-5xl md:text-7xl lg:text-8xl font-extralight tracking-wider text-foreground" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                {profile.name.toUpperCase()}
              </motion.h1>
              
              <motion.p className="text-xl md:text-2xl font-light tracking-wide text-primary" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                {profile.tagline}
              </motion.p>

              <motion.p className="text-base md:text-lg font-light leading-relaxed text-muted-foreground max-w-2xl mx-auto" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
                {profile.heroIntroduction}
              </motion.p>

              <motion.div className="flex flex-wrap justify-center gap-4 pt-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
                <Link to="/portfolio" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors">
                  <span>View Projects</span><ArrowRight className="size-4" />
                </Link>
                <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-sm hover:bg-accent transition-colors">
                  <span>Get in Touch</span>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div className="absolute bottom-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
              <ScrollIndicator />
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-24 md:py-32 px-6 lg:px-8 bg-background">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-12 lg:gap-16 items-center">
              <motion.div 
                className="lg:col-span-1 flex justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="relative w-64 h-64 overflow-hidden rounded-full bg-muted shadow-lg transform transition-all duration-500 hover:shadow-xl">
                  <img 
                    src={profile.portraitImage} 
                    alt={profile.name} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
                  />
                </div>
              </motion.div>
              
              <motion.div 
                className="lg:col-span-2 text-center lg:text-left space-y-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <ScrollReveal>
                  <div className="space-y-6">
                    <h2 className="text-3xl md:text-4xl font-light tracking-wide">About Me</h2>
                    <p className="text-lg font-light leading-relaxed text-muted-foreground">{profile.biography.split('\n\n')[0]}</p>
                    
                    {/* Resume Buttons */}
                    {resumeUrl && (
                      <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4">
                        <Button variant="outline" asChild className="gap-2 transition-all duration-300 hover:shadow-md">
                          <a href={resumeUrl} download="Resume.pdf">
                            <Download className="size-4" />
                            Download Resume
                          </a>
                        </Button>
                      </div>
                    )}
                    
                    <Link to="/about" className="inline-flex items-center gap-2 text-base font-light tracking-wide text-foreground hover:text-primary transition-colors group">
                      <span>Learn More About Me</span><ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </ScrollReveal>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="py-24 md:py-32 border-t border-border">
          <ScrollReveal>
            <div className="text-center mb-16 space-y-4 px-6">
              <h2 className="text-4xl md:text-5xl font-light tracking-wide">Featured Projects</h2>
              <p className="text-lg text-muted-foreground font-light tracking-wide">A selection of my data science and machine learning work</p>
            </div>
          </ScrollReveal>

          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProjects.map((project, index) => (
                <div key={project.id} className="flex justify-center">
                  <ProjectCard key={project.id} project={project} aspectRatio="square" showCategory={true} index={index} />
                </div>
              ))}
            </div>
          </div>

          <ScrollReveal delay={0.4}>
            <div className="flex justify-center mt-16 px-6">
              <Link to="/portfolio" className="group inline-flex items-center gap-2 text-lg font-light tracking-wide text-foreground hover:text-primary transition-colors">
                <span>View All Projects</span><ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </ScrollReveal>
        </section>
      </div>
    </>
  );
}
