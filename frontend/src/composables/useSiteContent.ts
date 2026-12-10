import { computed, shallowReactive, watch } from "vue";
import { useI18n } from "vue-i18n";

import { normalizeLocaleCode } from "@/i18n";

import type { AppLocale } from "@/i18n";
import type { SiteContent } from "@/types/site";

const localeContentLoaders: Record<AppLocale, () => Promise<{ content: SiteContent }>> = {
  en: () => import("@/i18n/locales/en"),
  de: () => import("@/i18n/locales/de"),
  es: () => import("@/i18n/locales/es"),
};

const localeContentMap = shallowReactive<Partial<Record<AppLocale, SiteContent>>>({});
const pendingLoads = new Map<AppLocale, Promise<SiteContent>>();

const EMPTY_CONTENT: SiteContent = {
  navItems: [],
  profile: {
    name: "",
    headline: "",
    location: "",
    email: "",
    orcid: "",
    summary: "",
    interests: [],
    skills: [],
  },
  impactHighlights: [],
  careerStages: [],
  publicationInsights: [],
  projects: [],
  education: [],
  honors: [],
  certifications: [],
  externalProfiles: [],
  services: [],
  infrastructure: [],
  researchCollaborations: [],
  consultingOfferings: [],
  consultingShowcase: {
    name: "",
    role: "",
    timeframe: "",
    summary: "",
    stack: [],
    outcomes: [],
    link: "",
  },
  consultingClients: [],
  contactLinks: [],
};

const loadLocaleContent = async (value: string | null | undefined): Promise<SiteContent> => {
  const locale = normalizeLocaleCode(value);
  const cached = localeContentMap[locale];

  if (cached) {
    return cached;
  }

  const pending = pendingLoads.get(locale);

  if (pending) {
    return pending;
  }

  const load = localeContentLoaders[locale]().then((module) => {
    localeContentMap[locale] = module.content;
    pendingLoads.delete(locale);
    return module.content;
  });

  pendingLoads.set(locale, load);
  return load;
};

export const preloadSiteContent = async (
  value: string | null | undefined,
): Promise<SiteContent> => {
  return loadLocaleContent(value);
};

export const getLoadedSiteContent = (locale: AppLocale): SiteContent | undefined => {
  return localeContentMap[locale];
};

export function useSiteContent() {
  const { locale } = useI18n({ useScope: "global" });

  watch(
    locale,
    (value) => {
      const targetLocale = normalizeLocaleCode(value);
      if (!localeContentMap[targetLocale]) {
        void loadLocaleContent(targetLocale);
      }
    },
    { immediate: true },
  );

  return computed(() => {
    const activeLocale = normalizeLocaleCode(locale.value);
    return localeContentMap[activeLocale] ?? EMPTY_CONTENT;
  });
}
