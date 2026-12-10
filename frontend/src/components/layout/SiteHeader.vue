<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute, useRouter } from "vue-router";

import AppIcon from "@/components/ui/AppIcon.vue";
import { useLocalizedPath } from "@/composables/useLocalizedPath";
import { useTheme } from "@/composables/useTheme";
import { normalizeLocaleCode, persistLocalePreference } from "@/i18n";
import { extractLocaleFromPath, switchLocalePath } from "@/router/localize";

import type { NavigationItem } from "@/types/site";

const props = defineProps<{
  name: string;
  navItems: NavigationItem[];
}>();

const route = useRoute();
const router = useRouter();
const { locale, t } = useI18n({ useScope: "global" });
const { localizedPath } = useLocalizedPath();
const { isDark, toggleTheme } = useTheme();

const drawerOpen = ref(false);
const scrolled = ref(false);
const menuToggleRef = ref<HTMLButtonElement | null>(null);
const drawerRef = ref<HTMLElement | null>(null);
const drawerCloseRef = ref<HTMLButtonElement | null>(null);

let ticking = false;
let previousBodyOverflow: string | null = null;

const themeToggleLabel = computed(() =>
  isDark.value ? t("a11y.switchToLight") : t("a11y.switchToDark"),
);

const locales = [
  { code: "en", shortLabel: "EN" },
  { code: "de", shortLabel: "DE" },
  { code: "es", shortLabel: "ES" },
] as const;

const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    scrolled.value = window.scrollY > 10;
    ticking = false;
  });
};

const getFocusableElements = (container: HTMLElement): HTMLElement[] => {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  );
};

const closeDrawer = (restoreFocus = false) => {
  if (!drawerOpen.value) {
    return;
  }

  drawerOpen.value = false;
  if (restoreFocus) {
    void nextTick(() => {
      menuToggleRef.value?.focus();
    });
  }
};

