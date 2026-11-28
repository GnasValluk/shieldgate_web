import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckIcon, Icon } from "@/components/icons";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { getContent } from "@/content";
import { isLocale } from "@/lib/i18n";
import { site } from "@/lib/site";

type PrivacyPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PrivacyPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const content = getContent(locale);

  return {
    title: content.privacyPage.meta.title,
    description: content.privacyPage.meta.description,
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: {
        vi: "/vi/privacy",
        en: "/en/privacy",
        "x-default": "/vi/privacy",
      },
    },
    openGraph: {
      url: `/${locale}/privacy`,
      title: content.privacyPage.meta.title,
      description: content.privacyPage.meta.description,
    },
  };
}

export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const content = getContent(locale);
  const page = content.privacyPage;

  return (
    <main id="main">
      <section className="relative overflow-hidden border-b border-line/60">
        <div className="pointer-events-none absolute inset-0 grid-lines hero-mask opacity-50" />
        <div className="relative mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
          <Eyebrow>{page.eyebrow}</Eyebrow>
          <h1 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            {page.title}
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-[17px]">
            {page.lead}
          </p>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            {page.updated}
          </p>
        </div>
      </section>

      <article className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="prose-shield">
          <h2 className="!mt-0">{page.summary.title}</h2>
          {page.summary.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <h2>{page.data.title}</h2>
          {page.data.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead className="bg-surface-2">
              <tr>
                <th className="px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-faint">
                  {page.data.tableHead.file}
                </th>
                <th className="px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-faint">
                  {page.data.tableHead.contents}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/70">
              {page.data.table.map((row) => (
                <tr key={row.file}>
                  <td className="whitespace-nowrap px-4 py-3 align-top font-mono text-xs text-fg">
                    {row.file}
                  </td>
                  <td className="px-4 py-3 align-top text-[13px] leading-relaxed text-muted">
                    {row.contents}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="prose-shield">
          <p className="!mt-4 flex items-start gap-2 text-xs">
            <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0 text-accent/60" />
            {page.data.note}
          </p>

          <h2>{page.badusb.title}</h2>
          {page.badusb.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <h2>{page.vt.title}</h2>
          {page.vt.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-surface p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-fg">
              <CheckIcon className="h-4 w-4 text-accent" />
              {page.vt.sentTitle}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {page.vt.sent.map((item) => (
                <li key={item} className="text-[13px] leading-relaxed text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-surface p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-fg">
              <Icon name="lock" className="h-4 w-4 text-accent" />
              {page.vt.notSentTitle}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {page.vt.notSent.map((item) => (
                <li key={item} className="text-[13px] leading-relaxed text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="prose-shield">
          <h2>{page.choices.title}</h2>
          <ul>
            {page.choices.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>{page.pipe.title}</h2>
          {page.pipe.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <h2>{page.contact.title}</h2>
          <p>{page.contact.body}</p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink
            href={site.issues}
            external
            icon={<ArrowUpRight className="h-4 w-4" />}
          >
            {page.contact.linkLabel}
          </ButtonLink>
          <ButtonLink
            href={site.privacyDoc}
            external
            variant="secondary"
            icon={<ArrowUpRight className="h-4 w-4" />}
          >
            PRIVACY.md
          </ButtonLink>
        </div>
      </article>
    </main>
  );
}
