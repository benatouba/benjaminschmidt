<script setup lang="ts">
import { useI18n } from "vue-i18n";

import AppIcon from "@/components/ui/AppIcon.vue";

import type { ConsultingClient, ConsultingOffering, ConsultingShowcase } from "@/types/site";

defineProps<{
  offerings: ConsultingOffering[];
  showcase: ConsultingShowcase;
  clients: ConsultingClient[];
  contactEmail: string;
}>();

const { t } = useI18n({ useScope: "global" });
</script>

<template>
  <div id="consulting" class="consulting-stack">
    <section id="consulting-offerings" class="consulting-subsection">
      <div class="section-heading reveal-up" style="--delay: 40ms">
        <p class="kicker">{{ t("consulting.offeringsKicker") }}</p>
        <h2>{{ t("consulting.offeringsHeading") }}</h2>
        <p class="section-copy">{{ t("consulting.offeringsCopy") }}</p>
      </div>

      <div class="offerings-grid">
        <article
          v-for="(offering, index) in offerings"
          :key="offering.title"
          class="offering-card reveal-up"
          :style="`--delay: ${100 + index * 70}ms`"
        >
          <div class="card-icon">
            <AppIcon :icon="offering.icon" size="22" />
          </div>
          <p class="offering-scope">{{ offering.scope }}</p>
          <h3 class="offering-title">{{ offering.title }}</h3>
          <p class="offering-description">{{ offering.description }}</p>
        </article>
      </div>
    </section>

    <section id="consulting-showcase" class="consulting-subsection">
      <div class="section-heading reveal-up" style="--delay: 40ms">
        <p class="kicker">{{ t("consulting.showcaseKicker") }}</p>
        <h2>{{ t("consulting.showcaseHeading") }}</h2>
        <p class="section-copy">{{ t("consulting.showcaseCopy") }}</p>
      </div>

      <article class="showcase-card reveal-up" style="--delay: 120ms">
        <div class="showcase-top">
          <div>
            <p class="showcase-timeframe">{{ showcase.timeframe }}</p>
            <h3 class="showcase-title">{{ showcase.name }}</h3>
            <p class="showcase-role">{{ showcase.role }}</p>
          </div>
          <span class="status-badge">{{ t("projects.status.Active") }}</span>
        </div>

        <p class="showcase-summary">{{ showcase.summary }}</p>

        <div v-if="showcase.stack.length" class="stack-badges-wrap">
          <span v-for="item in showcase.stack" :key="item" class="stack-chip">
            {{ item }}
          </span>
        </div>

        <div class="outcomes-panel">
          <p class="outcomes-label">{{ t("consulting.showcaseOutcomes") }}</p>
          <ul class="outcomes-list">
            <li v-for="outcome in showcase.outcomes" :key="outcome">
              {{ outcome }}
            </li>
          </ul>
        </div>

        <a
          v-if="showcase.link"
          :href="showcase.link"
          target="_blank"
          rel="noopener noreferrer"
          class="showcase-link"
        >
          {{ t("consulting.showcaseVisit") }}
          <AppIcon icon="mdi-arrow-top-right" size="16" />
        </a>
      </article>
    </section>

    <section id="consulting-clients" class="consulting-subsection">
      <div class="section-heading reveal-up" style="--delay: 40ms">
        <p class="kicker">{{ t("consulting.clientsKicker") }}</p>
        <h2>{{ t("consulting.clientsHeading") }}</h2>
        <p class="section-copy">{{ t("consulting.clientsCopy") }}</p>
      </div>

      <div class="clients-grid reveal-up" style="--delay: 120ms">
        <article v-for="client in clients" :key="client.name" class="client-card">
          <h3 class="client-name">
            <a
              v-if="client.url"
              :href="client.url"
              target="_blank"
              rel="noopener noreferrer"
              class="client-link"
            >
              {{ client.name }}
              <AppIcon icon="mdi-arrow-top-right" size="15" />
            </a>
            <template v-else>{{ client.name }}</template>
          </h3>
          <p class="client-note">{{ client.note }}</p>
        </article>
      </div>
    </section>

    <section id="consulting-cta" class="consulting-subsection">
      <div class="cta-card reveal-up" style="--delay: 80ms">
        <div class="cta-copy-block">
          <p class="kicker">{{ t("consulting.ctaKicker") }}</p>
          <h2 class="cta-heading">{{ t("consulting.ctaHeading") }}</h2>
          <p class="section-copy">{{ t("consulting.ctaCopy") }}</p>
          <p class="cta-non-binding">{{ t("consulting.ctaNonBinding") }}</p>
        </div>

        <div class="cta-actions">
          <a :href="`mailto:${contactEmail}`" class="btn btn--primary">
            <AppIcon icon="mdi-email-outline" size="18" />
            {{ t("consulting.ctaButton") }}
          </a>
          <span class="cta-email-label">{{ contactEmail }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.consulting-stack {
  display: flex;
  flex-direction: column;
  gap: clamp(2rem, 4vw, 3rem);
}

.kicker {
  margin: 0;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--primary);
}

