import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'Toxic Comment Classification',
    category: 'nlp',
    year: '2024',
    slug: 'toxic-comment-classification',
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNjk0MTg0NzMx&ixlib=rb-4.0.3&q=80&w=1080',
    github: 'https://github.com/example/toxic-comment-classification',
    description: 'Built an NLP model using TF-IDF and Logistic Regression to classify toxic comments with 88% accuracy. Reduced false positives by 10% through feature engineering and visualized insights with Seaborn.',
    technologies: ['Python', 'TF-IDF', 'Logistic Regression', 'Seaborn', 'NLP'],
    accuracy: '88%',
    images: [
      {
        id: '1-1',
        src: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNjk0MTg0NzMx&ixlib=rb-4.0.3&q=80&w=1080',
        alt: 'NLP Pipeline Architecture',
        aspectRatio: 'landscape'
      },
      {
        id: '1-2',
        src: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
        alt: 'Model Training Process',
        aspectRatio: 'landscape',
        caption: 'Training process visualization'
      },
      {
        id: '1-3',
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNjk0MTg0NzMx&ixlib=rb-4.0.3&q=80&w=1080',
        alt: 'Model Performance Metrics',
        aspectRatio: 'square'
      }
    ]
  },
  {
    id: '2',
    title: 'House Price Prediction',
    category: 'machine-learning',
    year: '2024',
    slug: 'house-price-prediction',
    coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNjk0MTg0NzMx&ixlib=rb-4.0.3&q=80&w=1080',
    github: 'https://github.com/example/house-price-prediction',
    description: 'Developed predictive models using SVM and Random Forest on housing data achieving 85% accuracy. Improved predictions by 15% through feature engineering and EDA on location and size parameters.',
    technologies: ['Python', 'SVM', 'Random Forest', 'Pandas', 'Scikit-learn', 'EDA'],
    accuracy: '85%',
    images: [
      {
        id: '2-1',
        src: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNjk0MTg0NzMx&ixlib=rb-4.0.3&q=80&w=1080',
        alt: 'Feature Engineering Analysis',
        aspectRatio: 'landscape'
      },
      {
        id: '2-2',
        src: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNjk0MTg0NzMx&ixlib=rb-4.0.3&q=80&w=1080',
        alt: 'Data Analytics Dashboard',
        aspectRatio: 'landscape'
      },
      {
        id: '2-3',
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNjk0MTg0NzMx&ixlib=rb-4.0.3&q=80&w=1080',
        alt: 'Prediction Results',
        aspectRatio: 'square'
      }
    ]
  },
  {
    id: '3',
    title: 'Fake Job Detection Pipeline',
    category: 'nlp',
    year: '2024',
    slug: 'fake-job-detection',
    coverImage: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNjk0MTg0NzMx&ixlib=rb-4.0.3&q=80&w=1080',
    github: 'https://github.com/example/fake-job-detection',
    description: 'Built an NLP pipeline using TF-IDF and Random Forest to detect fake job postings with 90% accuracy. Highlighted fraud patterns with Seaborn visualizations for improved recruiter decision-making.',
    technologies: ['Python', 'TF-IDF', 'Random Forest', 'Seaborn', 'NLP', 'Pandas'],
    accuracy: '90%',
    images: [
      {
        id: '3-1',
        src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNjk0MTg0NzMx&ixlib=rb-4.0.3&q=80&w=1080',
        alt: 'Fraud Pattern Analysis',
        aspectRatio: 'landscape'
      },
      {
        id: '3-2',
        src: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
        alt: 'Detection Algorithm Demo',
        aspectRatio: 'landscape',
        caption: 'Real-time detection demo'
      },
      {
        id: '3-3',
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNjk0MTg0NzMx&ixlib=rb-4.0.3&q=80&w=1080',
        alt: 'Model Metrics',
        aspectRatio: 'square'
      }
    ]
  },
  {
    id: '4',
    title: 'Online Job Portal',
    category: 'web-dev',
    year: '2024',
    slug: 'online-job-portal',
    coverImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNjk0MTg0NzMx&ixlib=rb-4.0.3&q=80&w=1080',
    github: 'https://github.com/example/online-job-portal',
    description: 'Led a 3-member team in developing a full-stack Online Job Portal, overseeing design, development, and deployment. Implemented user authentication, job listings, and application tracking features.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'JavaScript', 'CSS'],
    images: [
      {
        id: '4-1',
        src: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNjk0MTg0NzMx&ixlib=rb-4.0.3&q=80&w=1080',
        alt: 'Job Portal Dashboard',
        aspectRatio: 'landscape'
      },
      {
        id: '4-2',
        src: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
        alt: 'Portal Walkthrough',
        aspectRatio: 'landscape',
        caption: 'Interactive portal walkthrough'
      }
    ]
  }
];

// Helper function to get project by slug
export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find(project => project.slug === slug);
};

// Helper function to get projects by category
export const getProjectsByCategory = (category: string): Project[] => {
  if (category === 'all') return projects;
  return projects.filter(project => project.category === category);
};

// Helper function to get featured projects (first 4)
export const getFeaturedProjects = (): Project[] => {
  return projects.slice(0, 4);
};

// Helper function to get next/previous project
export const getAdjacentProjects = (currentSlug: string): { prev: Project | null; next: Project | null } => {
  const currentIndex = projects.findIndex(p => p.slug === currentSlug);
  
  return {
    prev: currentIndex > 0 ? projects[currentIndex - 1] : null,
    next: currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null
  };
};