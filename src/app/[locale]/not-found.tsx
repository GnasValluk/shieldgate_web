"use client";

import { usePathname } from "next/navigation";
import { ArrowRight } from "@/components/icons";
import { ButtonLink } from "@/components/ui";

const copy = {
  vi: {
    code: "404",
    title: "Trang này không tồn tại.",
    body: "Đường dẫn sai hoặc trang đã được chuyển đi.",
    cta: "Về trang chủ",
  },
  en: {
    code: "404",
    title: "This page does not exist.",
    body: "The link is wrong or the page has moved.",
    cta: "Back to home",
  },
};

export default function NotFound() {
  const pathname = usePathname();
  const locale = pathname?.startsWith("/en") ? "en" : "vi";
  const text = copy[locale];

  return (
    <main
      id="main"
      className="relative flex min-h-[60vh] items-center justify-center overflow-hidden px-5 py-24"
    >
      <div className="pointer-events-none absolute inset-0 grid-lines hero-mask opacity-50" />
      <div className="relative max-w-lg text-center">
        <p className="font-mono text-xs tracking-[0.3em] text-accent">
          {text.code}
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
          {text.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">{text.body}</p>
        <div className="mt-8 flex justify-center">
          <ButtonLink
            href={`/${locale}`}
            icon={<ArrowRight className="h-4 w-4" />}
          >
            {text.cta}
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
