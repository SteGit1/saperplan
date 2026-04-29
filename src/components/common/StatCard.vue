<template>
  <v-card class="saper-section pa-4">
    <div class="d-flex align-start justify-space-between ga-3">
      <div>
        <div class="text-body-2 muted-text">{{ label }}</div>
        <div class="text-h5 font-weight-bold mt-1">{{ value }}</div>
        <div v-if="caption" class="text-caption muted-text mt-1">{{ caption }}</div>
      </div>
      <v-avatar :color="color" variant="tonal" rounded="lg">
        <v-icon :icon="icon" />
      </v-avatar>
    </div>
  </v-card>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string;
    value: string | number;
    caption?: string;
    icon?: string;
    color?: string;
  }>(),
  {
    icon: 'mdi-chart-box-outline',
    color: 'primary',
  },
);
</script>
