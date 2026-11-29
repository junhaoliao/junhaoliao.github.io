"use client";

import { cn } from "@/lib/utils";
import { HOME_CLASSES } from "@/lib/constants";
import { useRef } from "react";
import Image from "next/image";
import { Trans, useTranslation } from "react-i18next";
import { ArrowDownRight, MapPin } from "lucide-react";
import { gsap, useMotionGSAP } from "@/lib/gsap";

const chapters = [
  { id: "yscope_mgr", name: "YScope" },
  { id: "uber", name: "Uber", year: "2024" },
  { id: "qualcomm_ft", name: "Qualcomm", year: "2022" },
];

export default function HeroSection() {
  const { t } = useTranslation();
  const hero = useRef<HTMLElement>(null);

  useMotionGSAP(() => {
    gsap.from(".hero-content > *, .hero-portrait", {
      y: 18,
      duration: 0.8,
      stagger: 0.055,
      ease: "power3.out",
      clearProps: "transform",
    });
    gsap.from(".chapter-track", {
      scaleX: 0,
      duration: 1,
      ease: "power2.inOut",
      transformOrigin: "left",
      clearProps: "transform",
    });
  }, hero);

  return (
    <section ref={hero} id="hero" className="hero launch-hero" data-enter="">
      <div
        className={cn(
          HOME_CLASSES.wrap,
          "grid min-h-svh grid-rows-[1fr_auto] gap-7 pt-[94px] pb-[30px] max-[371px]:pt-20 md:gap-[clamp(26px,6vh,72px)] md:pt-[max(96px,13svh)] md:pb-[clamp(28px,6vh,64px)]",
        )}
      >
        <div className="grid content-center items-center gap-[18px] md:grid-cols-[minmax(0,1fr)_minmax(180px,300px)] md:gap-[clamp(32px,7vw,120px)]">
          <div className="hero-content">
            <p
              className={cn(
                HOME_CLASSES.date,
                "flex items-center gap-[7px] max-md:text-xs",
              )}
            >
              <MapPin aria-hidden="true" className="size-[1em] shrink-0" />
              {t("hero.location")}
            </p>
            <h1 className="mt-3 mb-2.5 text-[clamp(56px,13vw,90px)] font-[570] leading-[.99] tracking-[-.08em] md:mt-[22px] md:mb-[18px] md:text-[clamp(68px,8.5vw,132px)]">
              {t("hero.name")}
            </h1>
            <p className="text-[clamp(20px,5.2vw,27px)] tracking-[-.045em] text-(--accent-blue) md:text-[clamp(21px,2.1vw,32px)]">
              {t("hero.role")}
            </p>
            <p className="mt-3.5 max-w-[43ch] text-[clamp(16px,1.37vw,21px)] leading-[1.48] text-(--subtle)">
              <Trans
                i18nKey="hero.tagline"
                components={{
                  project: <a href="#ictrl" className="text-(--accent-blue) underline" />,
                }}
              />
            </p>
            <div className="mt-[19px] flex flex-wrap items-center gap-[18px] md:mt-[29px] md:gap-6">
              <a
                className={cn(
                  HOME_CLASSES.action,
                  "rounded-full bg-(--ink) px-[19px] py-[9px] text-(--paper) hover:bg-(--accent-blue) motion-safe:transition motion-safe:hover:-translate-y-0.5",
                )}
                href="#contact"
              >
                {t("hero.cta")} <ArrowDownRight />
              </a>
            </div>
          </div>
          <Image
            className="hero-portrait row-start-1 block h-auto w-[clamp(86px,min(26vw,15svh),140px)] rounded-[17px] md:row-auto md:w-full md:rounded-3xl"
            src="/images/portrait.webp"
            width={300}
            height={300}
            priority
            alt={t("hero.name")}
          />
        </div>
        <ul className="career-chapters relative grid grid-cols-3" aria-label={t("nav.experience")}>
          {chapters.map((chapter, index) => (
            <li key={chapter.id} className="group">
              {index === 0 && <span className="chapter-track" aria-hidden="true" />}
              <a
                href={`#milestone-${chapter.id}`}
                className="relative flex flex-col gap-1.5 pt-5 pb-0.5 before:absolute before:-top-[3px] before:left-0 before:size-[7px] before:rounded-full before:bg-(--subtle) group-first:before:bg-(--accent-blue)"
              >
                <span className={cn(HOME_CLASSES.date, "max-md:text-xs")}>
                  {chapter.year ?? t("hero.current")}
                </span>
                <span className="flex items-center gap-[3px] text-[clamp(17px,4.4vw,23px)] font-medium tracking-[-.045em] group-hover:text-(--accent-blue) md:gap-2.5 md:text-[clamp(19px,2vw,30px)]">
                  {chapter.name}{" "}
                  <ArrowDownRight
                    aria-hidden="true"
                    className="size-[17px] shrink-0 text-(--accent-blue) motion-safe:transition-transform motion-safe:group-hover:translate-0.5 max-md:w-3.5"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
