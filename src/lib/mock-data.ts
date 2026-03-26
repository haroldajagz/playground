import { Project, ProjectsPage } from "./types";
import { PAGINATION } from "./constants";

const MOCK_PROJECTS: Project[] = [
  {
    id: "1",
    slug: "the-compound",
    title: "THE COMPOUND",
    category: "BRANDING",
    thumbnail: "/images/Frame 4.png",
    images: [
      "/videos/logo-reveal-1.mp4",
      "/videos/logo-reveal-2.mp4",
      "/images/Frame 4.png",
      "/images/Frame 5.png",
      "/videos/logo-badge.mp4",
      "/videos/poster-vid-1.mp4",
      "/videos/poster-vid.mp4",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return MOCK_PROJECTS.find((p) => p.slug === slug);
}

export function getAllProjects(): Project[] {
  return MOCK_PROJECTS;
}

export async function fetchProjects(
  cursor: string | null
): Promise<ProjectsPage> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const startIndex = cursor ? parseInt(cursor, 10) : 0;
  const endIndex = startIndex + PAGINATION.pageSize;
  const projects = MOCK_PROJECTS.slice(startIndex, endIndex);
  const nextCursor = endIndex < MOCK_PROJECTS.length ? String(endIndex) : null;

  return { projects, nextCursor };
}
