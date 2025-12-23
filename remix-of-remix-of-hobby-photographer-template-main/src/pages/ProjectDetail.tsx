import { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Target, Code, Github, ExternalLink, Play } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { SEOHead } from '@/components/seo/SEOHead';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { usePortfolio } from '@/contexts/PortfolioContext';
import { ImageWithLightbox } from '@/components/portfolio/ImageWithLightbox';
import { Lightbox } from '@/components/portfolio/Lightbox';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { projects } = usePortfolio();
  const project = slug ? projects.find(p => p.slug === slug) : undefined;

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!project) {
    return <Navigate to="/404" replace />;
  }

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  // Check if project has GitHub link
  const hasGithub = project.github && project.github.length > 0;

  // Filter out video images for lightbox (lightbox only shows images)
  const lightboxImages = project.images.filter(img => 
    !img.src.includes('.mp4') && 
    !img.src.includes('.webm') && 
    !img.src.includes('.mov')
  );

  return (
    <>
      <SEOHead title={project.title} description={project.description} image={project.coverImage} type="article" />
      
      <div className="min-h-screen">
        <motion.div className="relative w-full h-[70vh] overflow-hidden bg-muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        </motion.div>

        <section className="max-w-4xl mx-auto px-6 lg:px-8 py-12 md:py-16">
          <motion.div className="space-y-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-wide">{project.title}</h1>
              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground font-light">
                <div className="flex items-center gap-2"><Calendar className="size-4" /><span>{project.year}</span></div>
                <div className="flex items-center gap-2 capitalize"><span>•</span><span>{project.category.replace('-', ' ')}</span></div>
                {project.location && <><span>•</span><div className="flex items-center gap-2"><MapPin className="size-4" /><span>{project.location}</span></div></>}
              </div>
            </div>

            {/* GitHub Link */}
            {hasGithub && (
              <div className="flex items-center gap-2">
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-sm hover:bg-primary/20 transition-colors"
                >
                  <Github className="size-4" />
                  <span>View Source Code</span>
                  <ExternalLink className="size-3" />
                </a>
              </div>
            )}

            <Separator />

            <p className="text-lg md:text-xl font-light leading-relaxed text-foreground">{project.description}</p>

            <div className="grid md:grid-cols-2 gap-6 pt-4">
              {project.accuracy && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-light tracking-wide uppercase text-muted-foreground"><Target className="size-4" /><span>Accuracy</span></div>
                  <p className="font-light text-foreground text-2xl">{project.accuracy}</p>
                </div>
              )}
              {project.technologies && project.technologies.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-light tracking-wide uppercase text-muted-foreground"><Code className="size-4" /><span>Technologies</span></div>
                  <div className="flex flex-wrap gap-2">{project.technologies.map((tech) => <Badge key={tech} variant="secondary">{tech}</Badge>)}</div>
                </div>
              )}
            </div>
          </motion.div>
        </section>

        <section className="py-12 md:py-16">
          <div className="space-y-8 md:space-y-12 max-w-6xl mx-auto px-6">
            {/* Check if project has images before mapping */}
            {project.images && project.images.length > 0 ? (
              project.images.map((image, index) => {
                // Check if it's a video
                const isVideo = image.src.includes('.mp4') || image.src.includes('.webm') || image.src.includes('.mov');
                
                return (
                  <ScrollReveal key={image.id} delay={index * 0.1}>
                    {isVideo ? (
                      <div className="relative group">
                        <div className="relative rounded-lg overflow-hidden bg-muted aspect-video">
                          <video 
                            src={image.src} 
                            controls 
                            className="w-full h-full object-cover"
                            poster={image.caption ? undefined : image.src.replace(/\.(mp4|webm|mov)$/, '.jpg')}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                        {image.caption && (
                          <p className="text-sm text-muted-foreground mt-2 text-center">{image.caption}</p>
                        )}
                        <div className="absolute top-4 right-4 bg-black/70 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Play className="size-5" />
                        </div>
                      </div>
                    ) : (
                      <ImageWithLightbox image={image} onClick={() => openLightbox(lightboxImages.indexOf(image))} priority={index === 0} index={0} className="w-full" />
                    )}
                  </ScrollReveal>
                );
              })
            ) : (
              // Fallback content when no images are available
              <div className="text-center py-12">
                <div className="mx-auto w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6">
                  <div className="size-12 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-medium mb-2">No Media Available</h3>
                <p className="text-muted-foreground">This project doesn't have any images or videos yet.</p>
              </div>
            )}
          </div>
        </section>

        <Lightbox images={lightboxImages} currentIndex={currentImageIndex} isOpen={lightboxOpen} onClose={() => setLightboxOpen(false)} onNavigate={setCurrentImageIndex} />
      </div>
    </>
  );
}