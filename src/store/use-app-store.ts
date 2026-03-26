import { create } from "zustand";
import type { InteractivityLevel } from "@/lib/constants";

interface AppState {
  isAudioPlaying: boolean;
  interactivityLevel: InteractivityLevel;
  toggleAudio: () => void;
  setAudioPlaying: (playing: boolean) => void;
  setInteractivityLevel: (level: InteractivityLevel) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isAudioPlaying: false,
  interactivityLevel: "high",
  toggleAudio: () => set((s) => ({ isAudioPlaying: !s.isAudioPlaying })),
  setAudioPlaying: (playing) => set({ isAudioPlaying: playing }),
  setInteractivityLevel: (level) => set({ interactivityLevel: level }),
}));
