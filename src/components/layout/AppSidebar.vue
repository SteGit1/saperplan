<template>
  <v-navigation-drawer permanent width="288" class="app-sidebar">
    <div class="pa-5">
      <div class="text-h5 font-weight-black">SAPER</div>
      <div class="text-caption text-blue-grey-lighten-3">
        Schedule Automation and Planning Engine
      </div>
    </div>

    <v-list nav density="comfortable">
      <v-list-item
        v-for="item in items"
        :key="item.to"
        :to="item.to"
        :prepend-icon="item.icon"
        :title="item.title"
      />
    </v-list>

    <template #append>
      <div class="pa-4">
        <div class="text-caption text-blue-grey-lighten-2 mb-2">Текущая роль</div>
        <v-chip color="primary" variant="tonal" label class="mb-3">
          {{ roleLabels[auth.currentRole] }}
        </v-chip>
        <div class="d-lg-none">
          <RoleSwitcher />
        </div>
      </div>
    </template>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import RoleSwitcher from '@/components/layout/RoleSwitcher.vue';
import { useAuthStore } from '@/stores/auth.store';
import { getNavigationForRole, roleLabels } from '@/utils/roleAccess';

const auth = useAuthStore();
const items = computed(() => getNavigationForRole(auth.currentRole));
</script>
