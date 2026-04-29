<template>
  <v-navigation-drawer
    :model-value="modelValue"
    location="right"
    temporary
    width="420"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <div class="pa-5 d-flex flex-column h-100">
      <div class="d-flex align-start justify-space-between ga-4 mb-4">
        <div>
          <div class="text-h6 font-weight-bold">{{ title }}</div>
          <div v-if="subtitle" class="text-body-2 muted-text">{{ subtitle }}</div>
        </div>
        <v-btn icon="mdi-close" variant="text" @click="emit('update:modelValue', false)" />
      </div>

      <div class="flex-grow-1">
        <slot />
      </div>

      <div class="d-flex justify-end ga-2 pt-4">
        <v-btn variant="text" @click="emit('update:modelValue', false)">Отмена</v-btn>
        <v-btn color="primary" prepend-icon="mdi-content-save-outline" @click="emit('save')">
          Сохранить
        </v-btn>
      </div>
    </div>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: boolean;
  title: string;
  subtitle?: string;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  save: [];
}>();
</script>
