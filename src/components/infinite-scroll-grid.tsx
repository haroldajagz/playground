"use client";

import { useEffect } from "react";
import { useProjects } from "@/hooks/use-projects";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { StaggeredGrid } from "./staggered-grid";
import { PAGINATION } from "@/lib/constants";

export function InfiniteScrollGrid() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useProjects();

  const { ref: sentinelRef, isIntersecting } = useIntersectionObserver<HTMLDivElement>({
    rootMargin: PAGINATION.rootMargin,
    enabled: hasNextPage && !isFetchingNextPage,
  });

  useEffect(() => {
    if (isIntersecting && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [isIntersecting, hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isLoading) {
    return (
      <div className="flex gap-(--spacing-grid-gap) px-(--spacing-page)">
        <div className="flex-1 flex flex-col gap-(--spacing-grid-gap)">
          {Array.from({ length: 2 }).map((_, i) => (
            <div
              key={`l-${i}`}
              className="w-full bg-surface animate-pulse"
              style={{ aspectRatio: "624 / 707" }}
            />
          ))}
        </div>
        <div className="flex-1 flex flex-col gap-(--spacing-grid-gap) mt-[55%] md:mt-[412px]">
          {Array.from({ length: 2 }).map((_, i) => (
            <div
              key={`r-${i}`}
              className="w-full bg-surface animate-pulse"
              style={{ aspectRatio: "624 / 707" }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-(--spacing-section) text-muted text-sm uppercase">
        Something went wrong loading projects.
      </div>
    );
  }

  const projects = data?.pages.flatMap((page) => page.projects) ?? [];

  return (
    <div>
      <StaggeredGrid projects={projects} />

      <div ref={sentinelRef} className="h-px" />

      {isFetchingNextPage && (
        <div className="flex justify-center py-8">
          <div className="w-5 h-5 border border-foreground border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}
