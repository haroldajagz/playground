"use client";

import Image from "next/image";
import Link from "next/link";
import { useAudio } from "@/context/audio-provider";
import { useAppStore } from "@/store/use-app-store";

interface NavigationProps {
  centerText?: string;
  centerSubtext?: string;
}

export function Navigation({ centerText, centerSubtext }: NavigationProps) {
  const { toggle } = useAudio();
  const isAudioPlaying = useAppStore((s) => s.isAudioPlaying);

  return (
    <nav className="fixed top-0 left-0 right-0 z-(--z-nav) flex items-end justify-between px-(--spacing-page) py-5">
      <Link href="/" className="text-[10px] text-foreground uppercase tracking-wide">
        PLAYGROUND
      </Link>

      {centerText && (
        <p className="text-[10px] text-foreground uppercase tracking-wide hidden md:block">
          {centerText}
          {centerSubtext && (
            <span className="text-muted"> – {centerSubtext}</span>
          )}
        </p>
      )}

      <button
        onClick={toggle}
        aria-label={isAudioPlaying ? "Mute audio" : "Play audio"}
        className="flex items-center gap-1"
      >
        <Image
          src="/images/speaker.svg"
          alt="Speaker"
          width={11}
          height={11}
          className={isAudioPlaying ? "opacity-100" : "opacity-50"}
        />
        <Image
          src="/images/waveform.svg"
          alt="Waveform"
          width={32}
          height={10}
          className={isAudioPlaying ? "opacity-100" : "opacity-50"}
        />
      </button>
    </nav>
  );
}
