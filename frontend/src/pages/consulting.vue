<script setup lang="ts">
import { useI18n } from "vue-i18n";

import PageSectionShell from "@/components/layout/PageSectionShell.vue";
import ConsultingSection from "@/components/sections/ConsultingSection.vue";
import { useSiteContent } from "@/composables/useSiteContent";

const { t } = useI18n({ useScope: "global" });
const content = useSiteContent();
</script>

<template>
  <PageSectionShell
    :title="t('pages.consulting.title')"
    :kicker="t('pages.consulting.kicker')"
    :copy="t('pages.consulting.copy')"
  >
    <ConsultingSection
      :offerings="content.consultingOfferings"
      :showcase="content.consultingShowcase"
      :clients="content.consultingClients"
      :contact-email="content.profile.email"
    />
  </PageSectionShell>
</template>
