<template>
  <div class="d-flex flex-column ga-3">
    <v-select
      v-model="local.scopeType"
      :items="scopeOptions"
      label="Область действия"
      item-title="title"
      item-value="value"
    />
    <v-text-field v-model="local.scopeId" label="Идентификатор объекта" placeholder="Можно оставить пустым" />
    <v-select
      v-model="local.ruleType"
      :items="ruleOptions"
      label="Тип ограничения"
      item-title="title"
      item-value="value"
    />
    <v-slider v-model="local.weight" label="Вес" min="0" max="100" step="5" thumb-label />
    <v-textarea v-model="local.description" label="Описание" rows="4" />
    <v-switch v-model="local.isActive" label="Ограничение активно" color="success" />
  </div>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import type { ConstraintDraft } from '@/stores/constraints.store';

const props = defineProps<{
  modelValue: ConstraintDraft;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: ConstraintDraft];
}>();

const local = reactive<ConstraintDraft>({ ...props.modelValue });

const scopeOptions = [
  { title: 'Глобально', value: 'global' },
  { title: 'Учитель', value: 'teacher' },
  { title: 'Класс', value: 'class' },
  { title: 'Группа', value: 'group' },
  { title: 'Кабинет', value: 'room' },
];

const ruleOptions = [
  { title: 'Предпочтительное временное окно', value: 'preferred_time_window' },
  { title: 'Нежелательное временное окно', value: 'unwanted_time_window' },
  { title: 'Равномерность нагрузки', value: 'even_load' },
  { title: 'Минимизация окон', value: 'minimize_gaps' },
];

watch(
  () => props.modelValue,
  (value) => Object.assign(local, value),
);

watch(
  local,
  (value) => emit('update:modelValue', { ...value }),
  { deep: true },
);
</script>
