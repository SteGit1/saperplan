<template>
  <v-card class="saper-section table-scroll">
    <table class="schedule-grid">
      <thead>
        <tr>
          <th>Урок</th>
          <th v-for="day in days" :key="day.value">{{ day.title }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.lessonNo">
          <td class="slot-cell">
            <div>{{ row.lessonNo }} урок</div>
            <div>{{ row.startTime }}-{{ row.endTime }}</div>
          </td>
          <td v-for="day in days" :key="`${day.value}-${row.lessonNo}`">
            <div
              class="schedule-dropzone"
              :class="{
                'is-over': overSlotId === slotFor(day.value, row.lessonNo)?.id,
                'has-conflict': lessonsForSlot(slotFor(day.value, row.lessonNo)?.id).some((lesson) => lesson.status === 'conflict'),
              }"
              @dragover.prevent
              @dragenter="overSlotId = slotFor(day.value, row.lessonNo)?.id ?? null"
              @dragleave="overSlotId = null"
              @drop="dropLesson(slotFor(day.value, row.lessonNo)?.id)"
            >
              <div
                v-for="lesson in lessonsForSlot(slotFor(day.value, row.lessonNo)?.id)"
                :key="lesson.id"
                class="mb-2"
                :draggable="!readonly"
                @dragstart="dragLesson(lesson.id, $event)"
              >
                <ScheduleLessonCard
                  :lesson="lesson"
                  :readonly="readonly"
                  @edit="emit('edit', $event)"
                  @substitute="emit('substitute', $event)"
                />
              </div>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </v-card>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import ScheduleLessonCard from '@/components/schedule/ScheduleLessonCard.vue';
import type { ScheduleLesson, ScheduleViewMode, TimeSlot } from '@/types/domain';
import { weekdayLabels } from '@/utils/dateFormat';

interface ScheduleGridProps {
  lessons: ScheduleLesson[];
  slots: TimeSlot[];
  viewMode: ScheduleViewMode;
  selectedEntityId: string;
  readonly?: boolean;
}

const props = withDefaults(defineProps<ScheduleGridProps>(), {
  readonly: false,
});

const emit = defineEmits<{
  move: [lessonId: string, slotId: string];
  edit: [lesson: ScheduleLesson];
  substitute: [lesson: ScheduleLesson];
}>();

const draggedLessonId = ref<string | null>(null);
const overSlotId = ref<string | null>(null);

const days = computed(() =>
  [1, 2, 3, 4, 5, 6].map((value) => ({
    value,
    title: weekdayLabels[value],
  })),
);

const rows = computed(() => {
  const unique = new Map<number, TimeSlot>();
  props.slots.forEach((slot) => {
    if (!unique.has(slot.lessonNo)) {
      unique.set(slot.lessonNo, slot);
    }
  });
  return Array.from(unique.values()).sort((a, b) => a.lessonNo - b.lessonNo);
});

const visibleLessons = computed(() =>
  props.lessons.filter((lesson) => {
    if (!props.selectedEntityId) {
      return true;
    }
    if (props.viewMode === 'teacher') {
      return lesson.teacherId === props.selectedEntityId;
    }
    if (props.viewMode === 'room') {
      return lesson.roomId === props.selectedEntityId;
    }
    return lesson.studyGroupId === props.selectedEntityId || lesson.classId === props.selectedEntityId;
  }),
);

function slotFor(weekday: number, lessonNo: number): TimeSlot | undefined {
  return props.slots.find((slot) => slot.weekday === weekday && slot.lessonNo === lessonNo);
}

function lessonsForSlot(slotId?: string): ScheduleLesson[] {
  if (!slotId) {
    return [];
  }
  return visibleLessons.value.filter((lesson) => lesson.slotId === slotId);
}

function dragLesson(lessonId: string, event: DragEvent) {
  draggedLessonId.value = lessonId;
  event.dataTransfer?.setData('text/plain', lessonId);
}

function dropLesson(slotId?: string) {
  const lessonId = draggedLessonId.value;
  overSlotId.value = null;
  draggedLessonId.value = null;

  if (!lessonId || !slotId || props.readonly) {
    return;
  }

  emit('move', lessonId, slotId);
}
</script>
