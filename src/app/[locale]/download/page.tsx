import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/copy-button";
import { ArrowUpRight, DownloadIcon, Icon } from "@/components/icons";
import { ButtonLink, CheckItem, Eyebrow, SectionHead } from "@/components/ui";
import { getContent } from "@/content";
import { isLocale } from "@/lib/i18n";
import { site } from "@/lib/site";

type DownloadPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: DownloadPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const content = getContent(locale);

  return {
    title: content.downloadPage.meta.title,
    description: content.downloadPage.meta.description,
    alternates: {
      canonical: `/${locale}/download`,
      languages: {
        vi: "/vi/download",
        en: "/en/download",
        "x-default": "/vi/download",
      },
    },
    openGraph: {
      url: `/${locale}/download`,
      title: content.downloadPage.meta.title,
      description: content.downloadPage.meta.description,
    },
  };
}

export default async function DownloadPage({ params }: DownloadPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const content = getContent(locale);
  const page = content.downloadPage;
  const base = `/${locale}`;

  const facts = [
    { label: page.factsLabels.version, value: page.facts.version },
    { label: page.factsLabels.released, value: page.facts.released },
    { label: page.factsLabels.size, value: page.facts.size },
    { label: page.factsLabels.platform, value: page.facts.platform },
    { label: page.factsLabels.license, value: page.facts.license },
  ];

  return (
    <main id="main">
      <section className="relative overflow-hidden border-b border-line/60">
        <div className="pointer-events-none absolute inset-0 grid-lines hero-mask opacity-60" />
        <div className="pointer-events-none absolute left-1/2 top-[-22rem] h-[34rem] w-[46rem] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[120px]" />

        <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
            <div>
              <Eyebrow>{page.eyebrow}</Eyebrow>
              <h1 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                {page.title}
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-[17px]">
                {page.lead}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink
                  href={site.download}
                  external
                  icon={<DownloadIcon className="h-4 w-4" />}
                >
                  {page.primary}
                </ButtonLink>
                <ButtonLink
                  href={site.releases}
                  external
                  variant="secondary"
                  icon={<ArrowUpRight className="h-4 w-4" />}
                >
                  {page.secondary}
                </ButtonLink>
              </div>

              <p className="mt-5 flex max-w-xl items-start gap-2 text-xs leading-relaxed text-faint">
                <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0 text-accent/70" />
                {page.unsignedNote}
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                    ShieldGate.exe
                  </p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight">
                    v{page.facts.version}
                  </p>
                </div>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                  <DownloadIcon className="h-5 w-5" />
                </span>
              </div>

              <dl className="divide-y divide-line/70">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between gap-6 py-3 text-sm"
                  >
                    <dt className="text-muted">{fact.label}</dt>
                    <dd className="text-right font-medium text-fg">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 rounded-xl border border-line/80 bg-surface-2 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                  SHA-256
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {content.downloadPage.verify.body}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line/60 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.02em]">
                {page.requirements.title}
              </h2>
              <ul className="mt-6 space-y-3">
                {page.requirements.items.map((item) => (
                  <CheckItem key={item}>{item}</CheckItem>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.02em]">
                {page.steps.title}
              </h2>
              <ol className="mt-6 space-y-5">
                {page.steps.items.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent/25 bg-accent/10 font-mono text-[11px] text-accent">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-fg">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line/60 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">
            {page.verify.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {page.verify.body}
          </p>

          <div className="mt-6 overflow-hidden rounded-xl border border-line bg-[#070d0a]">
            <div className="flex items-center justify-between border-b border-line/70 px-4 py-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                PowerShell
              </span>
              <CopyButton
                value={page.verify.command}
                copyLabel={content.common.copy}
                copiedLabel={content.common.copied}
              />
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-fg">
              <code>{page.verify.command}</code>
            </pre>
          </div>

          <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-faint">
            <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0 text-accent/60" />
            {page.verify.note}
          </p>
        </div>
      </section>

      <section className="border-b border-line/60 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <SectionHead
            eyebrow={content.nav.download}
            title={page.cli.title}
            lead={page.cli.body}
          />

          <ul className="mt-8 divide-y divide-line/70 border-y border-line/70">
            {page.cli.commands.map((command) => (
              <li
                key={command.cmd}
                className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <div className="min-w-0">
                  <code className="block overflow-x-auto whitespace-nowrap font-mono text-[13px] text-fg">
                    {command.cmd}
                  </code>
                  <p className="mt-1 text-xs text-muted">{command.description}</p>
                </div>
                <CopyButton
                  value={command.cmd}
                  copyLabel={content.common.copy}
                  copiedLabel={content.common.copied}
                />
              </li>
            ))}
          </ul>

          <p className="mt-6 text-xs text-faint">
            <a
              href={site.cli}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent hover:underline"
            >
              {content.common.readGuide}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <h2 className="text-lg font-semibold">{page.help.title}</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              {page.help.body}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {page.help.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3 text-sm text-fg transition-colors hover:border-accent/40 hover:bg-accent/5"
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4 text-faint transition-colors group-hover:text-accent" />
                </a>
              ))}
            </div>
          </div>

          <p className="mt-8 text-xs text-faint">
            <a
              href={`${base}/changelog`}
              className="inline-flex items-center gap-1.5 text-muted hover:text-fg"
            >
              {content.nav.changelog}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
