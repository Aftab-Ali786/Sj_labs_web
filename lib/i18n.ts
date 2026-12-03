// Locale scaffold. Launch is English-only. Copy lives in content/<locale>/ (content/en today).
// To add "hi": create content/hi/* mirroring content/en, register it in content/index.ts (getContent),
// switch page imports from "@/content/en/..." to getContent(locale), and move routes under app/[locale] (see README).
export const locales = ["en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
