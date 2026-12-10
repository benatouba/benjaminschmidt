<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";

import AppIcon from "@/components/ui/AppIcon.vue";
import { useLocalizedPath } from "@/composables/useLocalizedPath";
import type { PublicationInsight } from "@/types/site";

const props = defineProps<{
  insight: PublicationInsight;
}>();

const { t } = useI18n({ useScope: "global" });
const { localizedPath } = useLocalizedPath();

const doiHref = computed(() =>
  props.insight.doi ? `https://doi.org/${props.insight.doi}` : undefined,
);
const publicationHref = computed(() => props.insight.link ?? doiHref.value);
const showDoiLink = computed(() =>
  Boolean(props.insight.link && doiHref.value && props.insight.link !== doiHref.value),
);
</script>

<template>
  <section id="publication-detail" class="section-block section-anchor">
    <div class="app-container">
      <div class="detail-hero reveal-up" style="--delay: 40ms">
        <RouterLink :to="localizedPath('/publications')" class="back-link">
          <AppIcon icon="mdi-arrow-left" size="16" />
          {{ t("publicationDetail.backToPublications") }}
        </RouterLink>
        <p class="detail-meta">
          <span>{{ insight.outlet }}</span>
          <span aria-hidden="true"> · </span>
          <time :datetime="insight.published">{{ insight.published }}</time>
        </p>
        <p v-if="insight.authors" class="detail-authors">
          {{ insight.authors }}
        </p>
        <div v-if="insight.doi" class="detail-badges">
          <span class="doi-badge">{{ t("publications.doi") }} {{ insight.doi }}</span>
        </div>
        <p class="detail-summary">{{ insight.summary }}</p>

        <div class="detail-links">
          <a
            v-if="publicationHref"
            :href="publicationHref"
            target="_blank"
            rel="noopener noreferrer"
            class="primary-link"
          >
            {{ t("publicationDetail.openSource") }}
          </a>
          <a
            v-if="showDoiLink && doiHref"
            :href="doiHref"
            target="_blank"
            rel="noopener noreferrer"
            class="secondary-link"
          >
            {{ t("publicationDetail.openDoi") }}
          </a>
        </div>
      </div>

      <div class="detail-grid">
        <article class="detail-card reveal-up" style="--delay: 100ms">
          <h2 class="card-kicker">{{ t("publicationDetail.mainFindings") }}</h2>
          <ul class="detail-list">
            <li v-for="finding in insight.findings" :key="finding">
              {{ finding }}
            </li>
          </ul>
        </article>

        <article class="detail-card reveal-up" style="--delay: 140ms">
          <h2 class="card-kicker">{{ t("publicationDetail.whyItMatters") }}</h2>
          <p class="detail-copy">{{ insight.whyItMatters }}</p>
        </article>

        <article class="detail-card reveal-up" style="--delay: 180ms">
          <h2 class="card-kicker">
            {{ t("publicationDetail.takeaway") }}
          </h2>
          <p class="detail-copy">{{ insight.takeaway }}</p>
        </article>
      </div>

      <div v-if="insight.metrics.length" class="metrics-card reveal-up" style="--delay: 220ms">
        <h2 class="card-kicker">{{ t("publicationDetail.keyMetrics") }}</h2>
        <div class="metrics-grid">
          <span v-for="metric in insight.metrics" :key="metric" class="metric-chip">{{
            metric
          }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.detail-hero,
.detail-card,
.metrics-card {
  padding: 1.2rem;
  border: 1px solid var(--border-color);
  border-radius: 14px;
  background: var(--surface);
}

.detail-meta,
.card-kicker {
  margin: 0;
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--primary);
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-bottom: 0.9rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--primary);
  text-decoration: none;
}

.detail-authors {
  margin: 0.55rem 0 0;
  font-size: 0.86rem;
  line-height: 1.6;
  color: var(--page-text-muted);
}

.detail-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 0.65rem;
}

.doi-badge {
  padding: 0.22rem 0.55rem;
  border-radius: 999px;
  font-size: 0.74rem;
  color: var(--page-text-muted);
  background: var(--chip-bg);
  border: 1px solid var(--border-color);
}

.detail-summary,
.detail-copy {
  margin: 0.7rem 0 0;
  font-size: 0.94rem;
  line-height: 1.75;
  color: var(--page-text-muted);
}

.detail-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1rem;
}

.primary-link,
.secondary-link {
  display: inline-flex;
  align-items: center;
  padding: 0.7rem 1rem;
  border-radius: 10px;
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 600;
}

.primary-link {
  color: #ffffff;
  background: var(--primary);
}

.secondary-link {
  color: var(--page-text);
  background: var(--chip-bg);
  border: 1px solid var(--border-color);
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.detail-list {
  margin: 0.7rem 0 0;
  padding: 0 0 0 1.1rem;
  font-size: 0.88rem;
  line-height: 1.75;
  color: var(--page-text-muted);
}

.metrics-card {
  margin-top: 1rem;
}

.metrics-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 0.8rem;
}

.metric-chip {
  display: inline-flex;
  align-items: center;
  padding: 0.45rem 0.75rem;
  border-radius: 999px;
  border: 1px solid var(--border-color);
  background: var(--chip-bg);
  color: var(--page-text);
  font-size: 0.82rem;
  font-weight: 600;
}

@media (width <= 920px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }
}
</style>
