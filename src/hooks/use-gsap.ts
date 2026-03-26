"use client";

import { useEffect } from "react";
import { registerGSAPPlugins } from "@/lib/gsap-config";

export function useGSAP(callback: () => (() => void) | void, deps: unknown[] = []) {
  useEffect(() => {
    let cleanup: (() => void) | void;

    registerGSAPPlugins().then(() => {
      cleanup = callback();
    });

    return () => {
      cleanup?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
