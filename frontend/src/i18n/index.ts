import { createI18n } from "vue-i18n";

import type { messages as EnMessages } from "./locales/en";

export const SUPPORTED_LOCALES = ["en", "de", "es"] as const;
export const DEFAULT_LOCALE = "en" as const;

export type AppLocale = (typeof SUPPORTED_LOCALES)[number];
export type AppMessages = typeof EnMessages;

const localeModuleLoaders: Record<AppLocale, () => Promise<{ messages: AppMessages }>> = {
  en: () => import("./locales/en"),
  de: () => import("./locales/de"),
  es: () => import("./locales/es"),
};

const localeMessagesCache = new Map<AppLocale, AppMessages>();
const pendingMessageLoads = new Map<AppLocale, Promise<AppMessages>>();

export const isAppLocale = (value: string | null | undefined): value is AppLocale => {
  return typeof value === "string" && SUPPORTED_LOCALES.includes(value as AppLocale);
};

export const normalizeLocaleCode = (value: string | null | undefined): AppLocale => {
  return isAppLocale(value) ? value : DEFAULT_LOCALE;
};

export const createAppI18n = (initialLocale: AppLocale = DEFAULT_LOCALE) => {
  const cachedMessages: Record<string, AppMessages> = {};

  for (const [locale, messages] of localeMessagesCache.entries()) {
    cachedMessages[locale] = messages;
  }

  return createI18n({
    legacy: false,
    locale: initialLocale,
    fallbackLocale: DEFAULT_LOCALE,
    messages: cachedMessages,
  });
};

export type AppI18n = ReturnType<typeof createAppI18n>;

export const loadLocaleMessages = async (locale: AppLocale): Promise<AppMessages> => {
  const cached = localeMessagesCache.get(locale);
  if (cached) {
    return cached;
  }

  const pending = pendingMessageLoads.get(locale);
  if (pending) {
    return pending;
  }

  const load = localeModuleLoaders[locale]().then(({ messages }) => {
    localeMessagesCache.set(locale, messages);
    pendingMessageLoads.delete(locale);
    return messages;
  });

  pendingMessageLoads.set(locale, load);
  return load;
};

export const getLoadedLocaleMessages = (locale: AppLocale): AppMessages | undefined => {
  return localeMessagesCache.get(locale);
};

export const preloadLocaleMessages = async (
  value: string | null | undefined,
  targetI18n?: AppI18n,
): Promise<AppLocale> => {
  const locale = normalizeLocaleCode(value);
  const messages = await loadLocaleMessages(locale);

  if (targetI18n) {
    targetI18n.global.setLocaleMessage(locale, messages);
  }

  return locale;
};

export const persistLocalePreference = (locale: AppLocale): void => {
  if (typeof localStorage !== "undefined") {
    localStorage.setItem("locale", locale);
  }
};

export const readLocalePreference = (): AppLocale | null => {
  if (typeof localStorage === "undefined") {
    return null;
  }

  const stored = localStorage.getItem("locale");
  return isAppLocale(stored) ? stored : null;
};
