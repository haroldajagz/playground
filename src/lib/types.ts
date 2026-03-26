export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  thumbnail: string;
  images: string[];
  videoUrl?: string;
}

export interface ProjectsPage {
  projects: Project[];
  nextCursor: string | null;
}
