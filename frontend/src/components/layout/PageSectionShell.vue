<script setup lang="ts">
defineProps<{
  title?: string;
  kicker?: string;
  copy?: string;
}>();
</script>

<template>
  <section id="page-section-header" class="section-block section-anchor">
    <div class="app-container section-shell">
      <div class="section-heading">
        <p v-if="kicker" class="kicker">{{ kicker }}</p>
        <h1 class="page-title">{{ title }}</h1>
        <p v-if="copy" class="page-copy">{{ copy }}</p>
      </div>

      <div class="content-slot">
        <slot></slot>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-shell {
  padding-top: clamp(0.4rem, 1.5vw, 0.9rem);
  padding-bottom: clamp(1rem, 2.5vw, 2rem);
}

.section-heading {
  margin-bottom: 1.85rem;
  padding-bottom: 1.35rem;
  border-bottom: 1px solid var(--border-color);
}

.kicker {
  margin: 0;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--primary);
}

.page-title {
  margin: 0.35rem 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 3.2vw, 2.35rem);
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.2;
  color: var(--page-text);
}

.page-copy {
  margin: 0.75rem 0 0;
  max-width: 66ch;
  font-size: 0.98rem;
  line-height: 1.72;
  color: var(--page-text-muted);
}

.content-slot {
  min-height: min(50vh, 520px);
}

@media print {
  .section-heading {
    border-bottom-color: #d0d7de;
  }

  .content-slot {
    min-height: 0;
  }

  .kicker {
    color: #0d5c7f;
  }

  .page-title {
    color: #111111;
  }

  .page-copy {
    color: #333333;
  }
}
</style>
