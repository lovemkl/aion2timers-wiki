import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

export function legalMetadata(path: string, locale: string, title: string, description: string): Metadata {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://aion2timers.wiki";
  const localized = (language: string): string => language === routing.defaultLocale ? path : `/${language}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: base + localized(locale),
      languages: { ...Object.fromEntries(routing.locales.map((language) => [language, base + localized(language)])), "x-default": base + localized(routing.defaultLocale) },
    },
  };
}