.section-copy {
  margin: 0.55rem 0 0;
  max-width: 70ch;
  font-size: 0.96rem;
  line-height: 1.7;
  color: var(--page-text-muted);
}

.offerings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  gap: 1rem;
}

.offering-card,
.showcase-card,
.client-card,
.cta-card {
  padding: 1.25rem;
  border: 1px solid var(--border-color);
  border-radius: 14px;
  background: var(--surface);
}

.card-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: var(--primary-muted);
  color: var(--primary);
}

.offering-scope {
  margin: 0.8rem 0 0;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
}

.offering-title {
  margin: 0.3rem 0 0;
  font-size: 1.04rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--page-text);
}

.offering-description {
  margin: 0.5rem 0 0;
  font-size: 0.89rem;
  line-height: 1.65;
  color: var(--page-text-muted);
}

.showcase-card {
  display: flex;
  flex-direction: column;
  padding: 1.4rem;
}

.showcase-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.9rem;
}

.showcase-timeframe {
  margin: 0;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--primary);
}

.showcase-title {
  margin: 0.35rem 0 0;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--page-text);
}

.showcase-role {
  margin: 0.3rem 0 0;
  font-size: 0.86rem;
  color: var(--page-text-muted);
}

.status-badge {
  flex-shrink: 0;
  padding: 0.24rem 0.55rem;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--primary);
  background: var(--primary-muted);
  border-radius: 999px;
}

.showcase-summary {
  margin: 0.85rem 0 0;
  max-width: 74ch;
  font-size: 0.92rem;
  line-height: 1.7;
  color: var(--page-text-muted);
}

.stack-badges-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.9rem;
}

.stack-chip {
  display: inline-flex;
  align-items: center;
  padding: 0.24rem 0.55rem;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--page-text-muted);
  background: var(--chip-bg);
  border: 1px solid var(--border-color);
  border-radius: 999px;
}

.outcomes-panel {
  margin-top: 1rem;
  padding: 0.95rem 1rem;
  border-radius: 12px;
  background: var(--surface-muted);
  border: 1px solid var(--border-color);
}

.outcomes-label {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--primary);
}

.outcomes-list {
  margin: 0.6rem 0 0;
  padding: 0 0 0 1.1rem;
  font-size: 0.86rem;
  line-height: 1.7;
  color: var(--page-text-muted);
}

.showcase-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 1rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--primary);
  text-decoration: none;
}

.showcase-link:hover {
  text-decoration: underline;
}

.clients-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  gap: 1rem;
}

.client-name {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--page-text);
}

.client-link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: var(--primary);
  text-decoration: none;
}

.client-link:hover {
  text-decoration: underline;
}

.client-note {
  margin: 0.45rem 0 0;
  font-size: 0.88rem;
  line-height: 1.65;
  color: var(--page-text-muted);
}

.cta-card {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1.25rem;
  padding: 1.5rem;
  background: var(--surface-muted);
}

.cta-copy-block {
  max-width: 62ch;
}

.cta-heading {
  margin: 0.3rem 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.3rem, 2.2vw, 1.65rem);
  font-weight: 700;
  line-height: 1.3;
  color: var(--page-text);
}

.cta-non-binding {
  margin: 0.7rem 0 0;
  font-size: 0.82rem;
  line-height: 1.6;
  color: var(--page-text-muted);
}

.cta-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.45rem;
}

.cta-email-label {
  font-size: 0.82rem;
  color: var(--page-text-muted);
}
</style>
