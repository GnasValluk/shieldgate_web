import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { GithubIcon } from "./icons";

export function SiteFooter({
  locale,
  content,
}: {
  locale: Locale;
  content: SiteContent;
}) {
  return (
    <footer className="border-t border-line/70 bg-surface/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <Link
              href={`/${locale}`}
              className="flex w-fit items-center gap-2.5 rounded-lg"
            >
              <Image
                src="/logo.png"
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 rounded-md"
              />
              <span className="text-base font-semibold text-fg">ShieldGate</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {content.footer.tagline}
            </p>
            <a
              href="https://github.com/GnasValluk/shieldgate"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent/40 hover:text-fg"
            >
              <GithubIcon className="h-4 w-4" />
              GnasValluk/shieldgate
            </a>
          </div>

          {content.footer.columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted transition-colors hover:text-fg"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={`/${locale}${link.href}`}
                        className="text-sm text-muted transition-colors hover:text-fg"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs leading-relaxed text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>{content.footer.copyright}</p>
          <p>{content.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
