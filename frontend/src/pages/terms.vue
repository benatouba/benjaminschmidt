<script setup lang="ts">
import { useI18n } from "vue-i18n";

import PageSectionShell from "@/components/layout/PageSectionShell.vue";
import LegalDocumentSection from "@/components/sections/LegalDocumentSection.vue";
import { useLegalDocument } from "@/composables/useLegalDocument";

const { t } = useI18n({ useScope: "global" });
const document = useLegalDocument("terms");
</script>

<template>
  <PageSectionShell
    :title="t('pages.terms.title')"
    :kicker="t('pages.terms.kicker')"
    :copy="t('pages.terms.copy')"
  >
    <LegalDocumentSection :document="document" active-page="terms" />
  </PageSectionShell>
</template>
