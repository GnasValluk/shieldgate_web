"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { SiteContent } from "@/content";
import {
  localeShort,
  locales,
  switchLocalePath,
  type Locale,
} from "@/lib/i18n";
import { site } from "@/lib/site";
import { CloseIcon, DownloadIcon, GithubIcon, MenuIcon } from "./icons";

function rememberLocale(locale: Locale) {
  document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function SiteHeader({
  locale,
  content,
}: {
  locale: Locale;
  content: SiteContent;
}) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const base = `/${locale}`;

  const links = [
    { label: content.nav.features, href: `${base}/#features` },
    { label: content.nav.how, href: `${base}/#how` },
    { label: content.nav.screens, href: `${base}/#screens` },
    { label: content.nav.download, href: `${base}/download` },
    { label: content.nav.changelog, href: `${base}/changelog` },
  ];

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) =>
    href === `${base}/download` || href === `${base}/changelog`
      ? pathname === href
      : false;

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href={base}
          className="flex items-center gap-2.5 rounded-lg py-1"
          aria-label="ShieldGate"
        >
          <Image
            src="/logo.png"
            alt=""
            width={30}
            height={30}
            className="h-[30px] w-[30px] rounded-md"
            priority
          />
          <span className="text-[17px] font-semibold tracking-[-0.01em] text-fg">
            ShieldGate
          </span>
          <span className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[10px] leading-none text-muted xl:inline">
            v{site.version}
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-sm transition-colors ${
                isActive(link.href)
                  ? "bg-white/[0.05] text-fg"
                  : "text-muted hover:text-fg"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <div
            className="hidden items-center rounded-full border border-line p-0.5 sm:flex"
            aria-label={content.common.language}
          >
            {locales.map((item) => (
              <Link
                key={item}
                href={switchLocalePath(pathname, item)}
                onClick={() => rememberLocale(item)}
                aria-current={item === locale ? "true" : undefined}
                className={`rounded-full px-2 py-1 font-mono text-[10px] tracking-wider transition-colors ${
                  item === locale
                    ? "bg-accent/15 text-accent"
                    : "text-faint hover:text-fg"
                }`}
              >
                {localeShort[item]}
              </Link>
            ))}
          </div>

          <a
            href={site.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/[0.05] hover:text-fg sm:flex"
          >
            <GithubIcon className="h-[18px] w-[18px]" />
          </a>

          <Link
            href={`${base}/download`}
            className="hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-[#04140c] transition-colors hover:bg-accent-strong md:inline-flex"
          >
            <DownloadIcon className="h-4 w-4" />
            {content.common.download}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? content.common.closeMenu : content.common.menu}
            className="flex h-10 w-10 items-center justify-center rounded-full text-fg transition-colors hover:bg-white/[0.06] lg:hidden"
          >
            {open ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-navigation"
          className="border-t border-line bg-bg px-5 pb-6 pt-3 lg:hidden"
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`flex items-center justify-between border-b border-line/60 py-3.5 text-[15px] ${
                  isActive(link.href) ? "text-accent" : "text-fg"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={site.repo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-line/60 py-3.5 text-[15px] text-fg"
            >
              {content.nav.github}
              <GithubIcon className="h-4 w-4 text-muted" />
            </a>
          </nav>

          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="flex items-center rounded-full border border-line p-0.5">
              {locales.map((item) => (
                <Link
                  key={item}
                  href={switchLocalePath(pathname, item)}
                  onClick={() => rememberLocale(item)}
                  className={`rounded-full px-3 py-1.5 font-mono text-[11px] tracking-wider ${
                    item === locale
                      ? "bg-accent/15 text-accent"
                      : "text-faint"
                  }`}
                >
                  {localeShort[item]}
                </Link>
              ))}
            </div>

            <Link
              href={`${base}/download`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-[#04140c]"
            >
              <DownloadIcon className="h-4 w-4" />
              {content.common.download}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
