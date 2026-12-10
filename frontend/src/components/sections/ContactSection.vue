<script setup lang="ts">
import { useI18n } from "vue-i18n";

import AppIcon from "@/components/ui/AppIcon.vue";
import { useLocalizedPath } from "@/composables/useLocalizedPath";
import type { ContactLink, ProfileInfo } from "@/types/site";

const props = withDefaults(
  defineProps<{
    profile: ProfileInfo;
    links: ContactLink[];
    showHeading?: boolean;
    showLinksPanel?: boolean;
  }>(),
  {
    showHeading: true,
    showLinksPanel: true,
  },
);

const { t } = useI18n({ useScope: "global" });
const { localizedPath } = useLocalizedPath();

const isExternalLink = (href?: string): boolean => {
  return Boolean(href && /^https?:\/\//i.test(href));
};
</script>

<template>
  <section id="contact" class="section-block section-anchor">
    <div class="app-container">
      <div class="contact-shell">
        <div class="contact-main">
          <template v-if="props.showHeading">
            <p class="kicker">{{ t("contact.kicker") }}</p>
            <h2 class="contact-title">{{ t("contact.heading") }}</h2>
            <p class="contact-copy">{{ t("contact.copy") }}</p>
          </template>
          <template v-else>
            <p class="contact-copy inline-copy">{{ t("contact.copy") }}</p>
          </template>

          <div class="contact-actions">
            <a :href="`mailto:${profile.email}`" class="primary-cta">
              <AppIcon icon="mdi-email-outline" size="18" />
              {{ t("contact.primaryCta") }}
            </a>
            <RouterLink :to="localizedPath('/cv')" class="secondary-cta">
              <AppIcon icon="mdi-file-account-outline" size="18" />
              {{ t("contact.secondaryCta") }}
            </RouterLink>
          </div>
        </div>

        <div v-if="props.showLinksPanel" class="links-panel">
          <a
            v-for="link in links"
            :key="link.label"
            :href="link.href"
            :target="isExternalLink(link.href) ? '_blank' : undefined"
            :rel="isExternalLink(link.href) ? 'noopener noreferrer' : undefined"
            class="link-item"
          >
            <div class="link-icon">
              <AppIcon :icon="link.icon" size="20" />
            </div>
            <div class="link-content">
              <span class="link-label">{{ link.label }}</span>
              <span class="link-sublabel">{{
                link.href ? link.sublabel : t("contact.comingSoon")
              }}</span>
            </div>
            <AppIcon
              :icon="
                link.href
                  ? isExternalLink(link.href)
                    ? 'mdi-arrow-top-right'
                    : 'mdi-arrow-right'
                  : 'mdi-clock-outline'
              "
              size="16"
              class="link-arrow"
            />
          </a>
        </div>

        <div v-else class="links-panel direct-details-panel">
          <a :href="`mailto:${profile.email}`" class="link-item">
            <div class="link-icon">
              <AppIcon icon="mdi-email-outline" size="20" />
            </div>
            <div class="link-content">
              <span class="link-label">{{ t("contact.emailLabel") }}</span>
              <span class="link-sublabel direct-email">{{ profile.email }}</span>
            </div>
            <AppIcon icon="mdi-arrow-right" size="16" class="link-arrow" />
          </a>

          <div class="link-item static-item">
            <div class="link-icon">
              <AppIcon icon="mdi-map-marker-outline" size="20" />
            </div>
            <div class="link-content">
              <span class="link-label">{{ t("contact.locationLabel") }}</span>
              <span class="link-sublabel">{{ profile.location }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-shell {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(280px, 0.85fr);
  gap: 1rem;
  padding: clamp(1.2rem, 2.5vw, 1.8rem);
  background: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: 18px;
}

.kicker {
  margin: 0;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--primary);
}

.contact-title {
  margin: 0.45rem 0 0;
  font-size: clamp(1.8rem, 3.2vw, 2.5rem);
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--page-text);
}

.contact-copy {
  margin: 0.8rem 0 0;
  max-width: 58ch;
  font-size: 0.96rem;
  line-height: 1.7;
  color: var(--page-text-muted);
}

.inline-copy {
  margin-top: 0;
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.25rem;
}

.primary-cta,
.secondary-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.1rem;
  border-radius: 10px;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
}

.primary-cta {
  color: #ffffff;
  background: var(--btn-primary-bg);
}

.primary-cta:hover {
  background: var(--btn-primary-hover);
}

.secondary-cta {
  color: var(--page-text);
  border: 1px solid var(--border-color);
  background: var(--chip-bg);
}

.links-panel {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.85rem;
  border: 1px solid var(--border-color);
  border-radius: 14px;
  background: var(--surface-muted);
}

.link-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  border-radius: 10px;
  text-decoration: none;
}

.link-item:hover {
  background: var(--chip-bg);
}

.static-item:hover {
  background: transparent;
}

.direct-details-panel {
  justify-content: center;
}

.direct-email {
  color: var(--primary);
  font-weight: 600;
}

.link-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: var(--chip-bg);
  color: var(--page-text-muted);
}

.link-content {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}

.link-label {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--page-text);
}

.link-sublabel,
.link-arrow {
  font-size: 0.78rem;
  color: var(--page-text-muted);
}

@media (width <= 920px) {
  .contact-shell {
    grid-template-columns: 1fr;
  }
}
</style>
