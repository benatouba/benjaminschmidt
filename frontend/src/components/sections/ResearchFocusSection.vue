<script setup lang="ts">
import { useI18n } from "vue-i18n";

import AppIcon from "@/components/ui/AppIcon.vue";
import { useLocalizedPath } from "@/composables/useLocalizedPath";

import type { CareerStage, ResearchFocusPillar, ResearchProject } from "@/types/site";

defineProps<{
  pillars: ResearchFocusPillar[];
  spotlightProject?: ResearchProject;
  leadAppointment?: CareerStage;
}>();

const { t } = useI18n({ useScope: "global" });
const { localizedPath } = useLocalizedPath();
</script>

<template>
  <section id="research-focus" class="section-block section-anchor">
    <div class="app-container">
      <div class="section-heading">
        <p class="kicker">{{ t("researchFocus.kicker") }}</p>
        <h2>{{ t("researchFocus.heading") }}</h2>
        <p class="section-copy">{{ t("researchFocus.copy") }}</p>
      </div>

      <article v-if="spotlightProject && leadAppointment" class="spotlight-card">
        <div class="spotlight-header">
          <div>
            <p class="spotlight-kicker">{{ t("hero.btuSpotlightKicker") }}</p>
            <h3 class="spotlight-title">{{ spotlightProject.name }}</h3>
            <p class="spotlight-institution">
              {{ leadAppointment.title }} · {{ leadAppointment.institution }}
            </p>
          </div>
          <span class="spotlight-period">{{ leadAppointment.period }}</span>
        </div>

        <p class="spotlight-summary">{{ spotlightProject.summary }}</p>

        <div class="spotlight-footer">
          <a
            v-if="leadAppointment.institutionUrl"
            :href="leadAppointment.institutionUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="spotlight-link"
          >
            {{ t("hero.btuSpotlightCta") }}
            <AppIcon icon="mdi-arrow-top-right" size="15" />
          </a>

          <RouterLink :to="localizedPath('/projects')" class="spotlight-secondary-link">
            {{ t("hero.btuSpotlightProjectCta") }}
            <AppIcon icon="mdi-arrow-right" size="15" />
          </RouterLink>
        </div>
      </article>

      <div class="pillars-grid">
        <article v-for="pillar in pillars" :key="pillar.title" class="focus-pillar">
          <div class="card-icon">
            <AppIcon :icon="pillar.icon" size="21" />
          </div>
          <h3 class="pillar-title">{{ pillar.title }}</h3>
          <p class="pillar-description">{{ pillar.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kicker,
.spotlight-kicker {
  margin: 0;
  font-size: 0.74rem;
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

.spotlight-card {
  margin-bottom: 1.25rem;
  padding: clamp(1.2rem, 2.5vw, 1.65rem);
  background: var(--surface);
  border: 1px solid var(--primary-border);
  border-left: 4px solid var(--primary);
  border-radius: 14px;
}

.spotlight-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.75rem 1rem;
}

.spotlight-title {
  margin: 0.35rem 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.08rem, 1.7vw, 1.26rem);
  font-weight: 700;
  line-height: 1.32;
  color: var(--page-text);
}

.spotlight-institution {
  margin: 0.3rem 0 0;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--page-text-muted);
}

.spotlight-period {
  flex-shrink: 0;
  padding: 0.25rem 0.65rem;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--primary);
  background: var(--primary-muted);
  border: 1px solid var(--primary-border);
  border-radius: 999px;
}

.spotlight-summary {
  margin: 0.85rem 0 0;
  max-width: 76ch;
  font-size: 0.93rem;
  line-height: 1.7;
  color: var(--page-text-muted);
}

.spotlight-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.4rem;
  margin-top: 1rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--border-color);
}

.spotlight-link,
.spotlight-secondary-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.88rem;
  font-weight: 600;
  text-decoration: none;
}

.spotlight-link {
  color: var(--primary);
}

.spotlight-secondary-link {
  color: var(--page-text-muted);
}

.spotlight-link:hover,
.spotlight-secondary-link:hover {
  color: var(--primary-strong);
  text-decoration: underline;
}

.pillars-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.focus-pillar {
  display: flex;
  flex-direction: column;
  padding: 1.25rem;
  background: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: 14px;
}

.card-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--primary-muted);
  color: var(--primary);
}

.pillar-title {
  margin: 0.85rem 0 0;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--page-text);
}

.pillar-description {
  margin: 0.45rem 0 0;
  font-size: 0.89rem;
  line-height: 1.65;
  color: var(--page-text-muted);
}

@media (width <= 860px) {
  .pillars-grid {
    grid-template-columns: 1fr;
  }
}
</style>
