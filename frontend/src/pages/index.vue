<script setup lang="ts">
import HeroSection from "@/components/sections/HeroSection.vue";
import HomeClosingSection from "@/components/sections/HomeClosingSection.vue";
import ProjectsSection from "@/components/sections/ProjectsSection.vue";
import PublicationHighlightsSection from "@/components/sections/PublicationHighlightsSection.vue";
import ResearchFocusSection from "@/components/sections/ResearchFocusSection.vue";
import { useSiteContent } from "@/composables/useSiteContent";

const content = useSiteContent();
</script>

<template>
  <HeroSection :profile="content.profile" />
  <div class="section-block--alt">
    <ResearchFocusSection
      :pillars="content.researchFocus"
      :spotlight-project="content.projects[0]"
      :lead-appointment="content.careerStages[0]"
    />
  </div>
  <PublicationHighlightsSection :summaries="content.publicationSummaries.slice(0, 4)" />
  <div class="section-block--alt">
    <ProjectsSection :projects="content.projects.slice(0, 4)" show-view-all />
  </div>
  <HomeClosingSection :profile="content.profile" />
</template>
