<template>
  <div class="saper-page">
    <PageHeader
      title="Расписание"
      subtitle="Просмотр, генерация и ручная корректировка расписания"
    >
      <template #actions>
        <v-btn color="primary" prepend-icon="mdi-plus" to="/app/substitutions/create">
          Создать замену
        </v-btn>
      </template>
    </PageHeader>

    <ScheduleToolbar
      :versions="schedule.versions"
      :active-version-id="schedule.activeVersionId"
      :view-mode="schedule.viewMode"
      :selected-entity-id="schedule.selectedEntityId"
      :week="week"
      :groups="dictionaries.groups"
      :teachers="dictionaries.teachers"
      :rooms="dictionaries.rooms"
      @update:active-version-id="schedule.setVersion"
      @update:view-mode="changeView"
      @update:selected-entity-id="schedule.setView(schedule.viewMode, $event)"
      @update:week="week = $event"
      @optimize="startOptimization"
      @check="checkConflicts"
      @export="showSnack('Файл сформирован. В mock-режиме скачивание не выполняется', 'success')"
      @save="showSnack('Изменения расписания сохранены в mock-состоянии', 'success')"
    />

    <div class="two-column-grid">
      <ScheduleGrid
        :lessons="schedule.activeLessons"
        :slots="dictionaries.slots"
        :view-mode="schedule.viewMode"
        :selected-entity-id="schedule.selectedEntityId"
        @move="moveLesson"
        @edit="openEdit"
        @substitute="goToSubstitution"
      />

      <div class="d-flex flex-column ga-4">
        <OptimizationPanel :optimization="schedule.optimization" @cancel="schedule.cancelOptimization" />
        <ConflictPanel :lessons="schedule.conflictLessons" />
      </div>
    </div>

    <v-dialog v-model="editDialog" max-width="520">
      <v-card class="pa-5">
        <div class="text-h6 font-weight-bold mb-4">Редактирование урока</div>
        <template v-if="lessonDraft">
          <v-select
            v-model="lessonDraft.subjectId"
            :items="subjectItems"
            label="Предмет"
            item-title="title"
            item-value="value"
          />
          <v-select
            v-model="lessonDraft.teacherId"
            :items="teacherItems"
            label="Учитель"
            item-title="title"
            item-value="value"
          />
          <v-select
            v-model="lessonDraft.roomId"
            :items="roomItems"
            label="Кабинет"
            item-title="title"
            item-value="value"
          />
        </template>
        <div class="d-flex justify-end ga-2">
          <v-btn variant="text" @click="editDialog = false">Отмена</v-btn>
          <v-btn color="primary" @click="saveLesson">Сохранить</v-btn>
        </div>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar.visible" :color="snackbar.color">{{ snackbar.text }}</v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import PageHeader from '@/components/common/PageHeader.vue';
import ConflictPanel from '@/components/schedule/ConflictPanel.vue';
import OptimizationPanel from '@/components/schedule/OptimizationPanel.vue';
import ScheduleGrid from '@/components/schedule/ScheduleGrid.vue';
import ScheduleToolbar from '@/components/schedule/ScheduleToolbar.vue';
import { useDictionariesStore } from '@/stores/dictionaries.store';
import { useNotificationsStore } from '@/stores/notifications.store';
import { useScheduleStore } from '@/stores/schedule.store';
import type { ScheduleLesson, ScheduleViewMode } from '@/types/domain';

const router = useRouter();
const schedule = useScheduleStore();
const dictionaries = useDictionariesStore();
const notifications = useNotificationsStore();

const week = ref('2026-W18');
const editDialog = ref(false);
const lessonDraft = ref<ScheduleLesson | null>(null);
const snackbar = reactive({
  visible: false,
  text: '',
  color: 'success',
});

const subjectItems = computed(() =>
  dictionaries.subjects.map((subject) => ({ title: subject.name, value: subject.id })),
);
const teacherItems = computed(() =>
  dictionaries.teachers.map((teacher) => ({
    title: dictionaries.teacherName(teacher.id),
    value: teacher.id,
  })),
);
const roomItems = computed(() =>
  dictionaries.rooms.map((room) => ({ title: dictionaries.roomName(room.id), value: room.id })),
);

watch(
  () => schedule.optimization.status,
  (status, previous) => {
    if (status === 'completed' && previous === 'running') {
      showSnack('Расписание успешно сформировано', 'success');
      notifications.pushNotification({
        title: 'Оптимизация завершена',
        message: `Создана версия «${schedule.activeVersion?.title ?? 'новая версия'}».`,
        type: 'schedule',
      });
    }
  },
);

function defaultEntity(mode: ScheduleViewMode) {
  if (mode === 'teacher') return dictionaries.teachers[0]?.id ?? '';
  if (mode === 'room') return dictionaries.rooms[0]?.id ?? '';
  return dictionaries.groups[0]?.id ?? '';
}

function changeView(mode: ScheduleViewMode) {
  schedule.setView(mode, defaultEntity(mode));
}

function moveLesson(lessonId: string, slotId: string) {
  const conflict = schedule.moveLesson(lessonId, slotId);
  showSnack(
    conflict
      ? 'Урок перемещён. Обнаружен конфликт, проверьте карточку'
      : 'Урок перемещён. Выполняется проверка конфликтов',
    conflict ? 'warning' : 'success',
  );
}

function openEdit(lesson: ScheduleLesson) {
  lessonDraft.value = { ...lesson };
  editDialog.value = true;
}

function saveLesson() {
  if (!lessonDraft.value) {
    return;
  }
  schedule.updateLesson(lessonDraft.value);
  editDialog.value = false;
  showSnack('Урок обновлен. Выполняется проверка конфликтов', 'success');
}

function goToSubstitution(lesson: ScheduleLesson) {
  router.push({ path: '/app/substitutions/create', query: { lessonId: lesson.id } });
}

function startOptimization() {
  const started = schedule.startOptimization(dictionaries.assignments.length > 0);
  showSnack(
    started ? 'Оптимизация запущена' : 'Невозможно запустить расчет: не заполнена учебная нагрузка',
    started ? 'success' : 'error',
  );
}

function checkConflicts() {
  schedule.checkConflicts();
  showSnack('Проверка конфликтов выполнена', 'success');
}

function showSnack(text: string, color: string) {
  snackbar.text = text;
  snackbar.color = color;
  snackbar.visible = true;
}
</script>
