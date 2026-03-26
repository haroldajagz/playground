"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchProjects } from "@/lib/mock-data";

export function useProjects() {
  return useInfiniteQuery({
    queryKey: ["projects"],
    queryFn: ({ pageParam }) => fetchProjects(pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });
}
