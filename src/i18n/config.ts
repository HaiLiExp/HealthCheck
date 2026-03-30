export const locales = ["en", "cn", "fr", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const localeNames: Record<Locale, string> = {
  en: "English",
  cn: "中文",
  fr: "Français",
  de: "Deutsch",
};
