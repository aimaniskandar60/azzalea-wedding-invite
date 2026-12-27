export const LOCALES = ["ms", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export type Localized<T> = Record<Locale, T>;

export const DEFAULT_LOCALE: Locale = "ms";

export const LOCALE_STORAGE_KEY = "invite-locale";

export const LOCALE_OPTIONS: Record<Locale, { short: string; name: string }> = {
  ms: { short: "BM", name: "Bahasa Melayu" },
  en: { short: "EN", name: "English" },
};

export function isLocale(value: string | null): value is Locale {
  return value !== null && (LOCALES as readonly string[]).includes(value);
}
