"use client";

import Image from "next/image";
import Link from "next/link";
import { useVideoHover } from "@/hooks/use-video-hover";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { videoRef, onMouseEnter, onMouseLeave } = useVideoHover();

  return (
    <Link
      href={`/projects/${project.slug}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="group relative block w-full bg-surface overflow-hidden"
    >
      <Image
        src={project.thumbnail}
        alt={project.title}
        width={1200}
        height={1400}
        className="w-full h-auto object-cover transition-transform duration-(--duration-slow) ease-(--ease-out-expo) group-hover:scale-105"
        sizes="(max-width: 768px) 50vw, 45vw"
      />

      {project.videoUrl && (
        <video
          ref={videoRef}
          src={project.videoUrl}
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-(--duration-normal) group-hover:opacity-100"
        />
      )}
    </Link>
  );
}
