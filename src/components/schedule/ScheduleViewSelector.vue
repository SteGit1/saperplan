<template>
  <v-btn-toggle
    :model-value="modelValue"
    mandatory
    color="primary"
    density="comfortable"
    variant="outlined"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <v-btn value="group" prepend-icon="mdi-account-group-outline">Группа</v-btn>
    <v-btn value="teacher" prepend-icon="mdi-human-male-board">Учитель</v-btn>
    <v-btn value="room" prepend-icon="mdi-door-open">Аудитория</v-btn>
  </v-btn-toggle>
</template>

<script setup lang="ts">
import type { ScheduleViewMode } from '@/types/domain';

defineProps<{
  modelValue: ScheduleViewMode;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: ScheduleViewMode];
}>();
</script>
