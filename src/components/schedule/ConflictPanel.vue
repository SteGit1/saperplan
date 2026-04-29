<template>
  <v-card class="saper-section pa-4">
    <div class="text-subtitle-1 font-weight-bold mb-3">Конфликты</div>
    <v-list v-if="lessons.length" density="compact" class="pa-0">
      <v-list-item v-for="lesson in lessons" :key="lesson.id">
        <template #prepend>
          <v-icon color="error" icon="mdi-alert-circle-outline" />
        </template>
        <v-list-item-title>{{ dictionaries.subjectName(lesson.subjectId) }}</v-list-item-title>
        <v-list-item-subtitle>
          {{ dictionaries.teacherName(lesson.teacherId) }} · {{ dictionaries.roomName(lesson.roomId) }}
        </v-list-item-subtitle>
      </v-list-item>
    </v-list>
    <div v-else class="text-body-2 muted-text">Критических конфликтов нет.</div>
  </v-card>
</template>

<script setup lang="ts">
import { useDictionariesStore } from '@/stores/dictionaries.store';
import type { ScheduleLesson } from '@/types/domain';

defineProps<{
  lessons: ScheduleLesson[];
}>();

const dictionaries = useDictionariesStore();
</script>
