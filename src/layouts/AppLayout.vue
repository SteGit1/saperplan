<template>
  <AppSidebar />
  <AppTopbar />
  <v-main>
    <v-container fluid class="pa-4 pa-md-6">
      <router-view />
    </v-container>
  </v-main>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import AppSidebar from '@/components/layout/AppSidebar.vue';
import AppTopbar from '@/components/layout/AppTopbar.vue';
import { useAuthStore } from '@/stores/auth.store';
import { useConstraintsStore } from '@/stores/constraints.store';
import { useDictionariesStore } from '@/stores/dictionaries.store';
import { useScheduleStore } from '@/stores/schedule.store';
import { useSubstitutionsStore } from '@/stores/substitutions.store';

const auth = useAuthStore();
const dictionaries = useDictionariesStore();
const schedule = useScheduleStore();
const constraints = useConstraintsStore();
const substitutions = useSubstitutionsStore();

onMounted(async () => {
  await Promise.all([
    auth.bootstrap(),
    dictionaries.load(),
    schedule.load(),
    constraints.load(),
    substitutions.load(),
  ]);
});
</script>
