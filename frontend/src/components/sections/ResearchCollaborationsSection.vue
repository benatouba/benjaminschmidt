<script setup lang="ts">
import { useI18n } from "vue-i18n";

import AppIcon from "@/components/ui/AppIcon.vue";

import type { ResearchCollaboration } from "@/types/site";

defineProps<{
  collaborations: ResearchCollaboration[];
}>();

const { t } = useI18n({ useScope: "global" });
</script>

<template>
  <section id="research-collaborations" class="section-block section-anchor">
    <div class="app-container">
      <div class="section-heading reveal-up" style="--delay: 40ms">
        <p class="kicker">{{ t("collaborations.kicker") }}</p>
        <h2>{{ t("collaborations.heading") }}</h2>
        <p class="section-copy">{{ t("collaborations.copy") }}</p>
      </div>

      <div class="collaborations-grid reveal-up" style="--delay: 120ms">
        <article
          v-for="collaboration in collaborations"
          :key="collaboration.name"
          class="collaboration-card"
        >
          <h3 class="collaboration-name">
            <a
              v-if="collaboration.url"
              :href="collaboration.url"
              target="_blank"
              rel="noopener noreferrer"
              class="collaboration-link"
            >
              {{ collaboration.name }}
              <AppIcon icon="mdi-arrow-top-right" size="15" />
            </a>
            <template v-else>{{ collaboration.name }}</template>
          </h3>
          <p class="collaboration-note">{{ collaboration.note }}</p>
        </article>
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
  max-width: 66ch;
  font-size: 0.96rem;
  line-height: 1.7;
  color: var(--page-text-muted);
}

.collaborations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
  gap: 0.85rem;
}

.collaboration-card {
  padding: 1rem;
  border: 1px solid var(--border-color);
  border-radius: 14px;
  background: var(--surface);
}

.collaboration-name {
  margin: 0;
  font-size: 0.96rem;
  font-weight: 600;
  color: var(--page-text);
}

.collaboration-link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: var(--primary);
  text-decoration: none;
}

.collaboration-link:hover {
  text-decoration: underline;
}

.collaboration-note {
  margin: 0.35rem 0 0;
  font-size: 0.84rem;
  line-height: 1.6;
  color: var(--page-text-muted);
}
</style>
