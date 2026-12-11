import { computed } from "vue";

import { createLocaleResource } from "@/composables/createLocaleResource";

import type { SiteContent } from "@/types/site";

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
  skillGroups: [],
  impactHighlights: [],
  careerStages: [],
  publicationSummaries: [],
  projects: [],
  education: [],
  honors: [],
  certifications: [],
  externalProfiles: [],
  researchFocus: [],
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
};

const siteContentResource = createLocaleResource<SiteContent>({
  en: () => import("@/i18n/locales/en").then((module) => module.content),
  de: () => import("@/i18n/locales/de").then((module) => module.content),
  es: () => import("@/i18n/locales/es").then((module) => module.content),
});

export const loadLocaleContent = siteContentResource.load;

export const getLoadedSiteContent = siteContentResource.getLoaded;

export function useSiteContent() {
  const resource = siteContentResource.useResource();
  return computed(() => resource.value ?? EMPTY_CONTENT);
}
