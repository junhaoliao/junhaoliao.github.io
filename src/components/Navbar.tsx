"use client";

import { HOME_CLASSES } from "@/lib/constants";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { parseLocalePath, NAV_SECTIONS } from "@/lib/locales";
import { Menu, ExternalLink } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const Navbar = () => {
  const { t } = useTranslation();
  const pathname = usePathname();
  const { urlLocale, isHome } = parseLocalePath(pathname);

  const [mobileOpen, setMobileOpen] = useState(false);
  const sectionHref = (section: (typeof NAV_SECTIONS)[number]) =>
    section === "blog" && !isHome ? `/${urlLocale}/blog/` : `/${urlLocale}/#${section}`;

  return (
    <header
      data-launch-nav
      className="nav fixed inset-x-0 top-0 z-50 border-b border-(--line) bg-(--paper) text-(--ink) [&_a]:min-h-11 [&_button]:min-h-11"
    >
      <a href="#main-content" className="skip-link">
        {t("nav.skip_to_content")}
      </a>
      <nav className={cn("flex h-16 items-center justify-between", HOME_CLASSES.wrap)}>
        <Link
          href={`/${urlLocale}/#hero`}
          className="inline-flex items-center text-lg font-bold tracking-[-.06em] transition-colors"
        >
          {t("hero.name")}
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 text-muted-foreground lg:flex">
          {NAV_SECTIONS.map((section) => (
            <a
              key={section}
              href={sectionHref(section)}
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              {t(`nav.${section}`)}
            </a>
          ))}

          <a
            href="https://ictrl.ca/"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            {t("nav.ictrl")}
            <ExternalLink data-icon="inline-end" />
          </a>

          <Separator orientation="vertical" className="h-5 mx-1 data-vertical:self-center" />

          <div className="flex items-center gap-1 text-foreground">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile nav */}
        <div className="flex items-center gap-1 lg:hidden">
          <LanguageSwitcher />
          <ThemeToggle />
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Open menu" />}>
              <Menu data-icon="inline-start" />
            </SheetTrigger>
            <SheetContent side="right" className="w-64 pt-12">
              <SheetTitle className="sr-only">{t("nav.menu")}</SheetTitle>
              <nav className="flex flex-col gap-1 text-muted-foreground" aria-label={t("nav.menu")}>
                {NAV_SECTIONS.map((section) => (
                  <a
                    key={section}
                    href={sectionHref(section)}
                    onClick={() => setMobileOpen(false)}
                    className={cn(buttonVariants({ variant: "ghost" }), "justify-start px-4")}
                  >
                    {t(`nav.${section}`)}
                  </a>
                ))}
                <a
                  href="https://ictrl.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className={cn(buttonVariants({ variant: "ghost" }), "justify-start px-4")}
                >
                  {t("nav.ictrl")}
                  <ExternalLink data-icon="inline-end" />
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
