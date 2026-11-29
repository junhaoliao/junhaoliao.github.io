/** Shared constants used across multiple components. */

export const THEME_COLORS = { light: "#f9fafc", dark: "#050d17" } as const;

/** Logo image className presets for timeline items. */
export const LOGO_CLASSES = {
  FILL: "size-full object-cover rounded-full",
  CREST: "size-7 sm:size-9 object-contain",
  WIDE: "w-8 h-4 sm:w-9 sm:h-5 object-contain",
} as const;

export const HOME_CLASSES = {
  wrap: "mx-auto w-[calc(100%-40px)] md:w-[min(1280px,calc(100%-2*clamp(24px,6vw,100px)))]",
  section:
    "py-[clamp(74px,12vh,145px)] md:grid md:min-h-svh md:items-center md:py-[clamp(48px,7vh,84px)]",
  heading: "text-[clamp(44px,5.7vw,84px)] font-[550] leading-[1.04] tracking-[-.074em]",
  date: "font-mono text-[13px] leading-normal text-(--subtle)",
  action:
    "inline-flex min-h-[46px] items-center justify-center gap-[9px] text-[15px] font-[550] [&_svg]:size-[17px] [&_svg]:shrink-0",
} as const;
