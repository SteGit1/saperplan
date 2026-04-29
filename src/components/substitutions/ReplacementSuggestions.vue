<template>
  <v-radio-group :model-value="modelValue" @update:model-value="emit('update:modelValue', String($event))">
    <v-card
      v-for="suggestion in suggestions"
      :key="suggestion.id"
      class="saper-section pa-3 mb-3"
      border
    >
      <div class="d-flex align-start ga-3">
        <v-radio :value="suggestion.id" hide-details />
        <div class="flex-grow-1">
          <div class="d-flex align-center justify-space-between ga-3">
            <div class="text-subtitle-2 font-weight-bold">{{ suggestion.teacherName }}</div>
            <v-chip :color="suggestion.color" size="small" variant="tonal">{{ suggestion.kind }}</v-chip>
          </div>
          <div class="text-body-2 muted-text mt-1">{{ suggestion.details }}</div>
          <div class="d-flex flex-wrap ga-2 mt-2">
            <v-chip size="small" label>Свободен: {{ suggestion.isFree ? 'да' : 'проверить' }}</v-chip>
            <v-chip size="small" label>Кабинет: {{ suggestion.roomName }}</v-chip>
            <v-chip size="small" label>Оценка {{ suggestion.score }}</v-chip>
          </div>
        </div>
      </div>
    </v-card>
  </v-radio-group>
</template>

<script setup lang="ts">
export interface ReplacementSuggestion {
  id: string;
  teacherId: string;
  teacherName: string;
  roomId: string;
  roomName: string;
  kind: string;
  details: string;
  isFree: boolean;
  score: number;
  color: string;
}

defineProps<{
  suggestions: ReplacementSuggestion[];
  modelValue: string;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();
</script>
