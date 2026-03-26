import { gsap } from "gsap";

let registered = false;

export async function registerGSAPPlugins() {
  if (registered || typeof window === "undefined") return gsap;

  const { ScrollTrigger } = await import("gsap/ScrollTrigger");
  gsap.registerPlugin(ScrollTrigger);
  registered = true;

  return gsap;
}

export { gsap };
