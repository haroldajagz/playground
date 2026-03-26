"use client";

import { useRef, useCallback } from "react";
import { useAppStore } from "@/store/use-app-store";

export function useVideoHover() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const interactivityLevel = useAppStore((s) => s.interactivityLevel);

  const onMouseEnter = useCallback(() => {
    if (interactivityLevel === "low") return;
    videoRef.current?.play().catch(() => {});
  }, [interactivityLevel]);

  const onMouseLeave = useCallback(() => {
    if (!videoRef.current) return;
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
  }, []);

  return { videoRef, onMouseEnter, onMouseLeave };
}
