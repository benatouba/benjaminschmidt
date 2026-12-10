<script setup lang="ts">
import { useI18n } from "vue-i18n";

import PageSectionShell from "@/components/layout/PageSectionShell.vue";
import LegalDocumentSection from "@/components/sections/LegalDocumentSection.vue";
import { useLegalDocument } from "@/composables/useLegalDocument";

const { t } = useI18n({ useScope: "global" });
const document = useLegalDocument("privacy");
</script>

<template>
  <PageSectionShell
    :title="t('pages.privacy.title')"
    :kicker="t('pages.privacy.kicker')"
    :copy="t('pages.privacy.copy')"
  >
    <LegalDocumentSection :document="document" active-page="privacy" />
  </PageSectionShell>
</template>
