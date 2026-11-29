import { getAllPosts } from "@/lib/blog";
import { buildLanguageAlternates, URL_TO_INTERNAL, type UrlLocale } from "@/lib/locales";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import I18nProvider from "@/components/I18nProvider";
import { getDictionary } from "@/i18n/dictionaries";
import "./launch.css";
import type { Metadata } from "next";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  return {
    title: "Junhao Liao - Junhao's Personal Website",
    description:
      "Junhao Liao \u2014 Senior Engineering Manager at YScope. Based in Toronto, Canada.",
    other: { "page-type": "service", "site-kind": "other" },
    alternates: {
      canonical: `/${locale}/`,
      languages: buildLanguageAlternates(),
    },
  };
};

const LocaleHome = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  const posts = getAllPosts(URL_TO_INTERNAL[locale as UrlLocale]).slice(0, 5);

  return (
    <I18nProvider
      key={locale}
      language={URL_TO_INTERNAL[locale as UrlLocale]}
      dictionary={getDictionary(locale as UrlLocale)}
    >
      <Navbar />
      <div className="launch relative bg-(--paper) text-(--ink)">
        <main className="wrap-break-word underline-offset-4" id="main-content" tabIndex={-1}>
          <HeroSection />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <BlogSection posts={posts} />
          <ContactSection />
        </main>
        <Footer className="relative z-1 bg-[#c2e3ff] text-(--ink) dark:bg-[#29475e] [&_[data-slot=separator]]:bg-current [&_[data-slot=separator]]:opacity-20 [&>div:last-child]:py-3.5 [&_p]:text-xs [&_p]:text-inherit" />
      </div>
    </I18nProvider>
  );
};

export default LocaleHome;
