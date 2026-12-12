import type { CSSProperties } from "react";
import { site } from "@/lib/content";
import { displayWeight } from "@/lib/fonts.generated";

const RADII = { none: "0px", sm: "4px", md: "10px", lg: "20px" } as const;

/** CSS custom properties for <html>, all derived from site.json brand settings. */
export function themeStyle(): CSSProperties {
  const c = site.brand.colors;
  return {
    "--c-primary": c.primary,
    "--c-on-primary": c.primaryForeground,
    "--c-accent": c.accent,
    "--c-bg": c.background,
    "--c-fg": c.foreground,
    "--c-surface": c.surface,
    "--c-muted": c.muted,
    "--c-line": c.border,
    "--font-display-family": "var(--font-display-src)",
    "--font-body-family": "var(--font-body-src)",
    "--display-weight": String(displayWeight),
    "--r": RADII[site.brand.radius],
  } as CSSProperties;
}
