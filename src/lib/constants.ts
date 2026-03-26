export const SITE_CONFIG = {
  name: "The Compound",
  tagline: "the compound™",
  description: "A creative collective and event series",
} as const;

export const PAGINATION = {
  pageSize: 6,
  rootMargin: "200px",
} as const;

export type InteractivityLevel = "low" | "medium" | "high";
