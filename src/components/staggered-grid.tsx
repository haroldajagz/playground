"use client";

import { ProjectCard } from "./project-card";
import type { Project } from "@/lib/types";

interface StaggeredGridProps {
  projects: Project[];
}

export function StaggeredGrid({ projects }: StaggeredGridProps) {
  const leftColumn = projects.filter((_, i) => i % 2 === 0);
  const rightColumn = projects.filter((_, i) => i % 2 === 1);

  return (
    <div className="flex gap-16 px-(--spacing-page)">
      {/* Left column */}
      <div className="flex-1 flex flex-col gap-[545px]">
        {leftColumn.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* Right column — offset down to create stagger */}
      <div className="flex-1 flex flex-col gap-[545px] mt-[412px]">
        {rightColumn.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
