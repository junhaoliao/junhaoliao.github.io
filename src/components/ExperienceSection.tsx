"use client";

import { cn } from "@/lib/utils";
import { useTranslation, Trans } from "react-i18next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "@/lib/gsap";
import { HOME_CLASSES, LOGO_CLASSES } from "@/lib/constants";

type TimelineItem =
  | (({ company: string } | { educationKey: string }) & {
      type: "experience";
      i18nKey: string;
      dates: string;
      logo: string;
      logoClassName?: string;
      highlightKey?: string;
      articles?: { title: string; url: string }[];
      url: string;
    })
  | {
      type: "education";
      educationKey: string;
      logo: string;
      logoClassName?: string;
      url: string;
    };

const { FILL: LOGO_FILL, CREST: LOGO_CREST, WIDE: LOGO_WIDE } = LOGO_CLASSES;

const roleClass = "text-[clamp(21px,2.1vw,31px)] leading-[1.22] font-[510] tracking-[-.045em]";
const locationClass = "mt-1 block text-sm/normal font-normal tracking-normal text-(--subtle)";

const TIMELINE_ITEMS: TimelineItem[] = [
  {
    type: "experience",
    i18nKey: "hero.roles.yscope_mgr",
    dates: "Jan 2026 – Present",
    logo: "/images/yscope-logo.webp",
    company: "YScope",
    url: "https://yscope.com/",
    articles: [
      {
        title: "One Lakehouse, Many File Formats: Plugging CLP into Presto",
        url: "https://prestodb.io/blog/2026/11/11/one-lakehouse-many-file-formats-plugging-clp-into-presto/",
      },
    ],
  },
  {
    type: "experience",
    i18nKey: "hero.previous_roles.uber",
    dates: "May 2024 – Jun 2025",
    logo: "/images/uber-logo.webp",
    company: "Uber",
    highlightKey: "uber",
    url: "https://www.uber.com/",
    articles: [
      {
        title: "Modernizing Logging at Uber with CLP (Part II)",
        url: "https://www.uber.com/en-CA/blog/modernizing-logging-with-clp-ii/",
      },
      {
        title: "Reducing Logging Cost by Two Orders of Magnitude using CLP",
        url: "https://www.uber.com/en-CA/blog/reducing-logging-cost-by-two-orders-of-magnitude-using-clp/",
      },
    ],
  },
  {
    type: "experience",
    i18nKey: "hero.roles.yscope_dev",
    dates: "Jan 2024 – Present",
    logo: "/images/yscope-logo.webp",
    company: "YScope",
    highlightKey: "yscope_dev",
    url: "https://yscope.com/",
  },
  {
    type: "experience",
    i18nKey: "hero.previous_roles.qualcomm_ft",
    dates: "Sep 2022 – Dec 2023",
    logo: "/images/qualcomm-logo.svg",
    company: "Qualcomm",
    logoClassName: LOGO_WIDE,
    highlightKey: "qualcomm_ft",
    url: "https://www.qualcomm.com/",
  },
  {
    type: "education",
    educationKey: "uoft",
    logo: "/images/uoft-crest.svg",
    url: "https://www.utoronto.ca/",
  },
  {
    type: "experience",
    i18nKey: "hero.previous_roles.ta_2022",
    dates: "Jan 2022 – May 2022",
    logo: "/images/uoft-crest.svg",
    educationKey: "uoft",
    logoClassName: LOGO_CREST,
    highlightKey: "ta_2022",
    url: "https://www.utoronto.ca/",
  },
  {
    type: "experience",
    i18nKey: "hero.previous_roles.ta_2021",
    dates: "Jan 2021 – May 2021",
    logo: "/images/uoft-crest.svg",
    educationKey: "uoft",
    logoClassName: LOGO_CREST,
    highlightKey: "ta_2021",
    url: "https://www.utoronto.ca/",
  },
  {
    type: "experience",
    i18nKey: "hero.previous_roles.qualcomm_intern",
    dates: "May 2020 – May 2021",
    logo: "/images/qualcomm-logo.svg",
    company: "Qualcomm",
    logoClassName: LOGO_WIDE,
    highlightKey: "qualcomm_intern",
    url: "https://www.qualcomm.com/",
  },
  {
    type: "education",
    educationKey: "bodwell",
    logo: "/images/bodwell-crest.webp",
    url: "https://bodwell.edu/",
  },
  {
    type: "education",
    educationKey: "gdsyzx",
    logo: "/images/gdsyzx-logo.webp",
    url: "http://www.gdsyzx.edu.cn/",
  },
];

