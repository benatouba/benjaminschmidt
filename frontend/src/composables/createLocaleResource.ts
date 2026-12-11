import { computed, shallowReactive, watch } from "vue";
import { useI18n } from "vue-i18n";

import { normalizeLocaleCode } from "@/i18n";

import type { ComputedRef } from "vue";
import type { AppLocale } from "@/i18n";

export interface LocaleResource<T> {
  load: (value: string | null | undefined) => Promise<T>;
  getLoaded: (locale: AppLocale) => T | undefined;
  useResource: () => ComputedRef<T | undefined>;
}

export const createLocaleResource = <T>(
  loaders: Record<AppLocale, () => Promise<T>>,
): LocaleResource<T> => {
  const cache = shallowReactive<Partial<Record<AppLocale, T>>>({});
  const pendingLoads = new Map<AppLocale, Promise<T>>();

  const load = async (value: string | null | undefined): Promise<T> => {
    const locale = normalizeLocaleCode(value);
    const cached = cache[locale];
    if (cached !== undefined) {
      return cached;
    }

    const pending = pendingLoads.get(locale);
    if (pending) {
      return pending;
    }

    const request = loaders[locale]()
      .then((resource) => {
        cache[locale] = resource;
        return resource;
      })
      .finally(() => {
        pendingLoads.delete(locale);
      });

    pendingLoads.set(locale, request);
    return request;
  };

  const getLoaded = (locale: AppLocale): T | undefined => {
    return cache[locale];
  };

  const useResource = (): ComputedRef<T | undefined> => {
    const { locale } = useI18n({ useScope: "global" });

    watch(
      locale,
      (value) => {
        const targetLocale = normalizeLocaleCode(value);
        if (cache[targetLocale] === undefined) {
          void load(targetLocale);
        }
      },
      { immediate: true },
    );

    return computed<T | undefined>(() => {
      const activeLocale = normalizeLocaleCode(locale.value);
      return cache[activeLocale];
    });
  };

  return { load, getLoaded, useResource };
};
