import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Project } from '@/types';
import { cn } from '@/lib/utils';
import { Github, Play, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ProjectCardProps {
  project: Project;
  aspectRatio?: 'portrait' | 'landscape' | 'square';
  showCategory?: boolean;
  index?: number;
}

/**
 * Project card component with compact design and video preview on hover
 * Uses circular design as per user preference
 */
export function ProjectCard({ 
  project, 
  aspectRatio, 
  showCategory = true,
  index = 0 
}: ProjectCardProps) {
  const [isLoaded, setIsLoaded] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const [previewVideo, setPreviewVideo] = React.useState<string | null>(null);
  const [videoError, setVideoError] = React.useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const ratio = aspectRatio || 'landscape';
  
  // Safely check if project has images and video preview
  const hasImages = project.images && project.images.length > 0;
  const hasVideo = hasImages && project.images.some(img => 
    img.src.includes('.mp4') || 
    img.src.includes('.webm') || 
    img.src.includes('.mov') ||
    img.src.includes('.avi')
  );
  
  // Check if project has GitHub link
  const hasGithub = project.github && project.github.length > 0;

  // Find the first video in the project images for preview
  React.useEffect(() => {
    if (isHovered && hasVideo && hasImages) {
      const video = project.images.find(img => 
        img.src.includes('.mp4') || 
        img.src.includes('.webm') || 
        img.src.includes('.mov') ||
        img.src.includes('.avi')
      );
      if (video) {
        setPreviewVideo(video.src);
        setVideoError(false);
      }
    } else {
      setPreviewVideo(null);
      setVideoError(false);
    }
  }, [isHovered, hasVideo, hasImages, project.images]);

  // Handle video playback
  React.useEffect(() => {
    if (videoRef.current && previewVideo) {
      try {
        videoRef.current.load();
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.warn("Video autoplay prevented:", error);
          });
        }
      } catch (error) {
        console.warn("Error playing video:", error);
        setVideoError(true);
      }
    }
  }, [previewVideo]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Compact Circular Project Card */}
      <div className="relative">
        <Link
          to={`/project/${project.slug}`}
          className="block relative mx-auto w-40 h-40 rounded-full overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 border-4 border-white dark:border-gray-800"
        >
          {/* Main Image */}
          <div className="relative w-full h-full rounded-full overflow-hidden">
            {/* Loading placeholder or fallback */}
            {!isLoaded && (
              <div className="absolute inset-0 bg-muted flex items-center justify-center rounded-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            )}
            
            {/* Main image - use coverImage or fallback to a default */}
            <motion.img
              src={project.coverImage || '/placeholder-image.jpg'}
              alt={project.title}
              className={cn(
                'absolute inset-0 w-full h-full object-cover transition-all duration-700 rounded-full',
                isLoaded ? 'opacity-100' : 'opacity-0',
                'group-hover:scale-110'
              )}
              loading={index < 6 ? 'eager' : 'lazy'}
              onLoad={() => setIsLoaded(true)}
              onError={(e) => {
                // Set a fallback image if the cover image fails to load
                const target = e.target as HTMLImageElement;
                target.src = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNjk0MTg0NzMx&ixlib=rb-4.0.3&q=80&w=1080';
                setIsLoaded(true);
              }}
            />
            
            {/* Video Preview Overlay */}
            {previewVideo && isHovered && !videoError && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 rounded-full overflow-hidden"
              >
                <video
                  ref={videoRef}
                  src={previewVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover rounded-full"
                  onError={() => setVideoError(true)}
                />
                <div className="absolute inset-0 bg-black/20 rounded-full" />
              </motion.div>
            )}
            
            {/* Video Error Placeholder */}
            {videoError && isHovered && (
              <div className="absolute inset-0 bg-muted flex items-center justify-center rounded-full">
                <Play className="size-8 text-muted-foreground" />
              </div>
            )}
            
            {/* Play Icon for Videos */}
            {hasVideo && (
              <div className="absolute top-2 right-2 bg-black/70 text-white rounded-full p-1.5 z-10">
                <Play className="size-4" />
              </div>
            )}
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
            
            {/* Project Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-3 space-y-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-full">
              <h3 className="text-white text-sm font-medium tracking-wide truncate">
                {project.title}
              </h3>
              {showCategory && project.category && (
                <div className="flex items-center gap-1 text-xs text-white/80 font-light tracking-wide">
                  <span className="capitalize truncate">{project.category}</span>
                </div>
              )}
            </div>
          </div>
        </Link>
        
        {/* GitHub Link - Positioned properly without cutting off */}
        {hasGithub && (
          <a 
            href={project.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-2 shadow-md hover:scale-110 transition-transform duration-300 z-10 border-2 border-background"
            onClick={(e) => e.stopPropagation()}
          >
            <Github className="size-3" />
          </a>
        )}
      </div>
      
      {/* Project Title Below */}
      <div className="mt-4 text-center">
        <h3 className="text-sm font-medium tracking-wide truncate">{project.title}</h3>
        {project.category && (
          <p className="text-xs text-muted-foreground capitalize mt-1">{project.category}</p>
        )}
      </div>
    </motion.div>
  );
}