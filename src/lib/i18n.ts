export const locales = ["vi", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "vi";

export const localeNames: Record<Locale, string> = {
  vi: "Tiếng Việt",
  en: "English",
};

export const localeShort: Record<Locale, string> = {
  vi: "VI",
  en: "EN",
};

export const htmlLang: Record<Locale, string> = {
  vi: "vi",
  en: "en",
};

export const ogLocale: Record<Locale, string> = {
  vi: "vi_VN",
  en: "en_US",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localePath(locale: Locale, path = ""): string {
  return `/${locale}${path}`;
}

export function switchLocalePath(pathname: string, locale: Locale): string {
  const parts = pathname.split("/");
  if (isLocale(parts[1] ?? "")) {
    parts[1] = locale;
    return parts.join("/") || `/${locale}`;
  }
  return localePath(locale, pathname);
}
