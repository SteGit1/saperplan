<template>
  <v-select
    :model-value="auth.currentRole"
    :items="roleOptions"
    hide-details
    label="Роль"
    item-title="title"
    item-value="value"
    density="compact"
    style="max-width: 280px"
    @update:model-value="changeRole"
  />
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';
import type { UserRole } from '@/types/domain';
import { canAccessPath, getStartPathForRole, roleLabels } from '@/utils/roleAccess';

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

const roleOptions = (Object.keys(roleLabels) as UserRole[]).map((role) => ({
  title: roleLabels[role],
  value: role,
}));

function changeRole(value: string) {
  const role = value as UserRole;
  auth.setRole(role);
  if (!canAccessPath(role, route.path)) {
    router.push(getStartPathForRole(role));
  }
}
</script>
