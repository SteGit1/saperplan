<template>
  <div class="saper-page">
    <PageHeader title="Импорт / экспорт" subtitle="Формирование файлов и mock-история операций" />

    <div class="dense-grid">
      <v-card
        v-for="action in actions"
        :key="action.title"
        class="saper-section pa-4"
      >
        <v-avatar :color="action.color" variant="tonal" rounded="lg" class="mb-3">
          <v-icon :icon="action.icon" />
        </v-avatar>
        <div class="text-subtitle-1 font-weight-bold">{{ action.title }}</div>
        <div class="text-body-2 muted-text mt-1">{{ action.text }}</div>
        <v-btn class="mt-4" variant="outlined" :prepend-icon="action.icon" @click="mockAction">
          Выполнить
        </v-btn>
      </v-card>
    </div>

    <v-card class="saper-section pa-4">
      <div class="text-subtitle-1 font-weight-bold mb-3">История последних операций</div>
      <v-list density="comfortable" class="pa-0">
        <v-list-item
          v-for="operation in importExportHistory"
          :key="operation.id"
          :title="operation.title"
          :subtitle="`${operation.status} · ${formatDateTime(operation.createdAt)}`"
          prepend-icon="mdi-history"
        />
      </v-list>
    </v-card>

    <v-snackbar v-model="snackbar" color="success">
      Файл сформирован. В mock-режиме скачивание не выполняется
    </v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import PageHeader from '@/components/common/PageHeader.vue';
import { importExportHistory } from '@/mocks/demoData';
import { formatDateTime } from '@/utils/dateFormat';

const snackbar = ref(false);

const actions = [
  {
    title: 'Экспорт расписания в XLSX',
    text: 'Табличная версия для администрации и диспетчера.',
    icon: 'mdi-file-excel-outline',
    color: 'success',
  },
  {
    title: 'Экспорт расписания в PDF',
    text: 'Печатная версия расписания для публикации.',
    icon: 'mdi-file-pdf-box',
    color: 'error',
  },
  {
    title: 'Экспорт своего расписания',
    text: 'Персональная выгрузка для учителя, ученика или родителя.',
    icon: 'mdi-account-arrow-down-outline',
    color: 'primary',
  },
  {
    title: 'Импорт справочников',
    text: 'Загрузка корпусов, кабинетов, классов и учителей.',
    icon: 'mdi-table-arrow-down',
    color: 'info',
  },
  {
    title: 'Импорт нагрузки',
    text: 'Загрузка связей учителей, предметов и классов.',
    icon: 'mdi-clipboard-arrow-down-outline',
    color: 'warning',
  },
];

function mockAction() {
  snackbar.value = true;
}
</script>
