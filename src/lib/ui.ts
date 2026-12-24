/**
 * Buttons and links.
 *
 *   btnPrimary  solid coral, ink text, an arrow that nudges on hover.
 *   btnQuiet    outlined in the ground's text colour.
 *   textLink    an underlined inline link in the ground's text colour.
 */

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-[8px] font-[640] tracking-[-0.01em] whitespace-nowrap transition-[background-color,border-color,color,translate] duration-200 ease-out active:translate-y-px disabled:pointer-events-none disabled:opacity-55";
const arrow = "after:content-['→'] after:transition-[translate] after:duration-200 hover:after:translate-x-0.5";

export const btnSize = {
  sm: "h-11 px-4 text-[0.9375rem]",
  md: "h-13 px-6 text-[1rem]",
} as const;

export const btnPrimary = `${base} ${arrow} ${btnSize.md} bg-[var(--btn)] text-[var(--btn-fg)] hover:bg-[var(--btn-hover)]`;

export const btnPrimarySm = `${base} ${arrow} ${btnSize.sm} bg-[var(--btn)] text-[var(--btn-fg)] hover:bg-[var(--btn-hover)]`;

export const btnQuiet = `btn-quiet ${base} ${btnSize.md} border border-[color-mix(in_oklab,var(--fg)_55%,transparent)] text-fg hover:border-fg hover:bg-[color-mix(in_oklab,var(--fg)_8%,transparent)]`;

export const textLink =
  "font-semibold text-fg underline decoration-[color-mix(in_oklab,var(--fg)_35%,transparent)] decoration-2 underline-offset-[6px] transition-[text-decoration-color] hover:decoration-coral";
