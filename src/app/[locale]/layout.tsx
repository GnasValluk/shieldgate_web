import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getContent } from "@/content";
import { htmlLang, isLocale, locales, ogLocale } from "@/lib/i18n";
import { site, siteUrl } from "@/lib/site";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060a08",
  colorScheme: "dark",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const content = getContent(locale);

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: content.meta.title,
      template: `%s · ${site.name}`,
    },
    description: content.meta.description,
    applicationName: site.name,
    authors: [{ name: site.author, url: site.repo }],
    creator: site.author,
    category: "technology",
    keywords: [
      "ShieldGate",
      "peripheral security",
      "removable drive security",
      "USB protection",
      "registry repair",
      "Windows security",
      "bảo vệ thiết bị ngoại vi",
      "sửa registry",
    ],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        vi: "/vi",
        en: "/en",
        "x-default": "/vi",
      },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: ogLocale[locale],
      alternateLocale: ogLocale[locale === "vi" ? "en" : "vi"],
      url: `/${locale}`,
      title: content.meta.title,
      description: content.meta.description,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: content.meta.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.meta.title,
      description: content.meta.description,
      images: ["/og.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const content = getContent(locale);

  return (
    <html
      lang={htmlLang[locale]}
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-bg text-fg antialiased">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-accent px-4 py-2 text-sm font-semibold text-[#04140c] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          {content.common.skipToContent}
        </a>
        <SiteHeader locale={locale} content={content} />
        <div className="flex-1">{children}</div>
        <SiteFooter locale={locale} content={content} />
      </body>
    </html>
  );
}
