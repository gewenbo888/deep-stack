import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

const TITLE_EN = "DEEP · The Seven Layers of Human Capability Evolution";
const TITLE_ZH = "DEEP · 人类能力演化的七重深度";
const DESC =
  "A bilingual cinematic atlas of the seven recursive layers of human capability — Learning, Computation, Thinking, Exploration, Action, Creation, Leadership — the operating system of civilization.";

export const metadata: Metadata = {
  metadataBase: new URL("https://deep-stack.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "DEEP",
    "deep learning",
    "deep computation",
    "deep mind",
    "deep seek",
    "deep do",
    "deep make",
    "deep lead",
    "human capability",
    "civilization stack",
    "intelligence stack",
    "操作系统",
    "认知演化",
    "智能进化",
    "文明操作系统",
    "深度学习",
    "深度计算",
    "深度思维",
    "深度求索",
    "深度行动",
    "深度创世",
    "深度主宰",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "DEEP · The Seven Layers of Human Capability Evolution" }],
    title: TITLE_EN,
    description:
      "Seven recursive layers of human capability — the evolutionary stack of intelligence, the operating system of civilization.",
    url: "https://deep-stack.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description:
      "Learning · Computation · Thinking · Exploration · Action · Creation · Leadership — the operating system of civilization.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#05060a" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@300;400;500&family=Noto+Serif+SC:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://deep-stack.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: {
                "@type": "Person",
                name: "Gewenbo",
                url: "https://psyverse.fun/",
              },
              publisher: {
                "@type": "Organization",
                name: "Psyverse",
                url: "https://psyverse.fun/",
              },
            }),
          }}
        />
      </head>
      <body className="bg-ink text-silver-200">
        <LanguageProvider>{children}</LanguageProvider>
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
