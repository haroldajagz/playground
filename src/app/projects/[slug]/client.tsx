"use client";

import { Navigation } from "@/components/navigation";
import { RevealImage } from "@/components/reveal-image";
import type { Project } from "@/lib/types";

interface Props {
  project: Project;
}

export function ProjectDetailClient({ project }: Props) {
  const leftImages = project.images.filter((_, i) => i % 2 === 0);
  const rightImages = project.images.filter((_, i) => i % 2 === 1);

  return (
    <>
      <Navigation centerText={project.title} centerSubtext={project.category} />

      <div className="pt-[100px] pb-(--spacing-section)">
        <div className="flex gap-16 px-(--spacing-page)">
          {/* Left column */}
          <div className="flex-1 flex flex-col gap-[545px]">
            {leftImages.map((src, i) => (
              <RevealImage
                key={i}
                src={src}
                alt={`${project.title} – ${i * 2 + 1}`}
              />
            ))}
          </div>

          {/* Right column — staggered offset */}
          <div className="flex-1 flex flex-col gap-[545px] mt-[412px]">
            {rightImages.map((src, i) => (
              <RevealImage
                key={i}
                src={src}
                alt={`${project.title} – ${i * 2 + 2}`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
