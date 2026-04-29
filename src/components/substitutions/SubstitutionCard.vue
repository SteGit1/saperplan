<template>
  <v-card class="saper-section pa-4">
    <div class="d-flex align-start justify-space-between ga-3">
      <div>
        <div class="text-subtitle-1 font-weight-bold">{{ formatDate(substitution.actualDate) }}</div>
        <div class="text-body-2 muted-text">{{ substitution.reason }}</div>
      </div>
      <StatusChip :status="substitution.status" />
    </div>

    <v-divider class="my-3" />

    <div class="text-body-2">
      <strong>Исходный урок:</strong> {{ dictionaries.subjectName(lesson?.subjectId) }}
    </div>
    <div class="text-body-2">
      <strong>Исходный учитель:</strong> {{ dictionaries.teacherName(lesson?.teacherId) }}
    </div>
    <div class="text-body-2">
      <strong>Заменяющий учитель:</strong> {{ dictionaries.teacherName(substitution.replacementTeacherId) }}
    </div>
    <div class="text-body-2">
      <strong>Кабинет:</strong> {{ dictionaries.roomName(substitution.replacementRoomId) }}
    </div>

    <div class="d-flex justify-end mt-3">
      <v-btn
        v-if="substitution.status === 'draft'"
        size="small"
        color="primary"
        prepend-icon="mdi-send-outline"
        @click="emit('publish', substitution.id)"
      >
        Опубликовать
      </v-btn>
    </div>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import StatusChip from '@/components/common/StatusChip.vue';
import { useDictionariesStore } from '@/stores/dictionaries.store';
import { useScheduleStore } from '@/stores/schedule.store';
import type { Substitution } from '@/types/domain';
import { formatDate } from '@/utils/dateFormat';

const props = defineProps<{
  substitution: Substitution;
}>();

const emit = defineEmits<{
  publish: [id: string];
}>();

const dictionaries = useDictionariesStore();
const schedule = useScheduleStore();

const lesson = computed(() =>
  schedule.lessons.find((item) => item.id === props.substitution.scheduleLessonId),
);
</script>
