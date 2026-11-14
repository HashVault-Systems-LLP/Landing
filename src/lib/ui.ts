// Shared button classes. Primary is the lavender brand action; secondary is a hairline outline.
export const btn =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-[background-color,border-color,color,scale] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
export const btnPrimary = `${btn} bg-primary text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_10px_30px_-10px_color-mix(in_oklch,var(--primary)_70%,transparent)] hover:bg-primary/90`;
export const btnSecondary = `${btn} border border-hairline bg-foreground/[0.03] text-foreground hover:border-foreground/20 hover:bg-foreground/[0.06]`;
