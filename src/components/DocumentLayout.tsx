import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { ThemeProvider } from "next-themes";
import "@/app/globals.css";
import { THEME_COLORS } from "@/lib/constants";
import ThemeColor from "@/components/ThemeColor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Junhao Liao - Junhao's Personal Website",
  description: "Junhao Liao — Senior Engineering Manager at YScope. Based in Toronto, Canada.",
  // metadataBase is required for resolving relative OG image URLs
  // Using a relative URL works at deploy time; this avoids hardcoding a domain.
  metadataBase: new URL("https://junhao.ca"),
  openGraph: {
    type: "website",
    title: "Junhao Liao - Junhao's Personal Website",
    description: "Junhao Liao — Senior Engineering Manager at YScope. Based in Toronto, Canada.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Junhao Liao",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Junhao Liao - Junhao's Personal Website",
    description: "Junhao Liao — Senior Engineering Manager at YScope. Based in Toronto, Canada.",
    images: ["/og-image.jpg"],
  },
};

// Initial colors match the CSS background tokens; ThemeColor follows manual choices after hydration.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLORS.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLORS.dark },
  ],
};

const DocumentLayout = ({
  children,
  locale,
}: Readonly<{
  children: React.ReactNode;
  locale: string;
}>) => {
  return (
    <html lang={locale} suppressHydrationWarning className={inter.variable} data-scroll-behavior="smooth">
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-2LPTE0G465"
          strategy="lazyOnload"
        />
        <Script id="gtag-init" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-2LPTE0G465');`}
        </Script>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ThemeColor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
};

export default DocumentLayout;
