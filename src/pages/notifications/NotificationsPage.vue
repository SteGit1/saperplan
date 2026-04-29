<template>
  <div class="saper-page">
    <PageHeader title="Уведомления" subtitle="Изменения расписания, замены и системные события">
      <template #actions>
        <v-btn variant="outlined" prepend-icon="mdi-check-all" @click="notifications.markAllRead">
          Отметить прочитанными
        </v-btn>
      </template>
    </PageHeader>

    <v-card class="saper-section">
      <v-list lines="two">
        <v-list-item
          v-for="item in notifications.items"
          :key="item.id"
          :title="item.title"
          :subtitle="`${item.message} · ${formatDateTime(item.createdAt)}`"
          @click="notifications.markRead(item.id)"
        >
          <template #prepend>
            <v-icon :color="item.isRead ? 'secondary' : 'primary'" :icon="iconFor(item.type)" />
          </template>
          <template #append>
            <v-chip v-if="!item.isRead" color="primary" size="small" variant="tonal">Новое</v-chip>
          </template>
        </v-list-item>
      </v-list>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import PageHeader from '@/components/common/PageHeader.vue';
import { useNotificationsStore } from '@/stores/notifications.store';
import type { NotificationItem } from '@/types/domain';
import { formatDateTime } from '@/utils/dateFormat';

const notifications = useNotificationsStore();

function iconFor(type: NotificationItem['type']) {
  if (type === 'schedule') return 'mdi-calendar-alert';
  if (type === 'substitution') return 'mdi-swap-horizontal';
  return 'mdi-information-outline';
}
</script>
