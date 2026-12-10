<script setup lang="ts">
import { useI18n } from "vue-i18n";

import AppIcon from "@/components/ui/AppIcon.vue";
import { useLocalizedPath } from "@/composables/useLocalizedPath";
import type { CareerStage } from "@/types/site";

const props = withDefaults(
  defineProps<{
    stages: CareerStage[];
    showHeading?: boolean;
    showViewAll?: boolean;
  }>(),
  {
    showHeading: true,
    showViewAll: false,
  },
);

const { t } = useI18n({ useScope: "global" });
const { localizedPath } = useLocalizedPath();
</script>

<template>
  <section id="career" class="section-block section-anchor">
    <div class="app-container">
      <div v-if="props.showHeading" class="section-heading reveal-up" style="--delay: 40ms">
        <p class="kicker">{{ t("career.kicker") }}</p>
        <h2>{{ t("career.heading") }}</h2>
        <p class="section-copy">{{ t("career.copy") }}</p>
      </div>

      <div class="timeline reveal-up" style="--delay: 120ms">
        <article
          v-for="(stage, index) in stages"
          :key="`${stage.period}-${stage.title}`"
          class="timeline-card"
        >
          <div class="timeline-top">
            <div>
              <p class="period">{{ stage.period }}</p>
              <h3 class="card-title">{{ stage.title }}</h3>
              <p class="card-institution">
                <a
                  v-if="stage.institutionUrl"
                  :href="stage.institutionUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="institution-link"
                >
                  {{ stage.institution }}
                </a>
                <template v-else>{{ stage.institution }}</template>
              </p>
            </div>
            <div class="card-marker">
              <AppIcon
                :icon="index === 0 ? 'mdi-star-four-points' : 'mdi-briefcase-outline'"
                size="16"
              />
            </div>
          </div>

          <p class="card-description">{{ stage.description }}</p>

          <ul class="focus-list">
            <li v-for="focus in stage.focusAreas" :key="focus">{{ focus }}</li>
          </ul>
        </article>
      </div>

      <div v-if="props.showViewAll" class="section-footer reveal-up" style="--delay: 260ms">
        <RouterLink :to="localizedPath('/career')" class="section-link">
          {{ t("career.viewAll") }}
          <AppIcon icon="mdi-arrow-right" size="16" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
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
  max-width: 68ch;
  font-size: 0.96rem;
  line-height: 1.7;
  color: var(--page-text-muted);
}

.timeline {
  display: grid;
  gap: 1rem;
}

.timeline-card {
  padding: 1.15rem 1.2rem;
  border: 1px solid var(--border-color);
  border-radius: 14px;
  background: var(--surface);
}

.timeline-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.8rem;
}

.period {
  margin: 0;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--primary);
}

.card-title {
  margin: 0.35rem 0 0;
  font-size: 1.05rem;
  font-weight: 650;
  color: var(--page-text);
}

.card-institution {
  margin: 0.22rem 0 0;
  font-size: 0.86rem;
  color: var(--page-text-muted);
}

.institution-link {
  color: var(--primary);
  text-decoration: none;
}

.institution-link:hover {
  text-decoration: underline;
}

.card-marker {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--primary-muted);
  color: var(--primary);
}

.card-description {
  margin: 0.7rem 0 0;
  font-size: 0.9rem;
  line-height: 1.65;
  color: var(--page-text-muted);
}

.focus-list {
  margin: 0.8rem 0 0;
  padding: 0 0 0 1.05rem;
  font-size: 0.84rem;
  line-height: 1.7;
  color: var(--page-text-muted);
}

.section-footer {
  display: flex;
  justify-content: flex-start;
  margin-top: 1rem;
}

.section-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--primary);
  text-decoration: none;
}
</style>
