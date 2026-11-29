"use client";

import { THEME_COLORS } from "@/lib/constants";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Keep browser chrome in sync with the applied CSS theme, including saved choices. */
const ThemeColor = () => {
  const pathname = usePathname();

  useEffect(() => {
    const syncColor = () => {
      const background = document.documentElement.classList.contains("dark") ? THEME_COLORS.dark : THEME_COLORS.light;
      document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
        meta.content = background;
      });
    };
    // next-themes applies its class in an effect, after child effects may have run.
    const observer = new MutationObserver(syncColor);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    // Next.js can replace the theme-color tags after the route effect has run.
    observer.observe(document.head, { childList: true });
    syncColor();
    return () => observer.disconnect();
  }, [pathname]);

  return null;
};

export default ThemeColor;
