/**
 * Button system.
 *
 * Three levels of emphasis, and they are deliberately not interchangeable:
 *
 *   signal    coral. The one action we want on this screen. At most one per view.
 *   primary   cobalt. The section's own accent — tone-aware, so it inverts to
 *             white on a cobalt block without a second class.
 *   secondary hairline outline. Everything else.
 *
 * Coral only ever appears as a filled button or a critical-severity mark. The
 * fill is --signal-solid, not --signal: white on #ff6b4a is ~2.8:1 and fails AA,
 * while #d43f12 clears 4.6:1. Do not "brighten" it back.
 */

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-sm font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow,scale] duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:pointer-events-none disabled:opacity-55";

export const btnSize = {
  sm: "h-9 px-3.5 text-[0.8rem]",
  md: "h-11 px-5 text-[0.9rem]",
  lg: "h-[3.25rem] px-6 text-[0.95rem]",
} as const;

export const btn = `${base} ${btnSize.md}`;

/** The conversion action. Coral, so it never blends into a cobalt section. */
export const btnSignal = `${btn} btn-sheen bg-[var(--signal-solid)] text-white shadow-[0_1px_0_rgb(255_255_255/0.18)_inset] hover:bg-[color-mix(in_oklab,var(--signal-solid)_88%,black)]`;

/** Section-accent action. Cobalt on light tones, white on a cobalt block. */
export const btnPrimary = `${btn} btn-sheen bg-primary text-primary-foreground hover:bg-[color-mix(in_oklab,var(--section-accent)_88%,black)]`;

/** Hairline outline, tone-aware. */
export const btnSecondary = `${btn} border border-hairline bg-[color-mix(in_oklab,var(--section-fg)_4%,transparent)] text-foreground hover:border-[color-mix(in_oklab,var(--section-fg)_28%,transparent)] hover:bg-[color-mix(in_oklab,var(--section-fg)_8%,transparent)]`;

/** No chrome until hover. For tertiary links that still need a hit area. */
export const btnGhost = `${btn} text-foreground hover:bg-[color-mix(in_oklab,var(--section-fg)_7%,transparent)]`;

/** Inline text link with a trailing arrow that nudges on hover. */
export const textLink =
  "group inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-primary transition-colors hover:text-foreground [&>svg]:transition-transform [&>svg]:duration-300 hover:[&>svg]:translate-x-0.5";
