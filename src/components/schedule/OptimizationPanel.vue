<template>
  <v-card class="saper-section pa-4">
    <div class="d-flex align-center justify-space-between ga-3 mb-3">
      <div>
        <div class="text-subtitle-1 font-weight-bold">Статус оптимизации</div>
        <div class="text-body-2 muted-text">{{ optimization.stage }}</div>
      </div>
      <StatusChip :status="optimization.status" />
    </div>

    <v-progress-linear
      :model-value="optimization.progress"
      :color="optimization.status === 'error' ? 'error' : 'primary'"
      height="10"
      rounded
    />

    <div class="d-flex align-center justify-space-between mt-3">
      <div class="text-body-2">
        Качество: <strong>{{ optimization.qualityScore || 'пока не рассчитано' }}</strong>
      </div>
      <v-btn
        v-if="optimization.status === 'running'"
        size="small"
        variant="outlined"
        prepend-icon="mdi-stop-circle-outline"
        @click="emit('cancel')"
      >
        Отменить
      </v-btn>
    </div>

    <v-divider class="my-3" />
    <v-list density="compact" class="pa-0">
      <v-list-item
        v-for="issue in optimization.issues"
        :key="issue"
        :title="issue"
        prepend-icon="mdi-information-outline"
      />
    </v-list>
  </v-card>
</template>

<script setup lang="ts">
import StatusChip from '@/components/common/StatusChip.vue';
import type { OptimizationStatus } from '@/types/domain';

defineProps<{
  optimization: {
    status: OptimizationStatus;
    progress: number;
    stage: string;
    issues: string[];
    qualityScore: number;
  };
}>();

const emit = defineEmits<{
  cancel: [];
}>();
</script>
