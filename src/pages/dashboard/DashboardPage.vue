<template>
  <div class="saper-page">
    <PageHeader
      title="Панель управления"
      subtitle="Сводка по расписанию, заменам, справочникам и последней оптимизации"
    />

    <div class="dense-grid">
      <StatCard label="Активная версия расписания" :value="schedule.activeVersion?.title ?? 'Не выбрана'" icon="mdi-source-branch" />
      <StatCard label="Качество расписания" :value="`${schedule.activeVersion?.qualityScore ?? 0}%`" icon="mdi-chart-line" color="success" />
      <StatCard label="Количество конфликтов" :value="schedule.conflictLessons.length" icon="mdi-alert-circle-outline" color="error" />
      <StatCard label="Замен на сегодня" :value="substitutions.todayCount" icon="mdi-swap-horizontal" color="warning" />
      <StatCard label="Заполненность справочников" value="92%" icon="mdi-table-check" color="info" />
      <StatCard label="Последняя генерация" value="29.04.2026, 08:30" icon="mdi-timer-cog-outline" />
    </div>

    <div class="two-column-grid">
      <v-card class="saper-section pa-4">
        <div class="text-subtitle-1 font-weight-bold mb-3">Быстрые действия</div>
        <div class="d-flex flex-wrap ga-2">
          <v-btn color="primary" prepend-icon="mdi-calendar-month-outline" to="/app/schedule">
            Открыть расписание
          </v-btn>
          <v-btn prepend-icon="mdi-play-circle-outline" variant="outlined" @click="startOptimization">
            Запустить генерацию
          </v-btn>
          <v-btn prepend-icon="mdi-plus" variant="outlined" to="/app/substitutions/create">
            Добавить замену
          </v-btn>
          <v-btn prepend-icon="mdi-table-cog" variant="outlined" to="/app/dictionaries">
            Открыть справочники
          </v-btn>
          <v-btn prepend-icon="mdi-tray-arrow-up" variant="outlined" to="/app/import-export">
            Экспортировать расписание
          </v-btn>
        </div>
      </v-card>

      <OptimizationPanel
        v-if="schedule.optimization.status === 'running'"
        :optimization="schedule.optimization"
        @cancel="schedule.cancelOptimization"
      />
      <v-card v-else class="saper-section pa-4">
        <div class="text-subtitle-1 font-weight-bold mb-3">Последние изменения</div>
        <v-list density="compact" class="pa-0">
          <v-list-item title="Опубликована замена по физике для 9А" subtitle="28 апреля, 10:25" />
          <v-list-item title="Изменен кабинет для группы 6А / информатика" subtitle="27 апреля, 14:10" />
          <v-list-item title="Создана версия расписания на 4 четверть" subtitle="20 апреля, 08:15" />
        </v-list>
      </v-card>
    </div>

    <v-card class="saper-section pa-4">
      <div class="d-flex align-center justify-space-between mb-3">
        <div class="text-subtitle-1 font-weight-bold">Последние уведомления</div>
        <v-btn variant="text" to="/app/notifications">Все уведомления</v-btn>
      </div>
      <v-list density="comfortable" class="pa-0">
        <v-list-item
          v-for="notification in notifications.latest"
          :key="notification.id"
          :title="notification.title"
          :subtitle="notification.message"
          prepend-icon="mdi-bell-outline"
        />
      </v-list>
    </v-card>

    <v-snackbar v-model="snackbar.visible" :color="snackbar.color">{{ snackbar.text }}</v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import PageHeader from '@/components/common/PageHeader.vue';
import StatCard from '@/components/common/StatCard.vue';
import OptimizationPanel from '@/components/schedule/OptimizationPanel.vue';
import { useDictionariesStore } from '@/stores/dictionaries.store';
import { useNotificationsStore } from '@/stores/notifications.store';
import { useScheduleStore } from '@/stores/schedule.store';
import { useSubstitutionsStore } from '@/stores/substitutions.store';

const schedule = useScheduleStore();
const substitutions = useSubstitutionsStore();
const notifications = useNotificationsStore();
const dictionaries = useDictionariesStore();

const snackbar = reactive({
  visible: false,
  text: '',
  color: 'success',
});

function startOptimization() {
  const started = schedule.startOptimization(dictionaries.assignments.length > 0);
  snackbar.text = started
    ? 'Оптимизация запущена'
    : 'Невозможно запустить расчет: не заполнена учебная нагрузка';
  snackbar.color = started ? 'success' : 'error';
  snackbar.visible = true;
}
</script>
