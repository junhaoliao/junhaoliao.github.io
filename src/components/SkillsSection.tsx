"use client";

import { cn } from "@/lib/utils";
import { HOME_CLASSES } from "@/lib/constants";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export default function SkillsSection() {
  const { t } = useTranslation();
  return (
    <section id="skills" className={cn(HOME_CLASSES.section, "bg-(--surface)")}>
      <div className={HOME_CLASSES.wrap}>
        <h2 className={cn(HOME_CLASSES.heading, "section-heading mb-[clamp(32px,5vh,68px)]")}>
          {t("skills.title")}
        </h2>
        <div className="grid gap-[clamp(28px,7vw,110px)] md:grid-cols-2 md:gap-x-6">
          <div className="relative h-[clamp(175px,48vw,290px)] overflow-hidden rounded-[18px] md:h-auto md:min-h-[300px]">
            <Image
              alt=""
              src="/images/display-board.webp"
              className="object-cover object-[center_52%]"
              fill
              sizes="(max-width: 767px) 92vw, 40vw"
            />
          </div>
          <div>
            {["cpp", "web", "rust"].map((key) => (
              <div
                className="skill-row border-b border-(--line) py-[clamp(14px,2vh,25px)] first:pt-0"
                key={key}
              >
                <h3 className="text-[clamp(24px,2.3vw,36px)] font-[560] tracking-[-.05em]">
                  {t(`skills.items.${key}.name`)}
                </h3>
                <p className="mt-[5px] leading-[1.55] text-(--subtle)">
                  {(t(`skills.items.${key}.tags`, { returnObjects: true }) as string[]).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="category-grid mt-[42px] grid grid-cols-4 gap-[25px] max-[851px]:grid-cols-2 max-md:gap-x-3.5 max-md:gap-y-6 max-[371px]:grid-cols-1">
          {["languages", "infrastructure", "hardware", "spoken"].map((key) => (
            <div key={key}>
              <h3 className="mb-3 text-xl/normal font-semibold tracking-[-.035em]">
                {t(`skills.categories.${key}.title`)}
              </h3>
              <ul>
                {(t(`skills.categories.${key}.items`, { returnObjects: true }) as string[]).map(
                  (item) => (
                    <li
                      key={item}
                      className="mt-[5px] leading-[1.55] text-(--subtle) max-md:text-[15px]"
                    >
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
