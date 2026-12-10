import { computed, shallowReactive, watch } from "vue";
import { useI18n } from "vue-i18n";

import { normalizeLocaleCode } from "@/i18n";

import type { LegalDocument, LegalDocumentsByPage, LegalPageKey } from "@/data/legal/types";
import type { AppLocale } from "@/i18n";

const legalDocumentLoaders: Record<
  AppLocale,
  () => Promise<{ legalDocuments: LegalDocumentsByPage }>
> = {
  en: () => import("@/data/legal/legal-en"),
  de: () => import("@/data/legal/legal-de"),
  es: () => import("@/data/legal/legal-es"),
};

const legalDocumentMap = shallowReactive<Partial<Record<AppLocale, LegalDocumentsByPage>>>({});
const pendingLoads = new Map<AppLocale, Promise<LegalDocumentsByPage>>();

const loadLegalDocuments = async (
  value: string | null | undefined,
): Promise<LegalDocumentsByPage> => {
  const locale = normalizeLocaleCode(value);
  const cached = legalDocumentMap[locale];

  if (cached) {
    return cached;
  }

  const pending = pendingLoads.get(locale);

  if (pending) {
    return pending;
  }

  const load = legalDocumentLoaders[locale]().then((module) => {
    legalDocumentMap[locale] = module.legalDocuments;
    pendingLoads.delete(locale);
    return module.legalDocuments;
  });

  pendingLoads.set(locale, load);
  return load;
};

export const preloadLegalDocuments = async (
  value: string | null | undefined,
): Promise<LegalDocumentsByPage> => {
  return loadLegalDocuments(value);
};

export function useLegalDocument(pageKey: LegalPageKey) {
  const { locale } = useI18n({ useScope: "global" });

  watch(
    locale,
    (value) => {
      const targetLocale = normalizeLocaleCode(value);
      if (!legalDocumentMap[targetLocale]) {
        void loadLegalDocuments(targetLocale);
      }
    },
    { immediate: true },
  );

  return computed<LegalDocument | null>(() => {
    const activeLocale = normalizeLocaleCode(locale.value);
    return legalDocumentMap[activeLocale]?.[pageKey] ?? null;
  });
}
