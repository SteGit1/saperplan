<template>
  <div class="saper-page">
    <PageHeader title="Организация" subtitle="Карточка школы и базовые параметры расписания" />

    <div class="dense-grid">
      <v-card class="saper-section pa-4">
        <div class="text-subtitle-1 font-weight-bold mb-3">Данные организации</div>
        <div class="text-body-2"><strong>Название:</strong> {{ auth.tenant?.displayName }}</div>
        <div class="text-body-2"><strong>Tenant slug:</strong> {{ auth.tenant?.slug }}</div>
        <div class="text-body-2"><strong>Статус:</strong> <StatusChip :status="auth.tenant?.status ?? 'active'" /></div>
        <div class="text-body-2"><strong>Часовой пояс:</strong> Europe/Moscow</div>
      </v-card>

      <v-card class="saper-section pa-4">
        <div class="text-subtitle-1 font-weight-bold mb-3">Настройки учебной недели</div>
        <div class="text-body-2">Учебные дни: понедельник-суббота</div>
        <div class="text-body-2">Уроков в день: до 6</div>
        <div class="text-body-2">Сохраняемых вариантов расписания: 12</div>
        <div class="text-body-2">Публикация: ручное подтверждение администратором</div>
      </v-card>
    </div>

    <v-card class="saper-section pa-4">
      <div class="text-subtitle-1 font-weight-bold mb-3">Корпуса</div>
      <v-table>
        <thead>
          <tr>
            <th>Название</th>
            <th>Адрес</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="campus in dictionaries.campuses" :key="campus.id">
            <td>{{ campus.name }}</td>
            <td>{{ campus.address }}</td>
          </tr>
        </tbody>
      </v-table>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import PageHeader from '@/components/common/PageHeader.vue';
import StatusChip from '@/components/common/StatusChip.vue';
import { useAuthStore } from '@/stores/auth.store';
import { useDictionariesStore } from '@/stores/dictionaries.store';

const auth = useAuthStore();
const dictionaries = useDictionariesStore();
</script>
