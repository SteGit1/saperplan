<template>
  <v-card class="saper-section">
    <div class="table-scroll">
      <v-table>
        <thead>
          <tr>
            <th>Учитель</th>
            <th>Предмет</th>
            <th>Класс / группа</th>
            <th>Часов в неделю</th>
            <th>Предпочтительный кабинет</th>
            <th class="text-right">Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="assignment in assignments" :key="assignment.id">
            <td>{{ dictionaries.teacherName(assignment.teacherId) }}</td>
            <td>{{ dictionaries.subjectName(assignment.subjectId) }}</td>
            <td>
              {{ dictionaries.className(assignment.classId) }}
              <span v-if="assignment.studyGroupId">· {{ dictionaries.groupName(assignment.studyGroupId) }}</span>
            </td>
            <td>{{ assignment.weeklyHours }}</td>
            <td>{{ dictionaries.roomName(assignment.preferredRoomId) }}</td>
            <td class="text-right">
              <v-btn icon="mdi-pencil-outline" variant="text" size="small" @click="emit('edit', assignment)" />
              <v-btn icon="mdi-delete-outline" variant="text" color="error" size="small" @click="emit('delete', assignment.id)" />
            </td>
          </tr>
        </tbody>
      </v-table>
    </div>
  </v-card>
</template>

<script setup lang="ts">
import { useDictionariesStore } from '@/stores/dictionaries.store';
import type { TeachingAssignment } from '@/types/domain';

defineProps<{
  assignments: TeachingAssignment[];
}>();

const emit = defineEmits<{
  edit: [assignment: TeachingAssignment];
  delete: [id: string];
}>();

const dictionaries = useDictionariesStore();
</script>
