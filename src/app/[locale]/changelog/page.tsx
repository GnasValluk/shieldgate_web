import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/icons";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { getContent } from "@/content";
import { isLocale } from "@/lib/i18n";
import { site } from "@/lib/site";

type ChangelogPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ChangelogPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const content = getContent(locale);

  return {
    title: content.changelogPage.meta.title,
    description: content.changelogPage.meta.description,
    alternates: {
      canonical: `/${locale}/changelog`,
      languages: {
        vi: "/vi/changelog",
        en: "/en/changelog",
        "x-default": "/vi/changelog",
      },
    },
    openGraph: {
      url: `/${locale}/changelog`,
      title: content.changelogPage.meta.title,
      description: content.changelogPage.meta.description,
    },
  };
}

export default async function ChangelogPage({
  params,
}: ChangelogPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const content = getContent(locale);
  const page = content.changelogPage;

  return (
    <main id="main">
      <section className="relative overflow-hidden border-b border-line/60">
        <div className="pointer-events-none absolute inset-0 grid-lines hero-mask opacity-50" />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <Eyebrow>{page.eyebrow}</Eyebrow>
              <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                {page.title}
              </h1>
              <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted">
                {page.lead}
              </p>
            </div>
            <ButtonLink
              href={site.releases}
              external
              variant="secondary"
              icon={<ArrowUpRight className="h-4 w-4" />}
            >
              {content.common.allReleases}
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          {page.entries.map((entry, index) => (
            <article
              key={entry.version}
              className={`grid gap-4 py-9 sm:grid-cols-[170px_1fr] sm:gap-10 ${
                index === 0 ? "" : "border-t border-line/70"
              }`}
            >
              <div className="flex items-baseline gap-3 sm:flex-col sm:items-start sm:gap-1.5">
                <h2 className="font-mono text-sm text-accent">v{entry.version}</h2>
                <p className="text-xs text-faint">{entry.date}</p>
              </div>
              <ul className="space-y-3">
                {entry.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-muted"
                  >
                    <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
            <p className="text-xs text-faint">{page.footerNote}</p>
            <a
              href={site.releases}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
            >
              GitHub Releases
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
