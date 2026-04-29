<template>
  <v-card class="saper-section pa-4">
    <div class="d-flex align-start justify-space-between ga-3">
      <div>
        <div class="text-subtitle-1 font-weight-bold">{{ ruleTypeLabel }}</div>
        <div class="text-body-2 muted-text mt-1">{{ rule.description }}</div>
      </div>
      <v-switch
        :model-value="rule.isActive"
        color="success"
        hide-details
        inset
        @update:model-value="emit('toggle', rule.id)"
      />
    </div>

    <div class="d-flex flex-wrap ga-2 mt-3">
      <v-chip size="small" variant="tonal" color="primary">{{ scopeLabel }}</v-chip>
      <v-chip size="small" variant="tonal" color="warning">Вес {{ rule.weight }}</v-chip>
    </div>

    <div class="d-flex justify-end ga-1 mt-3">
      <v-btn size="small" variant="text" prepend-icon="mdi-pencil-outline" @click="emit('edit', rule)">
        Изменить
      </v-btn>
      <v-btn size="small" variant="text" color="error" prepend-icon="mdi-delete-outline" @click="emit('delete', rule.id)">
        Удалить
      </v-btn>
    </div>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { ConstraintRule } from '@/types/domain';

const props = defineProps<{
  rule: ConstraintRule;
}>();

const emit = defineEmits<{
  edit: [rule: ConstraintRule];
  delete: [id: string];
  toggle: [id: string];
}>();

const ruleTypeLabels: Record<ConstraintRule['ruleType'], string> = {
  preferred_time_window: 'Предпочтительное временное окно',
  unwanted_time_window: 'Нежелательное временное окно',
  even_load: 'Равномерность нагрузки',
  minimize_gaps: 'Минимизация окон',
};

const scopeLabels: Record<ConstraintRule['scopeType'], string> = {
  teacher: 'Учитель',
  class: 'Класс',
  group: 'Группа',
  room: 'Кабинет',
  global: 'Глобально',
};

const ruleTypeLabel = computed(() => ruleTypeLabels[props.rule.ruleType]);
const scopeLabel = computed(() => scopeLabels[props.rule.scopeType]);
</script>
