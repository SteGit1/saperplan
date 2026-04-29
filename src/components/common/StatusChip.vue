<template>
  <v-chip :color="config.color" size="small" variant="tonal" label>
    {{ config.label }}
  </v-chip>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  status: string;
}>();

const labels: Record<string, { label: string; color: string }> = {
  pending: { label: 'Ожидает', color: 'warning' },
  active: { label: 'Активно', color: 'success' },
  blocked: { label: 'Заблокировано', color: 'error' },
  draft: { label: 'Черновик', color: 'warning' },
  generated: { label: 'Сформировано', color: 'info' },
  published: { label: 'Опубликовано', color: 'success' },
  archived: { label: 'Архив', color: 'secondary' },
  planned: { label: 'План', color: 'primary' },
  changed: { label: 'Изменено', color: 'warning' },
  conflict: { label: 'Конфликт', color: 'error' },
  cancelled: { label: 'Отменено', color: 'secondary' },
  running: { label: 'Выполняется', color: 'info' },
  completed: { label: 'Завершено', color: 'success' },
  error: { label: 'Ошибка', color: 'error' },
  idle: { label: 'Не запущено', color: 'secondary' },
};

const config = computed(() => labels[props.status] ?? { label: props.status, color: 'secondary' });
</script>
