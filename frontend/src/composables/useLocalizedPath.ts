import { computed } from "vue";
import { useI18n } from "vue-i18n";

import { normalizeLocaleCode } from "@/i18n";
import { localizePath } from "@/router/localize";

export function useLocalizedPath() {
  const { locale } = useI18n({ useScope: "global" });
  const activeLocale = computed(() => normalizeLocaleCode(locale.value));

  const localizedPath = (basePath: string): string => {
    return localizePath(basePath, activeLocale.value);
  };

  return { activeLocale, localizedPath };
}
