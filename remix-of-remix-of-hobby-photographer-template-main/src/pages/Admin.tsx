import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '@/contexts/PortfolioContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { User, Briefcase, GraduationCap, Award, Mail, Phone, MapPin, Github, Linkedin, Save, RotateCcw, Trash2, Home, FileText, Upload, Lock, Eye, EyeOff, Download, Image, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { AspectRatio } from '@/types';
import { supabase } from '@/integrations/supabase/client';

const ADMIN_PASSWORD = 'saimani2024'; // You can change this password

export default function Admin() {
  const { profile, projects, updateProfile, updateProject, addProject, deleteProject, resetToDefaults } = usePortfolio();
  const [activeTab, setActiveTab] = useState('profile');
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem('admin_authenticated') === 'true';
    } catch {
      return false;
    }
  });
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resumeInputRef = useRef<HTMLInputElement>(null);
  const gifInputRef = useRef<HTMLInputElement>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      try {
        sessionStorage.setItem('admin_authenticated', 'true');
      } catch {}
      toast.success('Welcome to Admin Panel!');
    } else {
      toast.error('Incorrect password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    try {
      sessionStorage.removeItem('admin_authenticated');
    } catch {}
    toast.success('Logged out');
  };

  const handleSave = () => {
    toast.success('Changes saved successfully!');
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all data to defaults? This cannot be undone.')) {
      resetToDefaults();
      toast.success('Reset to default values');
    }
  };

  const uploadFile = async (file: File, path: string) => {
    try {
      const { data, error } = await supabase.storage
        .from('portfolio-assets')
        .upload(path, file, { upsert: true });

      if (error) throw error;

      const { data: urlData } = supabase.storage
        .from('portfolio-assets')
        .getPublicUrl(path);

      return urlData.publicUrl;
    } catch (error) {
      console.error('Upload error:', error);
      throw error;
    }
  };

  const handleProfilePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const url = await uploadFile(file, `profile/photo.${file.name.split('.').pop()}`);
      updateProfile({ portraitImage: url });
      toast.success('Profile photo updated!');
    } catch (error) {
      toast.error('Failed to upload photo');
    } finally {
      setUploading(false);
    }
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const url = await uploadFile(file, `resume/resume.pdf`);
      // Store resume URL in localStorage
      localStorage.setItem('portfolio_resume_url', url);
      toast.success('Resume uploaded!');
    } catch (error) {
      toast.error('Failed to upload resume');
    } finally {
      setUploading(false);
    }
  };

  const handleGifUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      // Upload to Supabase storage
      const fileExtension = file.name.split('.').pop();
      const fileName = `animations/name-background.gif`;
      
      const url = await uploadFile(file, fileName);
      
      // Store GIF URL in localStorage
      localStorage.setItem('portfolio_name_animation_url', url);
      toast.success('Animation uploaded!');
    } catch (error) {
      toast.error('Failed to upload animation');
      console.error('Certificate upload error:', error);
    } finally {
      setUploading(false);
      // Reset the file input
      if (e.target) {
        e.target.value = '';
      }
    }
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>, projectId: string, imageIndex: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      // Check if file is a video
      const isVideo = file.type.startsWith('video/') || 
                     file.name.endsWith('.mp4') || 
                     file.name.endsWith('.mov') || 
                     file.name.endsWith('.avi') || 
                     file.name.endsWith('.webm');
                     
      if (!isVideo) {
        toast.error('Please upload a video file (MP4, MOV, AVI, WEBM, etc.)');
        setUploading(false);
        return;
      }

      // Upload to Supabase storage
      const fileExtension = file.name.split('.').pop();
      const fileName = `videos/${projectId}-${imageIndex}-${Date.now()}.${fileExtension}`;
      
      toast.info('Uploading video...');
      
      const { data, error } = await supabase.storage
        .from('portfolio-assets')
        .upload(fileName, file, { upsert: true });

      if (error) throw error;

      const { data: urlData } = supabase.storage
        .from('portfolio-assets')
        .getPublicUrl(fileName);

      const publicUrl = urlData.publicUrl;
      
      // Update project image with video URL
      const project = projects.find(p => p.id === projectId);
      if (project) {
        const updatedImages = [...(project.images || [])];
        // Ensure the image object exists at this index
        if (!updatedImages[imageIndex]) {
          updatedImages[imageIndex] = {
            id: `${projectId}-img-${imageIndex}`,
            src: '',
            alt: '',
            aspectRatio: 'landscape'
          };
        }
        updatedImages[imageIndex] = { ...updatedImages[imageIndex], src: publicUrl };
        updateProject(projectId, { images: updatedImages });
        toast.success('Video uploaded successfully!');
      }
    } catch (error: any) {
      console.error('Video upload error:', error);
      toast.error(`Failed to upload video: ${error.message || 'Unknown error'}`);
    } finally {
      setUploading(false);
      // Reset the file input
      if (e.target) {
        e.target.value = '';
      }
    }
  };

  const handleCertificateUpload = async (e: React.ChangeEvent<HTMLInputElement>, certIndex: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      // Upload to Supabase storage
      const fileExtension = file.name.split('.').pop();
      const fileName = `certificates/cert-${certIndex}-${Date.now()}.${fileExtension}`;
      
      const url = await uploadFile(file, fileName);
      
      // Update certificates with the new URL
      const updatedCertifications = [...profile.certifications];
      // We'll store the URL in a special format: "Certificate Name|URL"
      // For existing certificates without URLs, we'll add the URL
      const certParts = updatedCertifications[certIndex].split('|');
      const certName = certParts[0];
      updatedCertifications[certIndex] = `${certName}|${url}`;
      
      updateProfile({ certifications: updatedCertifications });
      toast.success('Certificate uploaded successfully!');
    } catch (error) {
      toast.error('Failed to upload certificate');
      console.error('Certificate upload error:', error);
    } finally {
      setUploading(false);
      // Reset the file input
      if (e.target) {
        e.target.value = '';
      }
    }
  };

  const exportData = () => {
    const data = {
      profile: profile,
      projects: projects
    };
    const dataStr = JSON.stringify(data, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'portfolio-data.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        if (data.profile && data.projects) {
          updateProfile(data.profile);
          // Clear existing projects and add imported ones
          data.projects.forEach((project: any) => {
            addProject(project);
          });
          toast.success('Data imported successfully!');
        } else {
          toast.error('Invalid data format');
        }
      } catch (error) {
        toast.error('Failed to parse imported data');
        console.error('Import error:', error);
      }
    };
    reader.readAsText(file);
    // Reset file input
    event.target.value = '';
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10">
                <Lock className="size-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">Admin Access</CardTitle>
              <CardDescription>Enter password to access the portfolio editor</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label>Password</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter admin password"
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>
                <Button type="submit" className="w-full">
                  <Lock className="size-4 mr-2" />
                  Access Admin Panel
                </Button>
              </form>
              <div className="mt-4 text-center">
                <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
                  ← Back to Portfolio
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-light tracking-wide">Portfolio Editor</h1>
            <Badge variant="secondary">Admin</Badge>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/"><Button variant="outline" size="sm"><Home className="size-4 mr-2" />View Site</Button></Link>
            <Button variant="outline" size="sm" onClick={handleReset}><RotateCcw className="size-4 mr-2" />Reset</Button>
            <Button variant="outline" size="sm" onClick={handleLogout}><Lock className="size-4 mr-2" />Logout</Button>
            <Button size="sm" onClick={handleSave}><Save className="size-4 mr-2" />Save All</Button>
          </div>
        </div>
      </header>

      {/* Navigation Cards */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { id: 'profile', icon: User, label: 'Profile', desc: 'Basic info & bio' },
            { id: 'images', icon: Image, label: 'Images', desc: 'Photos & resume' },
            { id: 'skills', icon: Briefcase, label: 'Skills', desc: 'Technical skills' },
            { id: 'education', icon: GraduationCap, label: 'Education', desc: 'Degrees & certs' },
            { id: 'projects', icon: FileText, label: 'Projects', desc: `${projects.length} projects` },
          ].map((tab) => (
            <Card key={tab.id} className={`cursor-pointer transition-all hover:shadow-md ${activeTab === tab.id ? 'ring-2 ring-primary' : ''}`} onClick={() => setActiveTab(tab.id)}>
              <CardContent className="p-4 flex flex-col items-center text-center">
                <tab.icon className="size-8 mb-2 text-primary" />
                <span className="font-medium">{tab.label}</span>
                <span className="text-xs text-muted-foreground">{tab.desc}</span>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><User className="size-5" /> Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-end">
                  <div className="flex gap-2">
                    <input 
                      type="file" 
                      accept=".json" 
                      onChange={importData}
                      className="hidden" 
                      id="import-data"
                    />
                    <Button variant="outline" size="sm" onClick={() => document.getElementById('import-data')?.click()}>
                      <Upload className="size-4 mr-2" />Import Data
                    </Button>
                    <Button variant="outline" size="sm" onClick={exportData}>
                      <Download className="size-4 mr-2" />Export Data
                    </Button>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Full Name</Label><Input value={profile.name} onChange={(e) => updateProfile({ name: e.target.value })} /></div>
                  <div className="space-y-2"><Label>Tagline / Title</Label><Input value={profile.tagline} onChange={(e) => updateProfile({ tagline: e.target.value })} /></div>
                </div>
                <div className="space-y-2"><Label>Hero Introduction</Label><Textarea value={profile.heroIntroduction} onChange={(e) => updateProfile({ heroIntroduction: e.target.value })} rows={2} /></div>
                <div className="space-y-2"><Label>Full Biography</Label><Textarea value={profile.biography} onChange={(e) => updateProfile({ biography: e.target.value })} rows={6} /></div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Mail className="size-5" /> Contact Information</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2"><Label><Mail className="size-4 inline mr-2" />Email</Label><Input value={profile.email} onChange={(e) => updateProfile({ email: e.target.value })} /></div>
                  <div className="space-y-2"><Label><Phone className="size-4 inline mr-2" />Phone</Label><Input value={profile.phone} onChange={(e) => updateProfile({ phone: e.target.value })} /></div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2"><Label><MapPin className="size-4 inline mr-2" />Location</Label><Input value={profile.location} onChange={(e) => updateProfile({ location: e.target.value })} /></div>
                  <div className="space-y-2"><Label>Availability</Label><Input value={profile.availability} onChange={(e) => updateProfile({ availability: e.target.value })} /></div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Linkedin className="size-5" /> Social Links</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2"><Label><Github className="size-4 inline mr-2" />GitHub URL</Label><Input value={profile.socialLinks.github || ''} onChange={(e) => updateProfile({ socialLinks: { ...profile.socialLinks, github: e.target.value } })} /></div>
                  <div className="space-y-2"><Label><Linkedin className="size-4 inline mr-2" />LinkedIn URL</Label><Input value={profile.socialLinks.linkedin || ''} onChange={(e) => updateProfile({ socialLinks: { ...profile.socialLinks, linkedin: e.target.value } })} /></div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Images Tab */}
        {activeTab === 'images' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Image className="size-5" /> Profile Photo</CardTitle>
                <CardDescription>Upload your profile photo (JPEG, PNG, WebP)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-6">
                  <div className="w-32 h-32 rounded-lg overflow-hidden bg-muted border">
                    <img src={profile.portraitImage} alt="Profile" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 space-y-4">
                    <input ref={fileInputRef} type="file" accept="image/*" onChange={handleProfilePhotoUpload} className="hidden" />
                    <Button onClick={() => fileInputRef.current?.click()} disabled={uploading}>
                      <Upload className="size-4 mr-2" />{uploading ? 'Uploading...' : 'Upload New Photo'}
                    </Button>
                    <div className="space-y-2">
                      <Label>Or paste image URL</Label>
                      <Input value={profile.portraitImage} onChange={(e) => updateProfile({ portraitImage: e.target.value })} placeholder="https://..." />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><FileText className="size-5" /> Resume / CV</CardTitle>
                <CardDescription>Upload your resume (PDF format)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <input ref={resumeInputRef} type="file" accept=".pdf" onChange={handleResumeUpload} className="hidden" />
                <div className="flex gap-4">
                  <Button onClick={() => resumeInputRef.current?.click()} disabled={uploading}>
                    <Upload className="size-4 mr-2" />{uploading ? 'Uploading...' : 'Upload Resume'}
                  </Button>
                  {localStorage.getItem('portfolio_resume_url') && (
                    <Button variant="outline" asChild>
                      <a href={localStorage.getItem('portfolio_resume_url') || ''} target="_blank" rel="noopener noreferrer">
                        <Download className="size-4 mr-2" />View Current Resume
                      </a>
                    </Button>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">Uploaded resume will be available for download on your portfolio.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Image className="size-5" /> Name Background Animation</CardTitle>
                <CardDescription>Upload animated GIF to display behind your name on Home page</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <input ref={gifInputRef} type="file" accept="image/gif" onChange={handleGifUpload} className="hidden" />
                <div className="flex gap-4">
                  <Button onClick={() => gifInputRef.current?.click()} disabled={uploading}>
                    <Upload className="size-4 mr-2" />{uploading ? 'Uploading...' : 'Upload Animation GIF'}
                  </Button>
                  {localStorage.getItem('portfolio_name_animation_url') && (
                    <Button variant="outline" asChild>
                      <a href={localStorage.getItem('portfolio_name_animation_url') || ''} target="_blank" rel="noopener noreferrer">
                        <Eye className="size-4 mr-2" />View Current Animation
                      </a>
                    </Button>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">Upload a GIF animation to display behind your name on the Home page. Recommended size: 400x400 pixels.</p>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Skills Tab */}
        {activeTab === 'skills' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <Card>
              <CardHeader><CardTitle>Technical Skills</CardTitle><CardDescription>Edit skills as comma-separated values</CardDescription></CardHeader>
              <CardContent className="space-y-4">
                {[
                  { key: 'programming', label: 'Programming Languages' },
                  { key: 'webDev', label: 'Web Development' },
                  { key: 'dataAnalysis', label: 'Data Analysis & ML' },
                  { key: 'cloud', label: 'Cloud & Infrastructure' },
                  { key: 'projectManagement', label: 'Project Management' },
                ].map(({ key, label }) => (
                  <div key={key} className="space-y-2">
                    <Label>{label}</Label>
                    <Input
                      value={(profile.skills as any)[key].join(', ')}
                      onChange={(e) => updateProfile({ skills: { ...profile.skills, [key]: e.target.value.split(',').map(s => s.trim()).filter(Boolean) } })}
                    />
                    <div className="flex flex-wrap gap-2">{(profile.skills as any)[key].map((skill: string) => <Badge key={skill} variant="secondary">{skill}</Badge>)}</div>
                    <Separator className="mt-4" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Education Tab */}
        {activeTab === 'education' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Award className="size-5" /> Certifications</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {profile.certifications.map((cert, index) => {
                    // Split certificate name and URL if they exist in "name|url" format
                    const certParts = cert.split('|');
                    const certName = certParts[0];
                    const certUrl = certParts[1] || '';
                    
                    return (
                      <div key={index} className="border rounded-lg p-4 space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Certificate {index + 1}</span>
                        </div>
                        
                        <div className="space-y-2">
                          <Label>Certificate Name</Label>
                          <Input 
                            value={certName}
                            onChange={(e) => {
                              const updatedCertifications = [...profile.certifications];
                              updatedCertifications[index] = certUrl ? `${e.target.value}|${certUrl}` : e.target.value;
                              updateProfile({ certifications: updatedCertifications });
                            }}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label>Upload Certificate</Label>
                          <input 
                            type="file" 
                            accept=".pdf,.jpg,.jpeg,.png" 
                            onChange={(e) => handleCertificateUpload(e, index)}
                            className="hidden" 
                            id={`certificate-upload-${index}`}
                          />
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => document.getElementById(`certificate-upload-${index}`)?.click()}
                            disabled={uploading}
                            className="w-full"
                          >
                            <Upload className="size-4 mr-2" />
                            {uploading ? 'Uploading...' : 'Upload Certificate'}
                          </Button>
                          <p className="text-xs text-muted-foreground">
                            Supported formats: PDF, JPG, JPEG, PNG
                          </p>
                        </div>
                        
                        {certUrl && (
                          <div className="space-y-2">
                            <Label>Certificate Preview</Label>
                            <div className="border rounded overflow-hidden">
                              {certUrl.endsWith('.pdf') ? (
                                <iframe 
                                  src={certUrl} 
                                  className="w-full h-40"
                                  title={`Certificate ${index + 1}`}
                                />
                              ) : (
                                <img 
                                  src={certUrl} 
                                  alt={`Certificate ${index + 1}`} 
                                  className="w-full h-auto max-h-40 object-contain"
                                />
                              )}
                            </div>
                            <div className="flex gap-2 pt-2">
                              <Button variant="outline" size="sm" asChild>
                                <a href={certUrl} target="_blank" rel="noopener noreferrer">
                                  <Eye className="size-4 mr-2" />View
                                </a>
                              </Button>
                              <Button variant="outline" size="sm" asChild>
                                <a href={certUrl} download>
                                  <Download className="size-4 mr-2" />Download
                                </a>
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                  
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      const updatedCertifications = [...profile.certifications, 'New Certificate'];
                      updateProfile({ certifications: updatedCertifications });
                    }}
                  >
                    <Plus className="size-4 mr-2" /> Add Certificate
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><GraduationCap className="size-5" /> Education</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {profile.education.map((edu, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3">
                    <div className="grid md:grid-cols-2 gap-3">
                      <div className="space-y-1"><Label className="text-xs">Degree</Label><Input value={edu.degree} onChange={(e) => { const newEdu = [...profile.education]; newEdu[index] = { ...edu, degree: e.target.value }; updateProfile({ education: newEdu }); }} /></div>
                      <div className="space-y-1"><Label className="text-xs">Institution</Label><Input value={edu.institution} onChange={(e) => { const newEdu = [...profile.education]; newEdu[index] = { ...edu, institution: e.target.value }; updateProfile({ education: newEdu }); }} /></div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-3">
                      <div className="space-y-1"><Label className="text-xs">Years</Label><Input value={edu.years} onChange={(e) => { const newEdu = [...profile.education]; newEdu[index] = { ...edu, years: e.target.value }; updateProfile({ education: newEdu }); }} /></div>
                      <div className="space-y-1"><Label className="text-xs">Specialization</Label><Input value={edu.specialization || ''} onChange={(e) => { const newEdu = [...profile.education]; newEdu[index] = { ...edu, specialization: e.target.value }; updateProfile({ education: newEdu }); }} /></div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Manage Projects</CardTitle>
                <CardDescription>Add, edit, or remove portfolio projects</CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={() => {
                  const newProject: any = {
                    id: Date.now().toString(),
                    title: 'New Project',
                    category: 'machine-learning',
                    year: new Date().getFullYear().toString(),
                    slug: 'new-project-' + Date.now(),
                    coverImage: '',
                    description: '',
                    technologies: [],
                    images: []
                  };
                  addProject(newProject);
                  toast.success('New project added');
                }}>
                  <Plus className="size-4 mr-2" /> Add New Project
                </Button>
              </CardContent>
            </Card>

            {projects.map((project, projectIndex) => (
              <Card key={project.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                    <Button variant="destructive" size="sm" onClick={() => { if (confirm('Delete this project?')) { deleteProject(project.id); toast.success('Project deleted'); } }}>
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2"><Label>Title</Label><Input value={project.title} onChange={(e) => updateProject(project.id, { title: e.target.value })} /></div>
                    <div className="space-y-2"><Label>Slug</Label><Input value={project.slug} onChange={(e) => updateProject(project.id, { slug: e.target.value })} /></div>
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2"><Label>Year</Label><Input value={project.year} onChange={(e) => updateProject(project.id, { year: e.target.value })} /></div>
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <select 
                        value={project.category} 
                        onChange={(e) => updateProject(project.id, { category: e.target.value as any })}
                        className="w-full p-2 border rounded-md bg-background"
                      >
                        <option value="machine-learning">Machine Learning</option>
                        <option value="nlp">NLP</option>
                        <option value="data-analysis">Data Analysis</option>
                        <option value="web-dev">Web Development</option>
                        <option value="cloud">Cloud</option>
                      </select>
                    </div>
                    <div className="space-y-2"><Label>Accuracy</Label><Input value={project.accuracy || ''} onChange={(e) => updateProject(project.id, { accuracy: e.target.value })} placeholder="e.g. 88%" /></div>
                  </div>
                  
                  <div className="space-y-2"><Label>Description</Label><Textarea value={project.description} onChange={(e) => updateProject(project.id, { description: e.target.value })} rows={3} /></div>
                  
                  <div className="space-y-2"><Label>Technologies (comma-separated)</Label><Input value={project.technologies?.join(', ') || ''} onChange={(e) => updateProject(project.id, { technologies: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })} /></div>
                  
                  <div className="space-y-2"><Label>Project Link/GitHub URL</Label><Input value={project.github || ''} onChange={(e) => updateProject(project.id, { github: e.target.value })} placeholder="https://github.com/username/project" /></div>
                  
                  <div className="space-y-2"><Label>Cover Image URL</Label><Input value={project.coverImage} onChange={(e) => updateProject(project.id, { coverImage: e.target.value })} /></div>
                  
                  {/* Cover Image Preview */}
                  {project.coverImage && (
                    <div className="space-y-2">
                      <Label>Cover Image Preview</Label>
                      <div className="border rounded-lg overflow-hidden max-w-md">
                        <img src={project.coverImage} alt="Cover" className="w-full h-auto" />
                      </div>
                    </div>
                  )}
                  
                  {/* Image Upload Section */}
                  <div className="space-y-4 pt-4 border-t">
                    <h3 className="text-lg font-medium">Project Images</h3>
                    
                    {/* Add New Image Button */}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => {
                        const newImage = {
                          id: `${project.id}-${Date.now()}`,
                          src: '',
                          alt: '',
                          aspectRatio: 'landscape' as const
                        };
                        const updatedImages = project.images ? [...project.images, newImage] : [newImage];
                        updateProject(project.id, { images: updatedImages });
                      }}
                    >
                      <Plus className="size-4 mr-2" /> Add Image
                    </Button>
                    
                    {/* Existing Images */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {project.images && project.images.length > 0 ? (
                        project.images.map((image, index) => (
                          <div key={image.id} className="border rounded-lg p-4 space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium">Image {index + 1}</span>
                              <Button 
                                variant="destructive" 
                                size="sm" 
                                onClick={() => {
                                  const updatedImages = project.images?.filter((_, i) => i !== index) || [];
                                  updateProject(project.id, { images: updatedImages });
                                }}
                              >
                                <Trash2 className="size-4" />
                              </Button>
                            </div>
                            
                            <div className="space-y-2">
                              <Label>Image URL</Label>
                              <Input 
                                value={image.src} 
                                onChange={(e) => {
                                  const updatedImages = [...(project.images || [])];
                                  updatedImages[index] = { ...updatedImages[index], src: e.target.value };
                                  updateProject(project.id, { images: updatedImages });
                                }} 
                              />
                            </div>
                            
                            <div className="space-y-2">
                              <Label>Alt Text</Label>
                              <Input 
                                value={image.alt} 
                                onChange={(e) => {
                                  const updatedImages = [...(project.images || [])];
                                  updatedImages[index] = { ...updatedImages[index], alt: e.target.value };
                                  updateProject(project.id, { images: updatedImages });
                                }} 
                              />
                            </div>
                            
                            <div className="space-y-2">
                              <Label>Aspect Ratio</Label>
                              <select 
                                value={image.aspectRatio} 
                                onChange={(e) => {
                                  const updatedImages = [...(project.images || [])];
                                  updatedImages[index] = { ...updatedImages[index], aspectRatio: e.target.value as AspectRatio };
                                  updateProject(project.id, { images: updatedImages });
                                }}
                                className="w-full p-2 border rounded-md bg-background"
                              >
                                <option value="landscape">Landscape</option>
                                <option value="portrait">Portrait</option>
                                <option value="square">Square</option>
                              </select>
                            </div>
                            
                            {image.src && (
                              <div className="border rounded overflow-hidden">
                                {image.src.includes('.mp4') || image.src.includes('.webm') || image.src.includes('.mov') || image.src.includes('.avi') ? (
                                  <video 
                                    src={image.src} 
                                    controls 
                                    className="w-full h-auto max-h-40 object-cover"
                                  />
                                ) : (
                                  <img src={image.src} alt={image.alt} className="w-full h-auto max-h-40 object-cover" />
                                )}
                              </div>
                            )}
                          </div>
                        ))
                      ) : (
                        <div className="col-span-full text-center py-8 text-muted-foreground">
                          No images added yet. Click "Add Image" to add media to this project.
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
