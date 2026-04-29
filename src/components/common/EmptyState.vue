<template>
  <div class="text-center py-10 px-4">
    <v-avatar color="primary" variant="tonal" size="56" class="mb-3">
      <v-icon :icon="icon" size="30" />
    </v-avatar>
    <div class="text-subtitle-1 font-weight-bold">{{ title }}</div>
    <div class="text-body-2 muted-text mt-1">{{ text }}</div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string;
    text: string;
    icon?: string;
  }>(),
  {
    icon: 'mdi-information-outline',
  },
);
</script>
