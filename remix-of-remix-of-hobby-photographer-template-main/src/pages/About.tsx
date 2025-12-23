import { motion } from 'framer-motion';
import { Linkedin, Github, Award, GraduationCap, Code, Cloud, Briefcase, Download, Eye, FileText, ExternalLink } from 'lucide-react';
import { usePortfolio } from '@/contexts/PortfolioContext';
import { Separator } from '@/components/ui/separator';
import { SEOHead } from '@/components/seo/SEOHead';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useState, useEffect } from 'react';

// Simple error boundary component
const ErrorBoundary = ({ children, fallback }: { children: React.ReactNode; fallback: React.ReactNode }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return fallback;
  }

  try {
    return children;
  } catch (error) {
    console.error('Error in component:', error);
    setHasError(true);
    return fallback;
  }
};

export default function About() {
  const { profile } = usePortfolio();
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);
  const [previewCertificate, setPreviewCertificate] = useState<{url: string, name: string} | null>(null);

  useEffect(() => {
    setResumeUrl(localStorage.getItem('portfolio_resume_url'));
  }, []);

  return (
    <>
      <SEOHead
        title="About"
        description={`Learn about ${profile.name}, ${profile.tagline}. ${profile.biography.split('\n\n')[0]}`}
        image={profile.portraitImage}
      />
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="py-24 md:py-32 px-6 lg:px-8 border-b border-border">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <motion.div initial={{ opacity: 0.8, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-wide mb-4">About</h1>
              <p className="text-lg md:text-xl text-muted-foreground font-light tracking-wide">Data Scientist & ML Engineer</p>
            </motion.div>
          </div>
        </section>

        {/* Portrait and Biography */}
        <section className="py-16 md:py-24 px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-12 lg:gap-16 items-start">
              <motion.div 
                className="lg:col-span-1 flex justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="relative group">
                  <div className="relative w-64 h-64 overflow-hidden rounded-full bg-muted shadow-xl transform transition-all duration-500 group-hover:shadow-2xl">
                    <img 
                      src={profile.portraitImage} 
                      alt={profile.name} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
                  </div>
                  
                  <div className="mt-6 flex justify-center gap-4">
                    {profile.socialLinks.github && (
                      <motion.a 
                        href={profile.socialLinks.github} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="p-3 border border-border rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:-translate-y-1"
                        aria-label="GitHub"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github className="size-5" />
                      </motion.a>
                    )}
                    {profile.socialLinks.linkedin && (
                      <motion.a 
                        href={profile.socialLinks.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="p-3 border border-border rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:-translate-y-1"
                        aria-label="LinkedIn"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Linkedin className="size-5" />
                      </motion.a>
                    )}
                  </div>
                  
                  {resumeUrl && (
                    <motion.div 
                      className="mt-6 flex flex-col sm:flex-row gap-3 justify-center"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 }}
                    >
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="gap-2 flex-1 transition-all duration-300 hover:shadow-md">
                            <Eye className="size-4" />
                            View Resume
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-6xl max-h-[90vh] p-0">
                          <DialogHeader className="p-6 pb-0">
                            <DialogTitle>Resume Preview</DialogTitle>
                          </DialogHeader>
                          <div className="h-[80vh] p-6 pt-0">
                            <iframe 
                              src={`${resumeUrl}#view=FitH`} 
                              className="w-full h-full border rounded-sm"
                              title="Resume Preview"
                            />
                          </div>
                          <div className="p-6 pt-0 flex justify-end gap-2">
                            <Button variant="outline" onClick={() => {}}>Close</Button>
                            <Button asChild>
                              <a href={resumeUrl} download="Resume.pdf">
                                <Download className="size-4 mr-2" />
                                Download
                              </a>
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      
                      <Button variant="default" asChild className="gap-2 flex-1 transition-all duration-300 hover:shadow-md">
                        <a href={resumeUrl} download="Resume.pdf">
                          <Download className="size-4" />
                          Download
                        </a>
                      </Button>
                    </motion.div>
                  )}
                </div>
              </motion.div>

              <motion.div 
                className="lg:col-span-2 space-y-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="space-y-4">
                  <motion.h2 
                    className="text-4xl md:text-5xl font-light tracking-wide"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    {profile.name}
                  </motion.h2>
                  <motion.p 
                    className="text-xl text-muted-foreground font-light tracking-wide"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                  >
                    {profile.tagline}
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <Separator className="bg-border/50" />
                </motion.div>

                <motion.div 
                  className="space-y-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  {profile.biography.split('\n\n').map((paragraph, index) => (
                    <motion.p 
                      key={index} 
                      className="text-base md:text-lg font-light leading-relaxed text-muted-foreground"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </motion.div>

                <motion.div 
                  className="pt-6 space-y-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                >
                  <div className="text-sm font-light tracking-wide">
                    <span className="text-muted-foreground">Email: </span>
                    <a href={`mailto:${profile.email}`} className="text-foreground hover:text-primary transition-colors duration-300">{profile.email}</a>
                  </div>
                  <div className="text-sm font-light tracking-wide">
                    <span className="text-muted-foreground">Phone: </span>
                    <span className="text-foreground">{profile.phone}</span>
                  </div>
                  <div className="text-sm font-light tracking-wide">
                    <span className="text-muted-foreground">Location: </span>
                    <span className="text-foreground">{profile.location}</span>
                  </div>
                  <div className="text-sm font-light tracking-wide pt-3">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full">{profile.availability}</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-16 md:py-24 px-6 lg:px-8 border-t border-border bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <motion.h2 className="text-3xl md:text-4xl font-light tracking-wide text-center mb-12" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              Technical Skills
            </motion.h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <motion.div className="space-y-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                <div className="flex items-center gap-2"><Code className="size-5 text-primary" /><h3 className="text-lg font-medium">Programming</h3></div>
                <div className="flex flex-wrap gap-2">{profile.skills.programming.map((skill) => <Badge key={skill} variant="secondary">{skill}</Badge>)}</div>
              </motion.div>

              <motion.div className="space-y-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                <div className="flex items-center gap-2"><Code className="size-5 text-primary" /><h3 className="text-lg font-medium">Web Development</h3></div>
                <div className="flex flex-wrap gap-2">{profile.skills.webDev.map((skill) => <Badge key={skill} variant="secondary">{skill}</Badge>)}</div>
              </motion.div>

              <motion.div className="space-y-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
                <div className="flex items-center gap-2"><Briefcase className="size-5 text-primary" /><h3 className="text-lg font-medium">Data Analysis & ML</h3></div>
                <div className="flex flex-wrap gap-2">{profile.skills.dataAnalysis.map((skill) => <Badge key={skill} variant="secondary">{skill}</Badge>)}</div>
              </motion.div>

              <motion.div className="space-y-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
                <div className="flex items-center gap-2"><Cloud className="size-5 text-primary" /><h3 className="text-lg font-medium">Cloud & Infrastructure</h3></div>
                <div className="flex flex-wrap gap-2">{profile.skills.cloud.map((skill) => <Badge key={skill} variant="secondary">{skill}</Badge>)}</div>
              </motion.div>

              <motion.div className="space-y-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }}>
                <div className="flex items-center gap-2"><Briefcase className="size-5 text-primary" /><h3 className="text-lg font-medium">Project Management</h3></div>
                <div className="flex flex-wrap gap-2">{profile.skills.projectManagement.map((skill) => <Badge key={skill} variant="secondary">{skill}</Badge>)}</div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <ErrorBoundary fallback={<div className="py-16 md:py-24 px-6 lg:px-8 border-t border-border"><div className="max-w-4xl mx-auto"><p className="text-center text-muted-foreground">Certifications section is currently unavailable.</p></div></div>}>
          <section className="py-16 md:py-24 px-6 lg:px-8 border-t border-border">
            <div className="max-w-4xl mx-auto">
              <motion.h2 className="text-3xl md:text-4xl font-light tracking-wide text-center mb-12" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>Certifications</motion.h2>
              <div className="space-y-4">
                {profile.certifications && profile.certifications.map((cert, index) => {
                  try {
                    // Handle both old format (just name) and new format (name|url)
                    let certName = cert;
                    let certUrl = '';
                    
                    if (cert && cert.includes && cert.includes('|')) {
                      const certParts = cert.split('|');
                      certName = certParts[0];
                      certUrl = certParts[1] || '';
                    }
                    
                    return (
                      <motion.div 
                        key={certName} 
                        className="flex items-center gap-4 p-4 border border-border rounded-sm hover:bg-accent/50 transition-colors cursor-pointer"
                        initial={{ opacity: 0, x: -20 }} 
                        whileInView={{ opacity: 1, x: 0 }} 
                        viewport={{ once: true }} 
                        transition={{ delay: index * 0.1 }}
                        onClick={() => certUrl && setPreviewCertificate({url: certUrl, name: certName})}
                      >
                        <Award className="size-5 text-primary flex-shrink-0" />
                        <span className="font-light">{certName}</span>
                        {certUrl && <Eye className="size-4 text-primary ml-auto" />}
                      </motion.div>
                    );
                  } catch (error) {
                    console.error('Error rendering certificate:', error);
                    return (
                      <motion.div 
                        key={index} 
                        className="flex items-center gap-4 p-4 border border-border rounded-sm hover:bg-accent/50 transition-colors"
                        initial={{ opacity: 0, x: -20 }} 
                        whileInView={{ opacity: 1, x: 0 }} 
                        viewport={{ once: true }} 
                        transition={{ delay: index * 0.1 }}
                      >
                        <Award className="size-5 text-primary flex-shrink-0" />
                        <span className="font-light">{cert || 'Unknown Certificate'}</span>
                      </motion.div>
                    );
                  }
                })}
              </div>
            </div>
          </section>
        </ErrorBoundary>

        {/* Certificate Preview Dialog */}
        <Dialog open={!!previewCertificate} onOpenChange={() => setPreviewCertificate(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] p-0">
            <DialogHeader className="p-6 pb-0">
              <DialogTitle>{previewCertificate?.name}</DialogTitle>
            </DialogHeader>
            <div className="h-[70vh] p-6 pt-0 flex items-center justify-center bg-white">
              {previewCertificate?.url.endsWith('.pdf') ? (
                <div className="text-center space-y-6 max-w-md">
                  <div className="bg-muted p-8 rounded-xl">
                    <FileText className="size-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-medium mb-2">Certificate Preview</h3>
                    <p className="text-muted-foreground">
                      Due to browser security restrictions, PDF previews are not available directly in this window.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <Button asChild className="w-full">
                      <a href={previewCertificate?.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="size-4 mr-2" />
                        Open Certificate in New Tab
                      </a>
                    </Button>
                    <Button variant="outline" asChild className="w-full">
                      <a href={previewCertificate?.url} download>
                        <Download className="size-4 mr-2" />
                        Download Certificate
                      </a>
                    </Button>
                  </div>
                </div>
              ) : (
                <img 
                  src={previewCertificate?.url} 
                  alt={`Preview of ${previewCertificate?.name}`} 
                  className="max-h-full max-w-full object-contain"
                />
              )}
            </div>
            <div className="p-6 pt-0 flex justify-end">
              <Button variant="outline" onClick={() => setPreviewCertificate(null)}>Close</Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Education */}
        <section className="py-16 md:py-24 px-6 lg:px-8 border-t border-border bg-muted/30">
          <div className="max-w-4xl mx-auto">
            <motion.h2 className="text-3xl md:text-4xl font-light tracking-wide text-center mb-12" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>Education</motion.h2>
            <div className="space-y-6">
              {profile.education.map((edu, index) => (
                <motion.div key={index} className="p-6 border border-border rounded-sm bg-background" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                  <div className="flex items-start gap-4">
                    <GraduationCap className="size-6 text-primary flex-shrink-0 mt-1" />
                    <div className="space-y-1">
                      <h3 className="text-lg font-medium">{edu.degree}</h3>
                      <p className="text-muted-foreground">{edu.institution}</p>
                      {edu.specialization && <p className="text-sm text-primary">{edu.specialization}</p>}
                      <p className="text-sm text-muted-foreground">{edu.years}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
