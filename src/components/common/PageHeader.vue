<template>
  <div class="d-flex flex-column flex-md-row align-md-center justify-space-between ga-4">
    <div>
      <div class="text-overline text-primary font-weight-bold">{{ eyebrow }}</div>
      <h1 class="text-h4 font-weight-bold mb-1">{{ title }}</h1>
      <p v-if="subtitle" class="text-body-1 muted-text mb-0">{{ subtitle }}</p>
    </div>
    <div v-if="$slots.actions" class="d-flex flex-wrap ga-2">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string;
    subtitle?: string;
    eyebrow?: string;
  }>(),
  {
    eyebrow: 'SAPER',
  },
);
</script>
