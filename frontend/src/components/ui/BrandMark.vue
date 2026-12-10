<script setup lang="ts">
import { useId } from "vue";

withDefaults(
  defineProps<{
    size?: number | string;
  }>(),
  {
    size: 34,
  },
);

const clipId = `brand-mark-clip-${useId()}`;
</script>

<template>
  <svg
    class="brand-mark"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    :width="size"
    :height="size"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <clipPath :id="clipId">
        <rect x="3" y="3" width="58" height="58" rx="12" />
      </clipPath>
    </defs>
    <rect class="brand-mark__badge" x="2" y="2" width="60" height="60" rx="14" stroke-width="2.5" />
    <g :clip-path="`url(#${clipId})`" fill="none" stroke-linecap="round">
      <path
        class="brand-mark__isobar-cool"
        d="M-2 17C15 9 32 9 49 14C56 16 61 14 66 10"
        stroke-width="1.6"
        opacity="0.26"
      />
      <path
        class="brand-mark__isobar-cool"
        d="M-2 48C15 41 33 46 51 40C58 38 62 35 66 31"
        stroke-width="1.4"
        opacity="0.2"
      />
      <path class="brand-mark__isobar-warm" d="M9 53C22 48.5 36 53 55 47.5" stroke-width="2.6" />
    </g>
    <path
      class="brand-mark__monogram"
      fill-rule="evenodd"
      d="M11 14H22.8C27.8 14 30.6 16.6 30.6 20.6C30.6 23.6 28.8 25.9 25.9 26.8C29.6 27.7 31.8 30.4 31.8 34.4C31.8 39.4 28.1 43.2 22.6 43.2H11V39.9H13.6V17.3H11V14ZM19 18.2V25.2H22.4C24.5 25.2 25.8 24 25.8 21.7C25.8 19.4 24.5 18.2 22.4 18.2H19ZM19 29.2V39H22.6C25.1 39 26.6 37.5 26.6 34.1C26.6 30.8 25.1 29.2 22.6 29.2H19Z"
    />
    <path
      class="brand-mark__monogram"
      d="M51 17.5C49.2 15 46.7 13.7 43.4 13.7C38.2 13.7 35 16.8 35 21.2C35 25.5 37.8 27.8 42.9 29.2C46.4 30.2 47.6 31.5 47.6 34C47.6 36.7 45.8 38.6 42.9 38.6C40.1 38.6 37.9 37.4 36.2 35.3L33.5 39.2C35.8 42.1 39.1 43.8 43.2 43.8C49.1 43.8 52.8 40.2 52.8 34.7C52.8 29.8 49.9 27.1 44.6 25.6C41.2 24.6 40 23.4 40 21.2C40 19 41.5 17.6 43.8 17.6C45.9 17.6 47.5 18.6 48.8 20.3L51 17.5Z"
    />
  </svg>
</template>

<style scoped>
.brand-mark {
  display: block;
  flex-shrink: 0;
}

.brand-mark__badge {
  fill: var(--surface);
  stroke: var(--primary);
  transition:
    fill 0.2s ease,
    stroke 0.2s ease;
}

.brand-mark__isobar-cool {
  stroke: var(--primary);
  transition: stroke 0.2s ease;
}

.brand-mark__isobar-warm {
  stroke: var(--accent);
  transition: stroke 0.2s ease;
}

.brand-mark__monogram {
  fill: var(--primary);
  transition: fill 0.2s ease;
}
</style>
