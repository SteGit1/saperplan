<template>
  <div class="saper-page">
    <PageHeader title="Версии расписания" subtitle="История вариантов, публикация и архивирование" />

    <v-card class="saper-section">
      <div class="table-scroll">
        <v-table>
          <thead>
            <tr>
              <th>Название версии</th>
              <th>Статус</th>
              <th>Дата создания</th>
              <th>Качество</th>
              <th>Конфликты</th>
              <th class="text-right">Действия</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="version in schedule.versions" :key="version.id">
              <td>{{ version.title }}</td>
              <td><StatusChip :status="version.status" /></td>
              <td>{{ formatDateTime(version.createdAt) }}</td>
              <td>{{ version.qualityScore ?? '—' }}%</td>
              <td>{{ version.id === schedule.activeVersionId ? schedule.conflictLessons.length : 0 }}</td>
              <td class="text-right">
                <v-btn icon="mdi-open-in-new" variant="text" size="small" @click="open(version.id)" />
                <v-btn icon="mdi-publish" variant="text" size="small" @click="version.status = 'published'" />
                <v-btn icon="mdi-archive-outline" variant="text" size="small" @click="version.status = 'archived'" />
                <v-btn icon="mdi-compare" variant="text" size="small" @click="compareDialog = true" />
              </td>
            </tr>
          </tbody>
        </v-table>
      </div>
    </v-card>

    <v-dialog v-model="compareDialog" max-width="460">
      <v-card class="pa-5">
        <div class="text-h6 font-weight-bold">Сравнение вариантов</div>
        <p class="text-body-2 muted-text mt-2 mb-4">
          Сравнение вариантов будет доступно в следующей версии.
        </p>
        <div class="d-flex justify-end">
          <v-btn color="primary" @click="compareDialog = false">Понятно</v-btn>
        </div>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import PageHeader from '@/components/common/PageHeader.vue';
import StatusChip from '@/components/common/StatusChip.vue';
import { useScheduleStore } from '@/stores/schedule.store';
import { formatDateTime } from '@/utils/dateFormat';

const router = useRouter();
const schedule = useScheduleStore();
const compareDialog = ref(false);

function open(versionId: string) {
  schedule.setVersion(versionId);
  router.push('/app/schedule');
}
</script>
