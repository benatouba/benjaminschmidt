<script setup lang="ts">
import CvSection from "@/components/sections/CvSection.vue";
import { useSiteContent } from "@/composables/useSiteContent";

const content = useSiteContent();
</script>

<template>
  <CvSection
    :profile="content.profile"
    :highlights="content.impactHighlights"
    :appointments="content.careerStages"
    :education="content.education"
    :honors="content.honors"
    :certifications="content.certifications"
    :skill-groups="content.skillGroups"
    :collaborations="content.researchCollaborations"
  />
</template>

<style scoped>
:deep(#cv) {
  scroll-margin-top: 0;
}
</style>
