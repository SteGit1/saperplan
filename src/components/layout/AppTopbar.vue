<template>
  <v-app-bar color="surface" flat border height="72">
    <v-app-bar-title>
      <div class="text-subtitle-1 font-weight-bold">{{ auth.tenant?.displayName }}</div>
      <div class="text-caption muted-text">{{ currentTime }}</div>
    </v-app-bar-title>

    <div class="d-none d-lg-block mr-3">
      <RoleSwitcher />
    </div>

    <v-btn icon="mdi-bell-outline" variant="text" to="/app/notifications">
      <v-badge
        v-if="notifications.unreadCount"
        :content="notifications.unreadCount"
        color="error"
        floating
      />
    </v-btn>

    <v-menu>
      <template #activator="{ props }">
        <v-btn v-bind="props" variant="text" class="ml-1">
          <v-avatar color="primary" variant="tonal" size="34" class="mr-2">
            <v-icon icon="mdi-account" />
          </v-avatar>
          <span class="d-none d-md-inline">{{ auth.currentUser?.fullName }}</span>
        </v-btn>
      </template>
      <v-list min-width="260">
        <v-list-item title="Профиль" prepend-icon="mdi-account-circle-outline" to="/app/profile" />
        <v-list-item title="Выйти" prepend-icon="mdi-logout" @click="logout" />
      </v-list>
    </v-menu>
  </v-app-bar>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useNow } from '@vueuse/core';
import RoleSwitcher from '@/components/layout/RoleSwitcher.vue';
import { useAuthStore } from '@/stores/auth.store';
import { useNotificationsStore } from '@/stores/notifications.store';

const auth = useAuthStore();
const notifications = useNotificationsStore();
const router = useRouter();
const now = useNow({ interval: 60_000 });

const currentTime = computed(() =>
  new Intl.DateTimeFormat('ru-RU', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  }).format(now.value),
);

function logout() {
  auth.logout();
  router.push('/auth/login');
}
</script>
