// Animation Design System — single source of truth for every GSAP animation
// in the site. Keeping these as constants (not inlined magic numbers) is what
// makes the motion feel like one system instead of a pile of one-off effects.

export const duration = {
  micro: 0.2, // button/hover feedback
  base: 0.5, // small UI reveals
  entrance: 0.8, // section reveals on scroll
  hero: 1.2, // hero entrance beats
};

export const ease = {
  entrance: "power3.out",
  hover: "power2.inOut",
  soft: "power1.out",
};

export const stagger = {
  cards: 0.1, // product/badge grids
  badges: 0.05, // award badges, tight sequence
  lines: 0.04, // SplitType line-by-line text reveals
};

export const move = {
  riseDistance: 24, // px, standard fade+rise reveal
  sideDistance: 40, // px, lateral text entrances
  hoverScale: 1.03,
};

export const isDesktop = () =>
  typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
