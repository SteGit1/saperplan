<template>
  <v-card
    class="pa-3 lesson-card"
    :class="{ 'lesson-card--conflict': lesson.status === 'conflict' }"
    border
  >
    <div class="d-flex align-start justify-space-between ga-2">
      <div>
        <div class="text-subtitle-2 font-weight-bold">{{ dictionaries.subjectName(lesson.subjectId) }}</div>
        <div class="text-caption muted-text">
          {{ dictionaries.groupName(lesson.studyGroupId) || dictionaries.className(lesson.classId) }}
        </div>
      </div>
      <StatusChip :status="lesson.status" />
    </div>

    <div class="text-caption mt-2">
      <v-icon icon="mdi-human-male-board" size="15" class="mr-1" />
      {{ dictionaries.teacherName(lesson.teacherId) }}
    </div>
    <div class="text-caption">
      <v-icon icon="mdi-door-open" size="15" class="mr-1" />
      {{ dictionaries.roomName(lesson.roomId) }}
    </div>

    <div class="d-flex ga-1 mt-2">
      <v-btn size="x-small" variant="text" @click.stop="emit('edit', lesson)">Изменить</v-btn>
      <v-btn size="x-small" variant="text" color="primary" @click.stop="emit('substitute', lesson)">
        Замена
      </v-btn>
    </div>
  </v-card>
</template>

<script setup lang="ts">
import StatusChip from '@/components/common/StatusChip.vue';
import { useDictionariesStore } from '@/stores/dictionaries.store';
import type { ScheduleLesson } from '@/types/domain';

defineProps<{
  lesson: ScheduleLesson;
  readonly?: boolean;
}>();

const emit = defineEmits<{
  edit: [lesson: ScheduleLesson];
  substitute: [lesson: ScheduleLesson];
}>();

const dictionaries = useDictionariesStore();
</script>

<style scoped>
.lesson-card {
  border-color: #dfe6f1;
}

.lesson-card--conflict {
  border-color: #d92d20;
  background: #fff8f7;
}
</style>
