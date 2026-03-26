"use client";

import Image from "next/image";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

interface RevealImageProps {
  src: string;
  alt: string;
}

function isVideo(src: string) {
  return /\.(mp4|webm|mov)$/i.test(src);
}

export function RevealImage({ src, alt }: RevealImageProps) {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
    once: true,
  });

  return (
    <div
      ref={ref}
      className="group w-full bg-surface overflow-hidden transition-all duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{
        opacity: isIntersecting ? 1 : 0,
        transform: isIntersecting ? "translateY(0)" : "translateY(60px)",
      }}
    >
      {isVideo(src) ? (
        <video
          src={src}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-auto object-cover transition-transform duration-[0.8s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={1400}
          className="w-full h-auto object-cover transition-transform duration-[0.8s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, 45vw"
        />
      )}
    </div>
  );
}
