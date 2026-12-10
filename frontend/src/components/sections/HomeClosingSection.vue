<script setup lang="ts">
import { useI18n } from "vue-i18n";

import AppIcon from "@/components/ui/AppIcon.vue";
import { useLocalizedPath } from "@/composables/useLocalizedPath";

import type { ProfileInfo } from "@/types/site";

defineProps<{
  profile: ProfileInfo;
}>();

const { t } = useI18n({ useScope: "global" });
const { localizedPath } = useLocalizedPath();
</script>

<template>
  <section id="consulting-contact" class="section-block section-anchor">
    <div class="app-container">
      <div class="closing-grid">
        <div class="consulting-callout">
          <div class="callout-badge">
            <AppIcon icon="mdi-briefcase-check-outline" size="18" />
            <span>{{ t("consulting.homeCalloutKicker") }}</span>
          </div>
          <h2 class="callout-heading">{{ t("consulting.homeCalloutHeading") }}</h2>
          <p class="callout-copy">{{ t("consulting.homeCalloutCopy") }}</p>
          <RouterLink :to="localizedPath('/consulting')" class="callout-link">
            {{ t("consulting.homeCalloutLink") }}
            <AppIcon icon="mdi-arrow-right" size="16" />
          </RouterLink>
        </div>

        <div class="contact-strip">
          <p class="kicker">{{ t("contact.kicker") }}</p>
          <h2 class="contact-heading">{{ t("contact.heading") }}</h2>
          <p class="contact-copy">{{ t("contact.copy") }}</p>

          <div class="contact-meta">
            <a :href="`mailto:${profile.email}`" class="contact-email">
              <AppIcon icon="mdi-email-outline" size="16" />
              <span>{{ profile.email }}</span>
            </a>
            <span class="contact-location">
              <AppIcon icon="mdi-map-marker-outline" size="16" />
              <span>{{ profile.location }}</span>
            </span>
          </div>

          <div class="contact-actions">
            <a :href="`mailto:${profile.email}`" class="btn btn--primary">
              <AppIcon icon="mdi-email-outline" size="17" />
              {{ t("contact.primaryCta") }}
            </a>
            <RouterLink :to="localizedPath('/contact')" class="btn btn--outlined">
              {{ t("nav.contact") }}
              <AppIcon icon="mdi-arrow-right" size="15" />
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.closing-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  gap: 1.15rem;
  align-items: stretch;
}

.consulting-callout,
.contact-strip {
  display: flex;
  flex-direction: column;
  padding: clamp(1.3rem, 2.5vw, 1.75rem);
  border-radius: 16px;
  border: 1px solid var(--border-color);
  background: var(--surface);
}

.consulting-callout {
  border-color: var(--accent-border);
  background: linear-gradient(180deg, var(--accent-muted) 0%, var(--surface) 44%);
}

.callout-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: var(--accent);
}

.kicker {
  margin: 0;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--primary);
}

.callout-heading,
.contact-heading {
  margin: 0.45rem 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.2rem, 2vw, 1.48rem);
  font-weight: 700;
  line-height: 1.28;
  letter-spacing: -0.01em;
  color: var(--page-text);
}

.callout-copy,
.contact-copy {
  margin: 0.7rem 0 0;
  font-size: 0.93rem;
  line-height: 1.68;
  color: var(--page-text-muted);
}

.callout-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: auto;
  padding-top: 1.2rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
}

.callout-link:hover {
  text-decoration: underline;
}

.contact-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem 1.15rem;
  margin-top: 1rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--border-color);
  font-size: 0.86rem;
}

.contact-email,
.contact-location {
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
}

.contact-email {
  font-weight: 600;
  color: var(--primary);
  text-decoration: none;
}

.contact-email:hover {
  text-decoration: underline;
}

.contact-location {
  color: var(--page-text-muted);
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-top: 1.1rem;
}

@media (width <= 840px) {
  .closing-grid {
    grid-template-columns: 1fr;
  }
}
</style>
