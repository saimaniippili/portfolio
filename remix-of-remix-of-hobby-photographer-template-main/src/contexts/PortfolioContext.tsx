import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { photographerInfo as defaultProfile } from '@/data/photographer';
import { projects as defaultProjects } from '@/data/projects';
import type { ProfileInfo, Project } from '@/types';
import { supabase } from '@/integrations/supabase/client';

interface PortfolioContextType {
  profile: ProfileInfo;
  projects: Project[];
  updateProfile: (updates: Partial<ProfileInfo>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  addProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  resetToDefaults: () => void;
  loading: boolean;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

const STORAGE_KEYS = {
  profile: 'portfolio_profile',
  projects: 'portfolio_projects',
};

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<ProfileInfo>(defaultProfile);
  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [loading, setLoading] = useState(true);

  // Load data from Supabase on app start
  useEffect(() => {
    const loadData = async () => {
      try {
        // Try to load from Supabase first
        const { data: profileData, error: profileError } = await supabase
          .from('portfolio_data')
          .select('data')
          .eq('key', 'profile')
          .single();

        const { data: projectsData, error: projectsError } = await supabase
          .from('portfolio_data')
          .select('data')
          .eq('key', 'projects')
          .single();

        if (profileData && projectsData) {
          setProfile(profileData.data);
          setProjects(projectsData.data);
        } else {
          // If no data in Supabase, try localStorage
          const savedProfile = localStorage.getItem(STORAGE_KEYS.profile);
          const savedProjects = localStorage.getItem(STORAGE_KEYS.projects);
          
          if (savedProfile && savedProjects) {
            setProfile(JSON.parse(savedProfile));
            setProjects(JSON.parse(savedProjects));
          }
        }
      } catch (error) {
        console.error('Error loading data:', error);
        // Fallback to localStorage
        try {
          const savedProfile = localStorage.getItem(STORAGE_KEYS.profile);
          const savedProjects = localStorage.getItem(STORAGE_KEYS.projects);
          
          if (savedProfile && savedProjects) {
            setProfile(JSON.parse(savedProfile));
            setProjects(JSON.parse(savedProjects));
          }
        } catch (localStorageError) {
          console.error('Error loading from localStorage:', localStorageError);
        }
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Save data to Supabase whenever it changes
  useEffect(() => {
    if (loading) return;

    const saveData = async () => {
      try {
        // Save to Supabase
        await supabase.from('portfolio_data').upsert([
          { key: 'profile', data: profile }
        ], { onConflict: 'key' });

        await supabase.from('portfolio_data').upsert([
          { key: 'projects', data: projects }
        ], { onConflict: 'key' });

        // Also save to localStorage as backup
        localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
        localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
      } catch (error) {
        console.error('Error saving data to Supabase:', error);
        // Fallback to localStorage only
        try {
          localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
          localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
        } catch (localStorageError) {
          console.error('Error saving to localStorage:', localStorageError);
        }
      }
    };

    saveData();
  }, [profile, projects, loading]);

  const updateProfile = (updates: Partial<ProfileInfo>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const addProject = (project: Project) => {
    setProjects(prev => [...prev, project]);
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  const resetToDefaults = () => {
    setProfile(defaultProfile);
    setProjects(defaultProjects);
    try {
      localStorage.removeItem(STORAGE_KEYS.profile);
      localStorage.removeItem(STORAGE_KEYS.projects);
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  };

  return (
    <PortfolioContext.Provider value={{ profile, projects, updateProfile, updateProject, addProject, deleteProject, resetToDefaults, loading }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}