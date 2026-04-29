<template>
  <v-dialog :model-value="modelValue" max-width="440" @update:model-value="emit('update:modelValue', $event)">
    <v-card class="pa-5">
      <div class="text-h6 font-weight-bold">{{ title }}</div>
      <p class="text-body-2 muted-text mt-2 mb-5">{{ text }}</p>
      <div class="d-flex justify-end ga-2">
        <v-btn variant="text" @click="emit('update:modelValue', false)">Отмена</v-btn>
        <v-btn color="error" @click="confirm">Подтвердить</v-btn>
      </div>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: boolean;
  title: string;
  text: string;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  confirm: [];
}>();

function confirm() {
  emit('confirm');
  emit('update:modelValue', false);
}
</script>
