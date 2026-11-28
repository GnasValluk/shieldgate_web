import type { Locale } from "@/lib/i18n";
import { en } from "./en";
import type { SiteContent } from "./types";
import { vi } from "./vi";

const dictionaries: Record<Locale, SiteContent> = { vi, en };

export function getContent(locale: Locale): SiteContent {
  return dictionaries[locale];
}

export type { SiteContent };
