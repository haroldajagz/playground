"use client";

import { useRef } from "react";
import { useGSAP } from "@/hooks/use-gsap";
import { gsap } from "@/lib/gsap-config";
import { useAppStore } from "@/store/use-app-store";

interface ParallaxWrapperProps {
  children: React.ReactNode;
  speed?: number;
  direction?: "vertical" | "horizontal";
  className?: string;
}

export function ParallaxWrapper({
  children,
  speed = 50,
  direction = "vertical",
  className,
}: ParallaxWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const interactivityLevel = useAppStore((s) => s.interactivityLevel);

  useGSAP(() => {
    if (interactivityLevel === "low" || !ref.current) return;

    const prop = direction === "vertical" ? "y" : "x";

    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        [prop]: -speed,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [speed, direction, interactivityLevel]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
