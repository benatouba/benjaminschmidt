<script setup lang="ts">
import { useI18n } from "vue-i18n";

import PageSectionShell from "@/components/layout/PageSectionShell.vue";
import LegalDocumentSection from "@/components/sections/LegalDocumentSection.vue";
import { useLegalDocument } from "@/composables/useLegalDocument";

const { t } = useI18n({ useScope: "global" });
const document = useLegalDocument("impressum");
</script>

<template>
  <PageSectionShell
    :title="t('pages.impressum.title')"
    :kicker="t('pages.impressum.kicker')"
    :copy="t('pages.impressum.copy')"
  >
    <LegalDocumentSection :document="document" active-page="impressum" />
  </PageSectionShell>
</template>