export default function ExperienceSection() {
  const { t } = useTranslation();
  const section = useRef<HTMLElement>(null);
  const rail = useRef<HTMLOListElement>(null);
  const railFill = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const current = TIMELINE_ITEMS[active];
  const activeYear =
    current.type === "experience"
      ? current.dates.match(/\d{4}/)?.[0]
      : t(`education.items.${current.educationKey}.years`).match(/\d{4}/g)?.at(-1);

  useGSAP(() => {
    const element = section.current;
    const list = rail.current;
    const fill = railFill.current;
    if (!element || !list || !fill) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const rows = Array.from(list.children);
    const dots = rows.map((row) => row.querySelector<HTMLElement>(".milestone-dot")!);
    let stops: number[] = [];
    let length = 0;
    const measure = () => {
      const railTop = list.getBoundingClientRect().top;
      stops = dots.map((dot) => dot.getBoundingClientRect().top + dot.offsetHeight / 2 - railTop);
      length = stops.at(-1)! - stops[0];

      // Chapter links align each role where the first role sits on entering the section.
      const sectionInset = parseFloat(getComputedStyle(element).scrollMarginTop);
      const milestoneInset = sectionInset + railTop - element.getBoundingClientRect().top;

      fill.style.top = `${stops[0]}px`;
      fill.style.height = `${length}px`;
      element.style.setProperty("--milestone-inset", `${milestoneInset}px`);
    };
    const updateFill = ({ progress }: ScrollTrigger) => {
      if (motion.matches) fill.style.transform = `scaleY(${progress})`;
    };
    const update = (trigger: ScrollTrigger) => {
      const cursor = stops[0] + trigger.progress * length;
      // Fragment navigation rounds the scroll destination to a whole pixel.
      setActive(stops.findLastIndex((stop) => stop <= cursor + 1));
      updateFill(trigger);
    };
    measure();
    const trigger = ScrollTrigger.create({
      trigger: element,
      start: () => `top ${getComputedStyle(element).scrollMarginTop}`,
      end: () => `+=${length}`,
      onRefreshInit: measure,
      onRefresh: update,
      onUpdate: update,
    });
    const syncMotion = () => updateFill(trigger);
    motion.addEventListener("change", syncMotion);
    return () => {
      motion.removeEventListener("change", syncMotion);
      element.style.removeProperty("--milestone-inset");
      fill.removeAttribute("style");
    };
  }, { scope: section });

  return (
    <section
      id="experience"
      ref={section}
      className="career-section bg-(--paper) text-(--ink)"
    >
      <div
        className={cn(
          HOME_CLASSES.wrap,
          "py-16 md:grid md:grid-cols-2 md:items-start md:gap-x-6 md:py-[clamp(84px,13vh,155px)]",
        )}
      >
        <div className="career-caption mb-6 md:sticky md:top-[clamp(90px,23vh,240px)] md:mb-0 md:pr-6">
          <h2 className={cn(HOME_CLASSES.heading, "timeline-heading max-w-[16ch] md:max-w-[11ch]")}>
            {t("timeline.title")}
          </h2>
          <div
            className="career-year mt-[clamp(22px,6vh,70px)] overflow-hidden text-[clamp(76px,9vw,154px)] leading-none tracking-[-.09em] text-(--accent-blue) tabular-nums max-md:mt-0 max-md:shrink-0 max-md:text-[38px]"
            aria-hidden="true"
          >
            <span key={activeYear} className="inline-block motion-safe:animate-[year-arrives_300ms_ease-out]">
              {activeYear}
            </span>
          </div>
        </div>
        <div className="relative">
          <span
            ref={railFill}
            className="rail-fill absolute left-(--rail-line-left) z-1 hidden h-0 w-(--rail-line-width) origin-top bg-(--accent-blue) [transform:scaleY(0)] motion-safe:block"
            aria-hidden="true"
          />
          <ol ref={rail} className="career-rail">
            {TIMELINE_ITEMS.map((item, index) => {
              const education = item.type === "education" ? `education.items.${item.educationKey}` : "";
              const name = "company" in item ? item.company : t(`education.items.${item.educationKey}.name`);
              const details =
                item.type === "education"
                  ? t(`${education}.details`)
                  : item.highlightKey && t(`hero.highlights.${item.highlightKey}`);
              return (
                <li
                  className="milestone tl-item relative scroll-mt-[var(--milestone-inset,5rem)] pb-[55px] last:pb-0 md:pb-[clamp(50px,9vh,92px)]"
                  id={`milestone-${item.type === "experience" ? item.i18nKey.split(".").at(-1) : item.educationKey}`}
                  key={item.type === "experience" ? item.i18nKey : item.educationKey}
                  data-current={active === index}
                >
                  <span className="milestone-dot" aria-hidden="true" />
                  <p className={HOME_CLASSES.date}>
                    {item.type === "experience" ? item.dates : t(`${education}.years`)}
                  </p>
                  <a
                    className="my-3 inline-flex min-h-11 items-center gap-2.5 text-[19px] font-[550] hover:text-(--accent-blue)"
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="grid size-[38px] shrink-0 place-items-center overflow-hidden rounded-[10px] bg-white">
                      <Image
                        src={item.logo}
                        alt=""
                        width={36}
                        height={36}
                        className={
                          item.logoClassName ?? (item.type === "experience" ? LOGO_FILL : LOGO_CREST)
                        }
                      />
                    </span>
                    {name}
                    <ArrowUpRight aria-hidden="true" className="size-[15px] text-(--subtle)" />
                  </a>
                  {item.type === "experience" ? (
                    <p className={roleClass}>
                      <Trans
                        i18nKey={item.i18nKey}
                        components={{ loc: <small className={locationClass} /> }}
                      />
                    </p>
                  ) : (
                    <p className={roleClass}>
                      {t(`${education}.degree`)}
                      <small className={locationClass}>{t(`${education}.location`)}</small>
                    </p>
                  )}
                  {details && (
                    <p className="mt-2.5 max-w-[62ch] leading-[1.55] whitespace-pre-line text-(--subtle)">
                      {details}
                    </p>
                  )}
                  {item.type === "experience" && item.articles && (
                    <ul className="mt-2.5">
                      {item.articles.map((article) => (
                        <li key={article.url}>
                          <a
                            className="inline-block py-2 text-[15px] text-(--accent-blue) underline [&_svg]:inline-block [&_svg]:size-[17px] [&_svg]:align-middle"
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {article.title} - {new URL(article.url).hostname.replace(/^www\./, "")}{" "}
                            <ArrowUpRight aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
