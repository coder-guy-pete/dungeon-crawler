/** Readers who ask their system for less motion get still pictures and instant text. */
export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
