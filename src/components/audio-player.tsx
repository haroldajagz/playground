"use client";

import { useAppStore } from "@/store/use-app-store";

function WaveformBars() {
  return (
    <div className="flex items-end gap-0.5 h-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className="w-0.5 bg-background rounded-full animate-pulse"
          style={{
            height: `${40 + Math.random() * 60}%`,
            animationDelay: `${i * 100}ms`,
            animationDuration: `${600 + i * 100}ms`,
          }}
        />
      ))}
    </div>
  );
}

export function AudioPlayer() {
  const isAudioPlaying = useAppStore((s) => s.isAudioPlaying);

  if (!isAudioPlaying) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-(--z-audio) flex items-center gap-3 px-4 py-2 bg-primary text-background rounded-(--radius-full) shadow-lg">
      <WaveformBars />
      <span className="text-sm font-medium whitespace-nowrap">Now playing</span>
    </div>
  );
}
