<template>
  <div class="saper-page">
    <PageHeader title="Профиль" subtitle="Текущий пользователь, роль и связанные сущности" />

    <div class="dense-grid">
      <v-card class="saper-section pa-4">
        <div class="text-subtitle-1 font-weight-bold mb-3">Пользователь</div>
        <div class="text-body-2"><strong>ФИО:</strong> {{ auth.currentUser?.fullName }}</div>
        <div class="text-body-2"><strong>Роль:</strong> {{ roleLabels[auth.currentRole] }}</div>
        <div class="text-body-2"><strong>Организация:</strong> {{ auth.tenant?.displayName }}</div>
      </v-card>

      <v-card class="saper-section pa-4">
        <div class="text-subtitle-1 font-weight-bold mb-3">Связанные сущности</div>
        <div v-if="auth.currentUser?.linkedTeacherId">
          <div class="text-body-2"><strong>Учитель:</strong> {{ dictionaries.teacherName(auth.currentUser.linkedTeacherId) }}</div>
          <div class="text-body-2 mt-2"><strong>Группы:</strong></div>
          <v-chip
            v-for="assignment in teacherAssignments"
            :key="assignment.id"
            size="small"
            class="mr-2 mt-2"
            label
          >
            {{ dictionaries.groupName(assignment.studyGroupId) }}
          </v-chip>
        </div>
        <div v-else-if="student">
          <div class="text-body-2"><strong>Ученик:</strong> {{ student.fullName }}</div>
          <div class="text-body-2"><strong>Класс:</strong> {{ dictionaries.className(student.classId) }}</div>
          <div class="text-body-2"><strong>Учебная группа:</strong> {{ dictionaries.groupName(student.studyGroupId) }}</div>
        </div>
        <div v-else class="text-body-2 muted-text">Связанные сущности не требуются для текущей роли.</div>
      </v-card>
    </div>

    <v-card class="saper-section pa-4">
      <div class="text-subtitle-1 font-weight-bold mb-3">Настройки уведомлений</div>
      <v-switch label="Изменения расписания" color="primary" model-value />
      <v-switch label="Опубликованные замены" color="primary" model-value />
      <v-switch label="Системные уведомления" color="primary" model-value />
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import PageHeader from '@/components/common/PageHeader.vue';
import { students } from '@/mocks/demoData';
import { useAuthStore } from '@/stores/auth.store';
import { useDictionariesStore } from '@/stores/dictionaries.store';
import { roleLabels } from '@/utils/roleAccess';

const auth = useAuthStore();
const dictionaries = useDictionariesStore();

const student = computed(() =>
  students.find((item) => item.id === auth.currentUser?.linkedStudentId),
);

const teacherAssignments = computed(() =>
  dictionaries.assignments.filter((item) => item.teacherId === auth.currentUser?.linkedTeacherId),
);
</script>
