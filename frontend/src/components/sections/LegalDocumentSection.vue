<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute, useRouter } from "vue-router";

import AppIcon from "@/components/ui/AppIcon.vue";
import { useLocalizedPath } from "@/composables/useLocalizedPath";
import { persistLocalePreference } from "@/i18n";
import { switchLocalePath } from "@/router/localize";

import type { LegalDocument, LegalPageKey } from "@/data/legal/types";

defineProps<{
  document: LegalDocument | null;
  activePage: LegalPageKey;
}>();

const { t } = useI18n({ useScope: "global" });
const { localizedPath } = useLocalizedPath();
const route = useRoute();
const router = useRouter();

const legalPages = [
  { key: "impressum", to: "/impressum", labelKey: "footer.legal.impressum" },
  { key: "privacy", to: "/privacy", labelKey: "footer.legal.privacy" },
  { key: "terms", to: "/terms", labelKey: "footer.legal.terms" },
] as const satisfies readonly { key: LegalPageKey; to: string; labelKey: string }[];

const switchToGerman = async () => {
  persistLocalePreference("de");
  await router.push(switchLocalePath(route.path, "de"));
};
</script>

<template>
  <div v-if="document" class="legal-layout">
    <aside v-if="document.authoritativeNotice" class="legal-notice" role="note">
      <p class="legal-notice-text">{{ document.authoritativeNotice.text }}</p>
      <button type="button" class="btn btn--outlined legal-switch-btn" @click="switchToGerman">
        {{ document.authoritativeNotice.switchLabel }}
      </button>
    </aside>

    <div class="legal-article">
      <section
        v-for="section in document.sections"
        :id="section.id"
        :key="section.id"
        class="legal-section"
      >
        <h2 class="legal-heading">{{ section.heading }}</h2>

        <p v-for="paragraph in section.paragraphs" :key="paragraph" class="legal-paragraph">
          {{ paragraph }}
        </p>

        <address v-if="section.addressLines?.length" class="legal-address">
          <span v-for="line in section.addressLines" :key="line" class="legal-address-line">
            {{ line }}
          </span>
        </address>

        <ul v-if="section.items?.length" class="legal-list">
          <li v-for="item in section.items" :key="item" class="legal-list-item">
            {{ item }}
          </li>
        </ul>

        <dl v-if="section.definitions?.length" class="legal-definitions">
          <div v-for="entry in section.definitions" :key="entry.term" class="legal-definition-row">
            <dt class="legal-term">{{ entry.term }}</dt>
            <dd class="legal-value">
              <a v-if="entry.href" :href="entry.href" class="legal-link">
                {{ entry.value }}
              </a>
              <template v-else>{{ entry.value }}</template>
            </dd>
          </div>
        </dl>

        <div v-if="section.links?.length" class="legal-links">
          <a
            v-for="link in section.links"
            :key="link.href"
            :href="link.href"
            target="_blank"
            rel="noopener noreferrer"
            class="legal-ext-link"
          >
            <span>{{ link.label }}</span>
            <AppIcon icon="mdi-arrow-top-right" size="15" />
          </a>
        </div>
      </section>
    </div>

    <div class="legal-meta-bar">
      <p class="legal-updated">{{ document.lastUpdated }}</p>

      <nav class="legal-cross-nav" :aria-label="t('footer.legalAriaLabel')">
        <RouterLink
          v-for="page in legalPages"
          :key="page.key"
          :to="localizedPath(page.to)"
          :class="['legal-cross-link', { active: page.key === activePage }]"
          :aria-current="page.key === activePage ? 'page' : undefined"
        >
          {{ t(page.labelKey) }}
        </RouterLink>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.legal-layout {
  max-width: 78ch;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.legal-notice {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1rem;
  padding: 0.95rem 1.15rem;
  border: 1px solid var(--primary-border);
  border-radius: 12px;
  background: var(--primary-muted);
}

.legal-notice-text {
  margin: 0;
  flex: 1 1 36ch;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--page-text);
}

.legal-switch-btn {
  flex-shrink: 0;
  padding: 0.4rem 0.85rem;
  font-size: 0.82rem;
}

.legal-article {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.legal-section {
  padding: clamp(1.1rem, 2.2vw, 1.5rem);
  border: 1px solid var(--border-color);
  border-radius: 14px;
  background: var(--surface);
}

.legal-heading {
  margin: 0 0 0.7rem;
  font-family: var(--font-display);
  font-size: clamp(1.05rem, 1.7vw, 1.2rem);
  font-weight: 700;
  line-height: 1.35;
  color: var(--page-text);
}

.legal-paragraph {
  margin: 0.55rem 0 0;
  font-size: 0.95rem;
  line-height: 1.72;
  color: var(--page-text-muted);
}

.legal-paragraph:first-of-type {
  margin-top: 0;
}

.legal-address {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.75rem;
  padding: 0.8rem 1rem;
  font-style: normal;
  font-size: 0.94rem;
  line-height: 1.55;
  color: var(--page-text);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  background: var(--surface-muted);
}

.legal-address-line:first-child {
  font-weight: 600;
}

.legal-list {
  margin: 0.7rem 0 0;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.legal-list-item {
  font-size: 0.93rem;
  line-height: 1.65;
  color: var(--page-text-muted);
}

.legal-definitions {
  margin: 0.85rem 0 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.legal-definition-row {
  display: grid;
  grid-template-columns: minmax(140px, 200px) minmax(0, 1fr);
  gap: 0.35rem 1rem;
  padding: 0.7rem 0.9rem;
  border: 1px solid var(--border-color);
  border-radius: 10px;
  background: var(--surface-muted);
}

.legal-term {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--page-text);
}

.legal-value {
  margin: 0;
  font-size: 0.92rem;
  line-height: 1.6;
  color: var(--page-text-muted);
  overflow-wrap: anywhere;
}

.legal-link {
  color: var(--primary);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.legal-link:hover {
  color: var(--primary-strong);
}

.legal-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-top: 0.85rem;
}

.legal-ext-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.75rem;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--primary);
  background: var(--primary-muted);
  border: 1px solid var(--primary-border);
  border-radius: 8px;
  text-decoration: none;
  transition: background 0.15s ease;
}

.legal-ext-link:hover {
  background: color-mix(in srgb, var(--primary) 14%, transparent);
}

.legal-meta-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--border-color);
}

.legal-updated {
  margin: 0;
  font-size: 0.82rem;
  color: var(--page-text-muted);
}

.legal-cross-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.legal-cross-link {
  padding: 0.25rem 0.55rem;
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--page-text-muted);
  text-decoration: none;
  border-radius: 6px;
  transition:
    color 0.15s ease,
    background 0.15s ease;
}

.legal-cross-link:hover {
  color: var(--primary);
  background: var(--chip-bg);
}

.legal-cross-link.active {
  color: var(--primary);
  background: var(--primary-muted);
}

@media (width <= 640px) {
  .legal-definition-row {
    grid-template-columns: 1fr;
  }
}

@media print {
  .legal-notice,
  .legal-cross-nav {
    display: none;
  }

  .legal-section,
  .legal-address,
  .legal-definition-row {
    background: none;
    border-color: #d6d6d6;
  }

  .legal-heading,
  .legal-address,
  .legal-term {
    color: black;
  }

  .legal-paragraph,
  .legal-list-item,
  .legal-value,
  .legal-updated {
    color: #333;
  }
}
</style>
