<template>
  <v-card class="saper-section pa-4">
    <v-stepper v-model="step" alt-labels flat>
      <v-stepper-header>
        <v-stepper-item :value="1" title="Дата" />
        <v-divider />
        <v-stepper-item :value="2" title="Урок" />
        <v-divider />
        <v-stepper-item :value="3" title="Причина" />
        <v-divider />
        <v-stepper-item :value="4" title="Варианты" />
        <v-divider />
        <v-stepper-item :value="5" title="Подтверждение" />
      </v-stepper-header>
    </v-stepper>

    <v-window v-model="step" class="mt-5">
      <v-window-item :value="1">
        <v-text-field v-model="actualDate" type="date" label="Дата замены" />
      </v-window-item>

      <v-window-item :value="2">
        <v-select
          v-model="scheduleLessonId"
          :items="lessonItems"
          label="Урок"
          item-title="title"
          item-value="value"
        />
      </v-window-item>

      <v-window-item :value="3">
        <v-textarea v-model="reason" label="Причина замены" rows="4" />
      </v-window-item>

      <v-window-item :value="4">
        <ReplacementSuggestions v-model="selectedSuggestionId" :suggestions="suggestions" />
      </v-window-item>

      <v-window-item :value="5">
        <v-alert type="info" variant="tonal">
          Будет создана замена на {{ actualDate }}. Выбранный вариант:
          {{ selectedSuggestion?.kind ?? 'не выбран' }}.
        </v-alert>
      </v-window-item>
    </v-window>

    <div class="d-flex justify-space-between mt-5">
      <v-btn :disabled="step === 1" variant="text" @click="step -= 1">Назад</v-btn>
      <v-btn v-if="step < 5" color="primary" :disabled="!canGoNext" @click="step += 1">Далее</v-btn>
      <v-btn v-else color="primary" prepend-icon="mdi-check" :disabled="!selectedSuggestion" @click="confirm">
        Создать замену
      </v-btn>
    </div>
  </v-card>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import ReplacementSuggestions, {
  type ReplacementSuggestion,
} from '@/components/substitutions/ReplacementSuggestions.vue';
import { useDictionariesStore } from '@/stores/dictionaries.store';
import { useScheduleStore } from '@/stores/schedule.store';
import type { SubstitutionDraft } from '@/stores/substitutions.store';

const emit = defineEmits<{
  create: [draft: SubstitutionDraft];
}>();

const dictionaries = useDictionariesStore();
const schedule = useScheduleStore();

const step = ref(1);
const actualDate = ref(new Date().toISOString().slice(0, 10));
const scheduleLessonId = ref(schedule.activeLessons[0]?.id ?? '');
const reason = ref('Учитель отсутствует по уважительной причине');
const selectedSuggestionId = ref('suggestion-best');

const lessonItems = computed(() =>
  schedule.activeLessons.map((lesson) => ({
    value: lesson.id,
    title: `${dictionaries.subjectName(lesson.subjectId)} · ${dictionaries.groupName(lesson.studyGroupId)}`,
  })),
);

const suggestions = computed<ReplacementSuggestion[]>(() => [
  {
    id: 'suggestion-best',
    teacherId: 'teacher-ivanova',
    teacherName: dictionaries.teacherName('teacher-ivanova'),
    roomId: 'room-305',
    roomName: dictionaries.roomName('room-305'),
    kind: 'Оптимальный вариант',
    details: 'Учитель свободен в этот слот, кабинет находится в том же корпусе.',
    isFree: true,
    score: 96,
    color: 'success',
  },
  {
    id: 'suggestion-valid',
    teacherId: 'teacher-smirnova',
    teacherName: dictionaries.teacherName('teacher-smirnova'),
    roomId: 'room-212',
    roomName: dictionaries.roomName('room-212'),
    kind: 'Допустимый вариант',
    details: 'Подходит по расписанию, но требуется переход между корпусами.',
    isFree: true,
    score: 78,
    color: 'warning',
  },
  {
    id: 'suggestion-risk',
    teacherId: 'teacher-petrov',
    teacherName: dictionaries.teacherName('teacher-petrov'),
    roomId: 'room-104',
    roomName: dictionaries.roomName('room-104'),
    kind: 'Рискованный вариант',
    details: 'Есть риск пересечения по кабинету, нужна ручная проверка.',
    isFree: false,
    score: 54,
    color: 'error',
  },
]);

const selectedSuggestion = computed(() =>
  suggestions.value.find((suggestion) => suggestion.id === selectedSuggestionId.value),
);

const canGoNext = computed(() => {
  if (step.value === 1) return Boolean(actualDate.value);
  if (step.value === 2) return Boolean(scheduleLessonId.value);
  if (step.value === 3) return Boolean(reason.value.trim());
  if (step.value === 4) return Boolean(selectedSuggestion.value);
  return true;
});

function confirm() {
  const suggestion = selectedSuggestion.value;
  if (!suggestion) {
    return;
  }

  emit('create', {
    actualDate: actualDate.value,
    scheduleLessonId: scheduleLessonId.value,
    reason: reason.value,
    replacementTeacherId: suggestion.teacherId,
    replacementRoomId: suggestion.roomId,
    status: 'draft',
  });
}
</script>
