"use client";

import { useRef } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { gsap, useMotionGSAP } from "@/lib/gsap";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MapPin, Mail, MessageCircle, Linkedin, Github, type LucideIcon } from "lucide-react";

interface ContactItem {
  id: string;
  icon: LucideIcon;
  label: string;
  href?: string;
  extra?: React.ReactNode;
}

const contactLinkClass =
  "contact-item h-auto min-h-11 gap-3 px-0 py-[7px] text-sm font-medium whitespace-normal text-inherit has-data-[icon=inline-start]:pl-0 hover:bg-transparent hover:text-inherit hover:underline dark:hover:bg-transparent md:text-[15px]";

const ContactLink = ({ item }: { item: ContactItem }) => {
  if (item.extra) return item.extra;
  const Icon = item.icon;
  return (
    <a
      href={item.href}
      target={item.href?.startsWith("http") ? "_blank" : undefined}
      rel={item.href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className={cn(
        buttonVariants({ variant: "ghost" }),
        contactLinkClass,
        item.id === "email" &&
          "email-action mb-2 min-h-[50px] gap-2.5 rounded-full bg-(--accent-blue) px-5 py-3 text-[17px] md:text-[clamp(17px,1.6vw,22px)] leading-[1.25] font-semibold tracking-[-.035em] text-(--paper) has-data-[icon=inline-start]:pl-5 hover:bg-(--accent-blue) hover:text-(--paper) hover:no-underline hover:brightness-95 dark:hover:bg-(--accent-blue)",
      )}
    >
      <Icon data-icon="inline-start" />
      <span>{item.label}</span>
    </a>
  );
};

const ContactSection = () => {
  const { t } = useTranslation();
  const container = useRef<HTMLElement>(null);

  useMotionGSAP(() => {
    gsap.fromTo(
      ".contact-title, .contact-item",
      { y: 15 },
      {
        y: 0,
        immediateRender: false,
        stagger: 0.05,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      },
    );
  }, container);

  const items: ContactItem[] = [
    {
      id: "location",
      icon: MapPin,
      label: t("contact.location"),
      href: "https://www.google.ca/maps/place/75+Weldrick+Rd+E,+Richmond+Hill,+ON+L4C+0H9/@43.8634462,-79.4321154,17z/",
    },
    {
      id: "email",
      icon: Mail,
      label: t("contact.email"),
      href: "mailto:junhao@junhao.ca",
    },
    {
      id: "wechat",
      icon: MessageCircle,
      label: t("contact.wechat"),
      extra: (
        <HoverCard>
          <HoverCardTrigger
            delay={100}
            closeDelay={100}
            render={
              <a
                href="/images/wechat-qr.webp"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "ghost" }), contactLinkClass)}
                aria-label="WeChat QR code"
              />
            }
          >
            <MessageCircle data-icon="inline-start" />
            <span>{t("contact.wechat")}</span>
          </HoverCardTrigger>
          <HoverCardContent
            side="left"
            sideOffset={8}
            align="center"
            className="w-48 max-w-[calc(50vw-3rem)] p-2"
          >
            <Image
              src="/images/wechat-qr.webp"
              alt="WeChat QR code"
              width={176}
              height={176}
              className="rounded"
            />
          </HoverCardContent>
        </HoverCard>
      ),
    },
    {
      id: "linkedin",
      icon: Linkedin,
      label: t("contact.linkedin"),
      href: "https://www.linkedin.com/in/junhaoliao/",
    },
    {
      id: "github",
      icon: Github,
      label: t("contact.github"),
      href: "https://github.com/junhaoliao",
    },
  ];

  return (
    <section
      id="contact"
      ref={container}
      className="relative isolate grid min-h-[calc(100svh-4rem-2.75rem-1px)] grid-rows-[minmax(270px,1fr)_auto] overflow-clip bg-[#c2e3ff] text-(--ink) dark:bg-[#29475e]"
    >
      <picture className="contact-view relative block min-h-[36svh] min-w-0 overflow-hidden">
        <source media="(max-width: 767px)" srcSet="/images/contact-mobile.webp" />
        <Image
          src="/images/contact-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_71%] brightness-[1.06] contrast-[.98]"
        />
      </picture>
      <div className="relative z-1 mx-auto w-[min(1240px,88vw)] min-w-0 py-[clamp(24px,5.2vh,60px)] md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-6">
        <div>
          <ContactLink item={items[0]} />
          <h2 className="contact-title mt-2 text-[clamp(50px,6.6vw,96px)] leading-[.99] font-[550] tracking-[-.068em]">
            {t("contact.title")}
          </h2>
        </div>
        <div className="contact-actions mt-[22px] flex flex-col items-end md:mt-0 md:items-start">
          <ContactLink item={items[1]} />
          <ContactLink item={items[2]} />
          <div className="contact-socials flex flex-wrap gap-x-4 md:gap-x-[22px]">
            {items.slice(3).map((item) => (
              <ContactLink key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
