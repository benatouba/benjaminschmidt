<script setup lang="ts">
import { useI18n } from "vue-i18n";

import PageSectionShell from "@/components/layout/PageSectionShell.vue";
import InfrastructureSection from "@/components/sections/InfrastructureSection.vue";
import ProjectsSection from "@/components/sections/ProjectsSection.vue";
import { useSiteContent } from "@/composables/useSiteContent";

const { t } = useI18n({ useScope: "global" });
const content = useSiteContent();
</script>

<template>
  <PageSectionShell
    :title="t('pages.projects.title')"
    :kicker="t('pages.projects.kicker')"
    :copy="t('pages.projects.copy')"
  >
    <ProjectsSection :projects="content.projects" :show-heading="false" />
    <InfrastructureSection :items="content.infrastructure" />
  </PageSectionShell>
</template>

<style scoped>
:deep(#projects),
:deep(#infrastructure) {
  scroll-margin-top: 0;
}

:deep(#infrastructure) {
  margin-top: clamp(1.5rem, 3vw, 2.5rem);
  padding-top: clamp(1.5rem, 3vw, 2.5rem);
  border-top: 1px solid var(--border-color);
}
</style>