const onKeydown = (event: KeyboardEvent) => {
  if (!drawerOpen.value) {
    return;
  }

  if (event.key === "Escape") {
    event.preventDefault();
    closeDrawer(true);
    return;
  }

  if (event.key === "Tab" && drawerRef.value) {
    const focusables = getFocusableElements(drawerRef.value);
    if (!focusables.length) {
      return;
    }

    const first = focusables[0]!;
    const last = focusables.at(-1)!;
    const active = document.activeElement;

    if (event.shiftKey && (active === first || !drawerRef.value.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }
};

const lockBodyScroll = () => {
  if (typeof document === "undefined" || previousBodyOverflow !== null) {
    return;
  }
  previousBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
};

const unlockBodyScroll = () => {
  if (typeof document === "undefined" || previousBodyOverflow === null) {
    return;
  }
  document.body.style.overflow = previousBodyOverflow;
  previousBodyOverflow = null;
};

watch(drawerOpen, (open) => {
  if (open) {
    lockBodyScroll();
    void nextTick(() => {
      drawerCloseRef.value?.focus();
    });
  } else {
    unlockBodyScroll();
  }
});

onMounted(() => {
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("keydown", onKeydown);
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("keydown", onKeydown);
  unlockBodyScroll();
});

const setLocale = async (code: string) => {
  const nextLocale = normalizeLocaleCode(code);
  persistLocalePreference(nextLocale);
  const targetPath = switchLocalePath(route.path, nextLocale);

  if (targetPath !== route.path) {
    await router.push(targetPath);
  } else {
    locale.value = nextLocale;
  }
};

const itemHref = (item: NavigationItem) => {
  return item.external ? item.to : localizedPath(item.to);
};

const isActive = (target: string) => {
  const { basePath } = extractLocaleFromPath(route.path);

  if (target === "/") {
    return basePath === "/";
  }

  return basePath === target || basePath.startsWith(`${target}/`);
};

const onNavClick = (event: MouseEvent, item: NavigationItem) => {
  if (item.external) {
    return;
  }

  event.preventDefault();
  void router.push(localizedPath(item.to));
};

const onMobileNavClick = (event: MouseEvent, item: NavigationItem) => {
  onNavClick(event, item);
  closeDrawer(false);
};

watch(
  () => route.path,
  () => {
    closeDrawer(false);
  },
);
</script>

<template>
  <header class="header-shell">
    <a href="#main-content" class="skip-link">{{ t("a11y.skipToContent") }}</a>

    <div :class="['top-bar', { scrolled }]">
      <div class="header-container">
        <a
          class="identity-link"
          :href="localizedPath('/')"
          @click.prevent="router.push(localizedPath('/'))"
        >
          <div class="identity">
            <img
              class="brand-mark"
              src="/favicon.svg"
              alt=""
              aria-hidden="true"
              width="34"
              height="34"
            />
            <span class="name">{{ props.name }}</span>
          </div>
        </a>

        <nav class="nav-links" :aria-label="t('nav.ariaLabel')">
          <a
            v-for="item in props.navItems"
            :key="item.to"
            :href="itemHref(item)"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener noreferrer' : undefined"
            :class="['nav-link', { active: !item.external && isActive(item.to) }]"
            :aria-current="!item.external && isActive(item.to) ? 'page' : undefined"
            @click="onNavClick($event, item)"
          >
            <span>{{ t(item.label) }}</span>
            <AppIcon
              v-if="item.external"
              icon="mdi-arrow-top-right"
              size="13"
              class="external-icon"
            />
          </a>
        </nav>

        <div class="header-controls">
          <div class="lang-switcher" role="group" :aria-label="t('a11y.languageSwitcher')">
            <button
              v-for="loc in locales"
              :key="loc.code"
              type="button"
              :lang="loc.code"
              :aria-label="t(`lang.${loc.code}`)"
              :aria-pressed="locale === loc.code"
              :class="['lang-btn', { active: locale === loc.code }]"
              @click="setLocale(loc.code)"
            >
              {{ loc.shortLabel }}
            </button>
          </div>

          <button
            type="button"
            class="theme-toggle"
            :aria-label="themeToggleLabel"
            :aria-pressed="isDark"
            @click="toggleTheme"
          >
            <AppIcon :icon="isDark ? 'mdi-white-balance-sunny' : 'mdi-weather-night'" size="18" />
          </button>

          <button
            ref="menuToggleRef"
            type="button"
            class="menu-toggle"
            aria-controls="mobile-nav-drawer"
            :aria-label="drawerOpen ? t('a11y.closeMenu') : t('a11y.openMenu')"
            :aria-expanded="drawerOpen"
            @click="drawerOpen ? closeDrawer(true) : (drawerOpen = true)"
          >
            <AppIcon :icon="drawerOpen ? 'mdi-close' : 'mdi-menu'" size="21" />
          </button>
        </div>
      </div>
    </div>

    <Transition name="drawer">
      <div v-if="drawerOpen" class="mobile-drawer-backdrop" @click.self="closeDrawer(true)">
        <div
          id="mobile-nav-drawer"
          ref="drawerRef"
          class="mobile-drawer"
          role="dialog"
          aria-modal="true"
          :aria-label="t('nav.ariaLabel')"
        >
          <div class="drawer-header">
            <span class="drawer-title">{{ props.name }}</span>
            <button
              ref="drawerCloseRef"
              type="button"
              class="drawer-close"
              :aria-label="t('a11y.closeMenu')"
              @click="closeDrawer(true)"
            >
              <AppIcon icon="mdi-close" size="20" />
            </button>
          </div>

          <nav class="mobile-nav-list" :aria-label="t('nav.ariaLabel')">
            <a
              v-for="item in props.navItems"
              :key="item.to"
              :href="itemHref(item)"
              :target="item.external ? '_blank' : undefined"
              :rel="item.external ? 'noopener noreferrer' : undefined"
              :class="['mobile-nav-link', { active: !item.external && isActive(item.to) }]"
              :aria-current="!item.external && isActive(item.to) ? 'page' : undefined"
              @click="onMobileNavClick($event, item)"
            >
              <span>{{ t(item.label) }}</span>
              <AppIcon v-if="item.external" icon="mdi-arrow-top-right" size="15" />
            </a>
          </nav>

          <div class="drawer-controls">
            <div class="mobile-lang-switcher" role="group" :aria-label="t('a11y.languageSwitcher')">
              <button
                v-for="loc in locales"
                :key="loc.code"
                type="button"
                :lang="loc.code"
                :aria-label="t(`lang.${loc.code}`)"
                :aria-pressed="locale === loc.code"
                :class="['lang-btn', { active: locale === loc.code }]"
                @click="setLocale(loc.code)"
              >
                {{ loc.shortLabel }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.header-shell {
  position: sticky;
  top: 0;
  z-index: 20;
}

.skip-link {
  position: absolute;
  top: -120px;
  left: 1rem;
  z-index: 100;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: #ffffff;
  background: var(--btn-primary-bg);
  border-radius: 0 0 8px 8px;
  text-decoration: none;
  transition: top 0.15s ease;
}

.skip-link:focus {
  top: 0;
}

.top-bar {
  min-height: 68px;
  border-bottom: 1px solid var(--border-color);
  background: var(--header-bg);
  backdrop-filter: blur(12px) saturate(160%);
  transition:
    box-shadow 0.2s ease,
    background-color 0.2s ease;
}

.top-bar.scrolled {
  box-shadow: 0 2px 14px var(--shadow-color);
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  max-width: var(--container-max);
  min-height: 68px;
  margin-inline: auto;
  padding-inline: var(--container-gutter);
}

.identity-link {
  flex: 0 0 auto;
  text-decoration: none;
  border-radius: 8px;
}

.identity {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
}

.brand-mark {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  display: block;
  flex-shrink: 0;
}

.name {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.015em;
  color: var(--page-text);
  white-space: nowrap;
}

.nav-links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.15rem;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  gap: 0.22rem;
  padding: 0.4rem 0.62rem;
  font-size: 0.875rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--page-text-muted);
  text-decoration: none;
  border-radius: 7px;
  transition:
    color 0.15s ease,
    background-color 0.15s ease;
}

.nav-link:hover {
  color: var(--page-text);
  background: var(--chip-bg);
}

.nav-link.active {
  color: var(--primary);
  background: var(--primary-muted);
}

.external-icon {
  opacity: 0.7;
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-shrink: 0;
}

.lang-switcher {
  display: inline-flex;
  align-items: center;
  gap: 0.125rem;
  padding: 0.18rem;
  background: var(--chip-bg);
  border: 1px solid var(--border-color);
  border-radius: 8px;
}

.lang-btn {
  padding: 0.26rem 0.46rem;
  font-family: var(--font-body);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: var(--page-text-muted);
  background: transparent;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition:
    color 0.15s ease,
    background-color 0.15s ease;
}

.lang-btn:hover {
  color: var(--page-text);
}

.lang-btn.active {
  color: var(--primary);
  background: var(--primary-muted);
}

.theme-toggle,
.menu-toggle,
.drawer-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  color: var(--page-text-muted);
  background: transparent;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  cursor: pointer;
  transition:
    color 0.15s ease,
    border-color 0.15s ease,
    background-color 0.15s ease;
}

