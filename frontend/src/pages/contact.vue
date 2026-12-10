<script setup lang="ts">
import { useI18n } from "vue-i18n";

import PageSectionShell from "@/components/layout/PageSectionShell.vue";
import ContactSection from "@/components/sections/ContactSection.vue";
import ProfilesSection from "@/components/sections/ProfilesSection.vue";
import { useSiteContent } from "@/composables/useSiteContent";

const { t } = useI18n({ useScope: "global" });
const content = useSiteContent();
</script>

<template>
  <PageSectionShell
    :title="t('pages.contact.title')"
    :kicker="t('pages.contact.kicker')"
    :copy="t('pages.contact.copy')"
  >
    <ContactSection
      :profile="content.profile"
      :links="content.contactLinks"
      :show-heading="false"
      :show-links-panel="false"
    />
    <ProfilesSection :profiles="content.externalProfiles" show-heading />
  </PageSectionShell>
</template>

<style scoped>
:deep(#contact),
:deep(#profiles) {
  scroll-margin-top: 0;
}
</style>
