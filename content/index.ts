import { defaultLocale, type Locale } from "@/lib/i18n";
import * as en from "./en";

// Register new locales here (e.g. `hi`). Every page reads copy through getContent().
const bundles: Record<Locale, typeof en> = { en };
export const getContent = (locale: Locale = defaultLocale) => bundles[locale];
