"use client";

import { createContext, useContext, useRef, useEffect, useCallback } from "react";
import { useAppStore } from "@/store/use-app-store";

interface AudioContextValue {
  play: () => void;
  pause: () => void;
  toggle: () => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isAudioPlaying = useAppStore((s) => s.isAudioPlaying);
  const setAudioPlaying = useAppStore((s) => s.setAudioPlaying);

  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.loop = true;
    // Set a source when you have an audio file:
    // audioRef.current.src = "/audio/track.mp3";
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!audioRef.current?.src) return;
    if (isAudioPlaying) {
      audioRef.current.play().catch(() => setAudioPlaying(false));
    } else {
      audioRef.current.pause();
    }
  }, [isAudioPlaying, setAudioPlaying]);

  const play = useCallback(() => setAudioPlaying(true), [setAudioPlaying]);
  const pause = useCallback(() => setAudioPlaying(false), [setAudioPlaying]);
  const toggle = useCallback(() => useAppStore.getState().toggleAudio(), []);

  return (
    <AudioContext.Provider value={{ play, pause, toggle }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error("useAudio must be used within AudioProvider");
  return ctx;
}
