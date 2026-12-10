import { computed, shallowRef, watch } from "vue";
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

const legalDocumentCache = new Map<AppLocale, LegalDocumentsByPage>();
const pendingLoads = new Map<AppLocale, Promise<LegalDocumentsByPage>>();

const loadLegalDocuments = async (
  value: string | null | undefined,
): Promise<LegalDocumentsByPage> => {
  const locale = normalizeLocaleCode(value);
  const cached = legalDocumentCache.get(locale);

  if (cached) {
    return cached;
  }

  const pending = pendingLoads.get(locale);

  if (pending) {
    return pending;
  }

  const load = legalDocumentLoaders[locale]().then((module) => {
    legalDocumentCache.set(locale, module.legalDocuments);
    pendingLoads.delete(locale);
    return module.legalDocuments;
  });

  pendingLoads.set(locale, load);
  return load;
};

export function useLegalDocument(pageKey: LegalPageKey) {
  const { locale } = useI18n({ useScope: "global" });
  const activeDocuments = shallowRef<LegalDocumentsByPage | null>(
    legalDocumentCache.get(normalizeLocaleCode(locale.value)) ?? null,
  );

  const syncDocuments = async (value: string) => {
    const targetLocale = normalizeLocaleCode(value);
    const docs = await loadLegalDocuments(targetLocale);

    if (normalizeLocaleCode(locale.value) === targetLocale) {
      activeDocuments.value = docs;
    }
  };

  watch(
    locale,
    (value) => {
      void syncDocuments(value);
    },
    { immediate: true },
  );

  return computed<LegalDocument | null>(() => activeDocuments.value?.[pageKey] ?? null);
}
