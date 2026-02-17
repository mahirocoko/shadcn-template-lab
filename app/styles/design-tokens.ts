/**
 * Design Tokens - TypeScript Access
 * ==================================
 *
 * Provides typed access to CSS design tokens for use in JavaScript/TypeScript.
 * These values mirror the CSS variables defined in globals.css.
 *
 * USAGE:
 *   import { colors, radius, typography } from '@/styles/design-tokens';
 *
 *   // Using CSS variables (recommended for theme support)
 *   const bgColor = colors.background; // "var(--background)"
 *
 *   // Using static values (when CSS vars not available)
 *   const baseRadius = radius.base; // 10
 */

// CSS variable references (use these for theme-aware values)
export const cssVars = {
  background: "var(--background)",
  foreground: "var(--foreground)",
  card: "var(--card)",
  cardForeground: "var(--card-foreground)",
  popover: "var(--popover)",
  popoverForeground: "var(--popover-foreground)",
  primary: "var(--primary)",
  primaryForeground: "var(--primary-foreground)",
  secondary: "var(--secondary)",
  secondaryForeground: "var(--secondary-foreground)",
  muted: "var(--muted)",
  mutedForeground: "var(--muted-foreground)",
  accent: "var(--accent)",
  accentForeground: "var(--accent-foreground)",
  destructive: "var(--destructive)",
  border: "var(--border)",
  input: "var(--input)",
  ring: "var(--ring)",
  chart1: "var(--chart-1)",
  chart2: "var(--chart-2)",
  chart3: "var(--chart-3)",
  chart4: "var(--chart-4)",
  chart5: "var(--chart-5)",
  sidebar: "var(--sidebar)",
  sidebarForeground: "var(--sidebar-foreground)",
  sidebarPrimary: "var(--sidebar-primary)",
  sidebarPrimaryForeground: "var(--sidebar-primary-foreground)",
  sidebarAccent: "var(--sidebar-accent)",
  sidebarAccentForeground: "var(--sidebar-accent-foreground)",
  sidebarBorder: "var(--sidebar-border)",
  sidebarRing: "var(--sidebar-ring)",
  radius: "var(--radius)",
  radiusSm: "var(--radius-sm)",
  radiusMd: "var(--radius-md)",
  radiusLg: "var(--radius-lg)",
  radiusXl: "var(--radius-xl)",
  radius2xl: "var(--radius-2xl)",
  radius3xl: "var(--radius-3xl)",
  radius4xl: "var(--radius-4xl)",
} as const;

// Color namespace for semantic access
export const colors = {
  // Surface colors
  background: cssVars.background,
  foreground: cssVars.foreground,
  card: cssVars.card,
  cardForeground: cssVars.cardForeground,
  popover: cssVars.popover,
  popoverForeground: cssVars.popoverForeground,

  // Interactive colors
  primary: cssVars.primary,
  primaryForeground: cssVars.primaryForeground,
  secondary: cssVars.secondary,
  secondaryForeground: cssVars.secondaryForeground,
  muted: cssVars.muted,
  mutedForeground: cssVars.mutedForeground,
  accent: cssVars.accent,
  accentForeground: cssVars.accentForeground,
  destructive: cssVars.destructive,

  // Border & focus
  border: cssVars.border,
  input: cssVars.input,
  ring: cssVars.ring,

  // Chart colors
  chart: {
    1: cssVars.chart1,
    2: cssVars.chart2,
    3: cssVars.chart3,
    4: cssVars.chart4,
    5: cssVars.chart5,
  },

  // Sidebar
  sidebar: cssVars.sidebar,
  sidebarForeground: cssVars.sidebarForeground,
  sidebarPrimary: cssVars.sidebarPrimary,
  sidebarPrimaryForeground: cssVars.sidebarPrimaryForeground,
  sidebarAccent: cssVars.sidebarAccent,
  sidebarAccentForeground: cssVars.sidebarAccentForeground,
  sidebarBorder: cssVars.sidebarBorder,
  sidebarRing: cssVars.sidebarRing,
} as const;

// Radius values (in pixels for JS calculations)
export const radius = {
  base: 10,
  sm: 6,
  md: 8,
  lg: 10,
  xl: 14,
  "2xl": 18,
  "3xl": 22,
  "4xl": 26,
} as const;

// Tailwind class mappings for common patterns
export const twClasses = {
  // Backgrounds
  bgBackground: "bg-background",
  bgCard: "bg-card",
  bgPopover: "bg-popover",
  bgPrimary: "bg-primary",
  bgSecondary: "bg-secondary",
  bgMuted: "bg-muted",
  bgAccent: "bg-accent",
  bgDestructive: "bg-destructive",

  // Text
  textForeground: "text-foreground",
  textCardForeground: "text-card-foreground",
  textPopoverForeground: "text-popover-foreground",
  textPrimaryForeground: "text-primary-foreground",
  textSecondaryForeground: "text-secondary-foreground",
  textMutedForeground: "text-muted-foreground",
  textAccentForeground: "text-accent-foreground",

  // Borders
  borderBorder: "border-border",
  borderInput: "border-input",
  borderRing: "border-ring",

  // Focus ring
  ringRing: "ring-ring",

  // Rounded
  roundedSm: "rounded-sm",
  roundedMd: "rounded-md",
  roundedLg: "rounded-lg",
  roundedXl: "rounded-xl",
  rounded2xl: "rounded-2xl",
  rounded3xl: "rounded-3xl",
  rounded4xl: "rounded-4xl",
} as const;

// Type exports for consumers
export type ColorToken = keyof typeof colors;
export type RadiusToken = keyof typeof radius;
export type TwClass = keyof typeof twClasses;
