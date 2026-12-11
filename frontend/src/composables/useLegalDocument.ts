import { computed } from "vue";

import { createLocaleResource } from "@/composables/createLocaleResource";

import type { LegalDocument, LegalDocumentsByPage, LegalPageKey } from "@/data/legal/types";

const legalDocumentResource = createLocaleResource<LegalDocumentsByPage>({
  en: () => import("@/data/legal/legal-en").then((module) => module.legalDocuments),
  de: () => import("@/data/legal/legal-de").then((module) => module.legalDocuments),
  es: () => import("@/data/legal/legal-es").then((module) => module.legalDocuments),
});

export const loadLegalDocuments = legalDocumentResource.load;

export function useLegalDocument(pageKey: LegalPageKey) {
  const resource = legalDocumentResource.useResource();
  return computed<LegalDocument | null>(() => resource.value?.[pageKey] ?? null);
}
