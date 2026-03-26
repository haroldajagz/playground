"use client";

import { Agentation } from "agentation";
import { AudioPlayer } from "./audio-player";

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main>{children}</main>
      <AudioPlayer />
      <Agentation />
    </>
  );
}
