"use client";

import { cn } from "@/lib/utils";
import { HOME_CLASSES } from "@/lib/constants";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { CardTitle } from "@/components/ui/card";
import { formatBlogDate } from "@/lib/dates";
import { INTERNAL_TO_URL } from "@/lib/locales";
import type { PostMeta } from "@/lib/blog";

export default function BlogSection({ posts }: { posts: PostMeta[] }) {
  const { t, i18n } = useTranslation();
  const locale = INTERNAL_TO_URL[i18n.language] ?? "en";
  return (
    <section className={HOME_CLASSES.section} id="blog">
      <div
        className={cn(HOME_CLASSES.wrap, "grid gap-[clamp(28px,7vw,110px)] md:grid-cols-2 md:gap-x-6")}
      >
        <div className="md:pr-6">
          <h2 className={cn(HOME_CLASSES.heading, "section-heading mb-3.5")}>{t("blog.title")}</h2>
          <p className="leading-normal text-(--subtle)">{t("blog.subtitle")}</p>
          <Link href={`/${locale}/blog/`} className={cn(HOME_CLASSES.action, "mt-[15px] underline")}>
            {t("blog.all_posts")} <ArrowRight />
          </Link>
        </div>
        {posts.length ? (
          <ol>
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  className="blog-card group grid grid-cols-[1fr_auto] gap-x-5 gap-y-[7px] border-t border-(--line) py-5"
                  href={`/${INTERNAL_TO_URL[post.locale] ?? locale}/blog/${post.slug}/`}
                >
                  <time className={cn(HOME_CLASSES.date, "col-span-full")} dateTime={post.date}>
                    {formatBlogDate(post.date, i18n.language)}
                  </time>
                  <CardTitle className="text-[clamp(20px,2vw,29px)] leading-[1.2] font-[540] tracking-[-.045em] group-hover:underline">
                    {post.title}
                  </CardTitle>
                  <ArrowRight className="size-[21px] motion-safe:transition-transform motion-safe:group-hover:translate-x-[3px]" />
                  <p className="col-span-full leading-normal text-(--subtle)">{post.description}</p>
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <p className="leading-normal text-(--subtle)">{t("blog.no_posts")}</p>
        )}
      </div>
    </section>
  );
}