.theme-toggle:hover,
.menu-toggle:hover,
.drawer-close:hover {
  color: var(--page-text);
  border-color: var(--primary-border);
  background: var(--chip-bg);
}

.menu-toggle {
  display: none;
  color: var(--page-text);
}

/* ── Mobile drawer ─────────────────────────── */

.mobile-drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 30;
  background: var(--scrim);
  backdrop-filter: blur(4px);
}

.mobile-drawer {
  position: absolute;
  top: 0;
  right: 0;
  width: min(320px, 88vw);
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem 1.15rem 1.5rem;
  background: var(--surface);
  border-left: 1px solid var(--border-color);
  box-shadow: -8px 0 32px var(--shadow-color);
  overflow-y: auto;
}

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid var(--border-color);
}

.drawer-title {
  font-family: var(--font-display);
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--page-text);
}

.mobile-nav-list {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.7rem 0.85rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--page-text-muted);
  text-decoration: none;
  border-radius: 8px;
  transition:
    color 0.15s ease,
    background-color 0.15s ease;
}

.mobile-nav-link:hover {
  color: var(--page-text);
  background: var(--chip-bg);
}

.mobile-nav-link.active {
  color: var(--primary);
  background: var(--primary-muted);
}

.drawer-controls {
  margin-top: auto;
  padding-top: 0.85rem;
  border-top: 1px solid var(--border-color);
}

.mobile-lang-switcher {
  display: flex;
  gap: 0.25rem;
  padding: 0.22rem;
  background: var(--chip-bg);
  border: 1px solid var(--border-color);
  border-radius: 8px;
}

.mobile-lang-switcher .lang-btn {
  flex: 1;
  padding-block: 0.42rem;
  text-align: center;
}

/* Drawer transition */
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.2s ease;
}

.drawer-enter-active .mobile-drawer,
.drawer-leave-active .mobile-drawer {
  transition: transform 0.2s ease;
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}

.drawer-enter-from .mobile-drawer,
.drawer-leave-to .mobile-drawer {
  transform: translateX(100%);
}

@media (prefers-reduced-motion: reduce) {
  .drawer-enter-active,
  .drawer-leave-active,
  .drawer-enter-active .mobile-drawer,
  .drawer-leave-active .mobile-drawer {
    transition: none;
  }
}

/* ── Responsive ────────────────────────────── */

@media (width <= 1040px) {
  .nav-link {
    padding-inline: 0.48rem;
    font-size: 0.84rem;
  }
}

@media (width <= 940px) {
  .top-bar,
  .header-container {
    min-height: 64px;
  }

  .nav-links,
  .lang-switcher {
    display: none;
  }

  .menu-toggle {
    display: inline-flex;
  }
}

@media (width <= 480px) {
  .brand-mark {
    width: 30px;
    height: 30px;
  }

  .name {
    font-size: 0.94rem;
  }

  .header-controls {
    gap: 0.35rem;
  }
}
</style>
