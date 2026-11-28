import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Faq } from "@/components/faq";
import {
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  DownloadIcon,
  GithubIcon,
  Icon,
} from "@/components/icons";
import { ScreenshotGallery } from "@/components/screenshot-gallery";
import { ButtonLink, CheckItem, Eyebrow, SectionHead } from "@/components/ui";
import { getContent } from "@/content";
import { isLocale, type Locale } from "@/lib/i18n";
import { site, siteUrl } from "@/lib/site";

type HomeProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: HomeProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const content = getContent(locale);

  return {
    alternates: {
      canonical: `/${locale}`,
      languages: {
        vi: "/vi",
        en: "/en",
        "x-default": "/vi",
      },
    },
    openGraph: {
      url: `/${locale}`,
      title: content.meta.title,
      description: content.meta.description,
    },
  };
}

export default async function HomePage({ params }: HomeProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const locale: Locale = rawLocale;
  const content = getContent(locale);
  const { home } = content;
  const base = `/${locale}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    applicationCategory: "SecurityApplication",
    operatingSystem: "Windows 7, Windows 8, Windows 10, Windows 11",
    softwareVersion: site.version,
    fileSize: site.size,
    license: "https://opensource.org/licenses/MIT",
    downloadUrl: site.download,
    url: `${siteUrl}${base}`,
    inLanguage: locale,
    description: content.meta.description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Person",
      name: site.author,
      url: site.repo,
    },
  };

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line/60">
        <div className="pointer-events-none absolute inset-0 grid-lines hero-mask opacity-80" />
        <div className="pointer-events-none absolute left-1/2 top-[-24rem] h-[38rem] w-[54rem] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[130px]" />

        <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-20 sm:px-8 sm:pt-24 lg:pb-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(61,220,151,0.9)]" />
              {home.hero.badge}
            </span>

            <h1 className="mt-7 text-balance text-[clamp(2.55rem,7vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              {home.hero.title}
              <br />
              <span className="text-accent">{home.hero.accent}</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-[17px]">
              {home.hero.lead}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink
                href={site.download}
                external
                icon={<DownloadIcon className="h-4 w-4" />}
              >
                {home.hero.primary}
              </ButtonLink>
              <ButtonLink
                href={site.repo}
                external
                variant="secondary"
                icon={<GithubIcon className="h-4 w-4" />}
              >
                {home.hero.secondary}
              </ButtonLink>
            </div>

            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
              {home.hero.note}
            </p>
          </div>

          <div className="relative mx-auto mt-14 max-w-5xl sm:mt-16">
            <div className="pointer-events-none absolute -inset-x-8 -top-8 bottom-8 rounded-[2rem] bg-accent/[0.06] blur-3xl" />
            <div className="relative rounded-2xl border border-line-strong/60 bg-surface-2 p-1.5 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)] sm:p-2">
              <Image
                src="/screenshots/overview.png"
                alt={home.shots.items[0].alt}
                width={1000}
                height={680}
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="h-auto w-full rounded-xl"
              />
            </div>
          </div>

          <dl className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-8 border-t border-line/60 pt-10 sm:grid-cols-4">
            {home.hero.stats.map((stat) => (
              <div key={stat.label}>
                <dd className="text-2xl font-semibold tracking-[-0.02em] text-fg sm:text-[28px]">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-xs leading-snug text-muted">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>

          <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs text-faint">
            {home.strip.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <CheckIcon className="h-3.5 w-3.5 text-accent/80" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Problem */}
      <section className="border-b border-line/60 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <SectionHead
            eyebrow={home.problem.eyebrow}
            title={home.problem.title}
            lead={home.problem.lead}
          />

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {home.problem.items.map((item, index) => (
              <article
                key={item.title}
                className="rounded-2xl border border-line bg-surface p-6"
              >
                <span className="font-mono text-[11px] tracking-widest text-faint">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-base font-semibold text-fg">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-24 border-b border-line/60 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <SectionHead
            eyebrow={home.features.eyebrow}
            title={home.features.title}
            lead={home.features.lead}
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {home.features.items.map((feature) => (
              <article
                key={feature.title}
                className="group rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/30"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/15 bg-accent/10 text-accent">
                  <Icon name={feature.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-[15px] font-semibold text-fg">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Registry protection */}
      <section
        id="registry"
        className="scroll-mt-24 border-b border-line/60 py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <Eyebrow>{home.registry.eyebrow}</Eyebrow>
              <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
                {home.registry.title}
              </h2>
              <p className="mt-4 text-pretty text-base leading-relaxed text-muted">
                {home.registry.lead}
              </p>
              <a
                href={site.registryDoc}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
              >
                {home.registry.link}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="rounded-2xl border border-line bg-surface/70 p-6 sm:p-8">
              <div className="grid gap-8 sm:grid-cols-2">
                {home.registry.columns.map((column) => (
                  <div key={column.title}>
                    <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {column.title}
                    </h3>
                    <ul className="mt-5 space-y-3">
                      {column.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-relaxed text-muted"
                        >
                          <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent/70" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-8 border-t border-line pt-5 text-xs leading-relaxed text-faint">
                {home.registry.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-24 border-b border-line/60 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
            <div>
              <SectionHead
                eyebrow={home.how.eyebrow}
                title={home.how.title}
                lead={home.how.lead}
              />

              <ol className="mt-10 space-y-0">
                {home.how.steps.map((step, index) => (
                  <li key={step.title} className="relative flex gap-4 pb-8 last:pb-0">
                    {index < home.how.steps.length - 1 ? (
                      <span className="absolute left-[15px] top-9 h-[calc(100%-1rem)] w-px bg-line" />
                    ) : null}
                    <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/25 bg-accent/10 font-mono text-[11px] text-accent">
                      {index + 1}
                    </span>
                    <div className="pt-1">
                      <h3 className="text-[15px] font-semibold text-fg">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <figure className="relative">
              <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-accent/[0.05] blur-2xl" />
              <div className="relative rounded-2xl border border-line bg-surface-2 p-1.5">
                <Image
                  src={home.how.image.src}
                  alt={home.how.image.alt}
                  width={1000}
                  height={680}
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="h-auto w-full rounded-xl"
                />
              </div>
              <figcaption className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-faint">
                <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                {home.how.image.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section id="screens" className="scroll-mt-24 border-b border-line/60 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <SectionHead
            eyebrow={home.shots.eyebrow}
            title={home.shots.title}
            lead={home.shots.lead}
          />
          <ScreenshotGallery
            items={home.shots.items}
            labels={{
              hint: home.shots.hint,
              close: content.common.close,
              previous: content.common.previousImage,
              next: content.common.nextImage,
            }}
          />
        </div>
      </section>

      {/* Detection */}
      <section className="border-b border-line/60 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <SectionHead
            eyebrow={home.detection.eyebrow}
            title={home.detection.title}
            lead={home.detection.lead}
          />

          <div className="mt-12 rounded-2xl border border-line bg-surface/70 p-6 sm:p-8">
            <div className="grid gap-10 md:grid-cols-2 md:gap-14">
              {home.detection.columns.map((column) => (
                <div key={column.title}>
                  <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {column.title}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {column.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-relaxed text-muted"
                      >
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent/70" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-8 border-t border-line pt-5 text-xs leading-relaxed text-faint">
              {home.detection.note}
            </p>
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="border-b border-line/60 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
            <div>
              <Eyebrow>{home.privacy.eyebrow}</Eyebrow>
              <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
                {home.privacy.title}
              </h2>
              <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted">
                {home.privacy.body}
              </p>
              <ul className="mt-7 grid gap-3">
                {home.privacy.bullets.map((bullet) => (
                  <CheckItem key={bullet}>{bullet}</CheckItem>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink
                  href={`${base}/privacy`}
                  variant="secondary"
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  {home.privacy.cta}
                </ButtonLink>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-[#070d0a] p-5">
              <div className="flex items-center justify-between border-b border-line/70 pb-4">
                <span className="font-mono text-[11px] text-faint">
                  C:\ProgramData\ShieldGate
                </span>
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-line-strong" />
                  <span className="h-2 w-2 rounded-full bg-line-strong" />
                  <span className="h-2 w-2 rounded-full bg-accent/60" />
                </span>
              </div>
              <ul className="mt-4 space-y-2.5 font-mono text-xs text-muted">
                {[
                  "settings.txt",
                  "guard.cfg",
                  "rules.json",
                  "devices.json",
                  "events.tsv",
                  "quarantine\\",
                  "backup\\",
                  "repair\\",
                  "vt.key",
                ].map((file) => (
                  <li key={file} className="flex items-center gap-2.5">
                    <span className="text-accent/60">-</span>
                    {file}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line/70 pt-4 text-[11px] leading-relaxed text-faint">
                ACL: Administrators + SYSTEM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-line/60 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <SectionHead
            eyebrow={home.faq.eyebrow}
            title={home.faq.title}
            align="center"
          />
          <Faq items={home.faq.items} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-line-strong/60 bg-surface px-6 py-14 text-center sm:px-12">
            <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.08] blur-3xl" />
            <div className="relative">
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
                {home.cta.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
                {home.cta.body}
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink
                  href={site.download}
                  external
                  icon={<DownloadIcon className="h-4 w-4" />}
                >
                  {home.cta.primary}
                </ButtonLink>
                <ButtonLink
                  href={site.readme}
                  external
                  variant="secondary"
                  icon={<ArrowUpRight className="h-4 w-4" />}
                >
                  {home.cta.secondary}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
