"use client";

import { cn } from "@/lib/utils";
import { HOME_CLASSES } from "@/lib/constants";
import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Trans, useTranslation } from "react-i18next";
import { CardTitle } from "@/components/ui/card";
import { gsap, useMotionGSAP } from "@/lib/gsap";

const otherProjects = [
  { key: "github", image: "/images/github-mark.svg", url: "https://github.com/junhaoliao" },
  { key: "ict", image: "/images/ict-robotics.webp", url: "https://ictziv.weebly.com/" },
];

export default function ProjectsSection() {
  const { t } = useTranslation();
  const section = useRef<HTMLElement>(null);
  useMotionGSAP(() => {
    gsap.fromTo(
      ".ictrl-display",
      { scale: 0.92, rotateX: 7 },
      {
        scale: 1,
        rotateX: 0,
        ease: "none",
        scrollTrigger: { trigger: ".ictrl-display", start: "top 92%", end: "center 62%", scrub: true },
      },
    );
  }, section);

  return (
    <section id="projects" className={cn(HOME_CLASSES.section, "bg-(--surface)")} ref={section}>
      <div className={HOME_CLASSES.wrap}>
        <h2 className={cn(HOME_CLASSES.heading, "section-heading mb-[clamp(32px,5vh,68px)]")}>
          {t("projects.title")}
        </h2>
        <article
          id="ictrl"
          className="featured-card grid scroll-mt-20 items-center gap-[clamp(26px,4vw,68px)] rounded-[18px] bg-(--paper) p-[clamp(25px,4.2vw,68px)] perspective-[1400px] md:grid-cols-[.72fr_1.28fr] md:rounded-[28px]"
        >
          <div>
            <CardTitle className="flex items-center gap-3.5 text-[clamp(38px,4vw,62px)] leading-none font-[550] tracking-[-.065em]">
              <Image src="/images/ictrl-logo.svg" width={46} height={46} alt="" />
              iCtrl
            </CardTitle>
            <p className="mt-5 text-[clamp(17px,1.55vw,23px)] leading-[1.45] text-(--subtle)">
              {t("projects.items.ictrl.description")}
            </p>
            <a
              className="mt-3.5 inline-block leading-normal text-(--accent-blue) underline [&_svg]:inline [&_svg]:size-[1em] [&_svg]:align-middle"
              href="https://www.ece.utoronto.ca/simplifying-lab-access-for-students-at-the-university-of-toronto/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Simplifying Lab Access for Students at the University of Toronto - ece.utoronto.ca{" "}
              <ArrowUpRight />
            </a>
            <div className="mt-[29px] flex flex-wrap items-center gap-6">
              <a
                className={cn(HOME_CLASSES.action, "underline")}
                href="https://ictrl.ca/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("projects.view_link")} iCtrl <ArrowUpRight />
              </a>
              <a
                className={cn(HOME_CLASSES.action, "underline")}
                href="https://github.com/junhaoliao/iCtrl"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ArrowUpRight />
              </a>
            </div>
          </div>
          <picture className="ictrl-display block rounded-lg border border-[#687482] bg-[#171819] p-1 shadow-[0_14px_25px_#0005] md:rounded-[13px] md:p-2">
            <source
              srcSet="/images/ictrl-screenshot-320.webp 320w,
                      /images/ictrl-screenshot-576.webp 576w,
                      /images/ictrl-screenshot-768.webp 768w,
                      /images/ictrl-screenshot-1440.webp 1440w,
                      /images/ictrl-screenshot.webp 1920w"
              sizes="auto, (max-width: 767px) calc(100vw - 100px), min(48vw, 690px)"
            />
            <Image
              src="/images/ictrl-screenshot-576.webp"
              className="w-full rounded-md"
              width={576}
              height={308}
              alt="iCtrl"
            />
          </picture>
        </article>
        <div className="mt-[42px] grid gap-[clamp(32px,7vw,110px)] md:grid-cols-2 md:gap-x-6">
          <div>
            <h3 className="mb-3 text-xl/normal font-semibold tracking-[-.035em]">
              {t("hero.publications_label")}
            </h3>
            <p className="mb-3 leading-[1.6] text-(--subtle)">
              <Trans
                i18nKey="hero.publications.asee"
                components={{
                  paper: (
                    <a
                      className="underline"
                      href="https://peer.asee.org/wip-ictrl-a-remote-login-software-application"
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  ),
                }}
              />
            </p>
          </div>
          <div>
            {otherProjects.map((project) => (
              <a
                key={project.key}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card group flex min-h-[68px] items-center gap-3 border-b border-(--line)"
              >
                <Image
                  src={project.image}
                  width={39}
                  height={39}
                  className="rounded-lg bg-white object-contain p-1"
                  alt=""
                />
                <CardTitle className="flex-1 text-xl/normal font-semibold tracking-[-.035em] group-hover:underline">
                  {t(`projects.items.${project.key}.name`)}
                </CardTitle>
                <ArrowUpRight aria-hidden="true" className="size-[17px] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
