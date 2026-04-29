<template>
  <v-card class="saper-section pa-4">
    <v-row dense align="center">
      <v-col cols="12" lg="3" md="6">
        <v-select
          :model-value="activeVersionId"
          :items="versionItems"
          label="Версия расписания"
          hide-details
          @update:model-value="emit('update:activeVersionId', String($event))"
        />
      </v-col>
      <v-col cols="12" lg="3" md="6">
        <ScheduleViewSelector :model-value="viewMode" @update:model-value="emit('update:viewMode', $event)" />
      </v-col>
      <v-col cols="12" lg="3" md="6">
        <v-select
          :model-value="selectedEntityId"
          :items="entityItems"
          label="Объект расписания"
          hide-details
          @update:model-value="emit('update:selectedEntityId', String($event))"
        />
      </v-col>
      <v-col cols="12" lg="3" md="6">
        <v-text-field :model-value="week" type="week" label="Неделя" hide-details @update:model-value="emit('update:week', String($event))" />
      </v-col>
    </v-row>

    <div class="d-flex flex-wrap ga-2 mt-4">
      <v-btn color="primary" prepend-icon="mdi-play-circle-outline" @click="emit('optimize')">
        Запустить оптимизацию
      </v-btn>
      <v-btn prepend-icon="mdi-alert-circle-check-outline" variant="outlined" @click="emit('check')">
        Проверить конфликты
      </v-btn>
      <v-btn prepend-icon="mdi-tray-arrow-up" variant="outlined" @click="emit('export')">Экспорт</v-btn>
      <v-btn prepend-icon="mdi-content-save-outline" variant="outlined" @click="emit('save')">
        Сохранить изменения
      </v-btn>
    </div>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import ScheduleViewSelector from '@/components/schedule/ScheduleViewSelector.vue';
import type { Room, ScheduleVersion, ScheduleViewMode, StudyGroup, Teacher } from '@/types/domain';

interface SelectItem {
  title: string;
  value: string;
}

const props = defineProps<{
  versions: ScheduleVersion[];
  activeVersionId: string;
  viewMode: ScheduleViewMode;
  selectedEntityId: string;
  week: string;
  groups: StudyGroup[];
  teachers: Teacher[];
  rooms: Room[];
}>();

const emit = defineEmits<{
  'update:activeVersionId': [value: string];
  'update:viewMode': [value: ScheduleViewMode];
  'update:selectedEntityId': [value: string];
  'update:week': [value: string];
  optimize: [];
  check: [];
  export: [];
  save: [];
}>();

const versionItems = computed<SelectItem[]>(() =>
  props.versions.map((version) => ({
    title: version.title,
    value: version.id,
  })),
);

const entityItems = computed<SelectItem[]>(() => {
  if (props.viewMode === 'teacher') {
    return props.teachers.map((teacher) => ({
      title: `${teacher.lastName} ${teacher.firstName} ${teacher.middleName ?? ''}`.trim(),
      value: teacher.id,
    }));
  }

  if (props.viewMode === 'room') {
    return props.rooms.map((room) => ({
      title: `${room.number} · ${room.name ?? room.roomType}`,
      value: room.id,
    }));
  }

  return props.groups.map((group) => ({
    title: group.groupName,
    value: group.id,
  }));
});
</script>
