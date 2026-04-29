<template>
  <div class="saper-page">
    <PageHeader title="Пользователи и роли" subtitle="Управление доступом к интерфейсу SAPER" />

    <v-card class="saper-section">
      <div class="table-scroll">
        <v-table>
          <thead>
            <tr>
              <th>ФИО</th>
              <th>Логин</th>
              <th>Роль</th>
              <th>Связанная сущность</th>
              <th>Статус</th>
              <th class="text-right">Действие</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in auth.users" :key="user.id">
              <td>{{ user.fullName }}</td>
              <td>{{ user.login }}</td>
              <td>{{ roleLabels[user.role] }}</td>
              <td>{{ linkedEntity(user) }}</td>
              <td><StatusChip status="active" /></td>
              <td class="text-right">
                <v-btn size="small" variant="outlined" @click="openRoleDialog(user.id, user.role)">
                  Изменить роль
                </v-btn>
              </td>
            </tr>
          </tbody>
        </v-table>
      </div>
    </v-card>

    <v-dialog v-model="dialog" max-width="420">
      <v-card class="pa-5">
        <div class="text-h6 font-weight-bold mb-4">Изменение роли</div>
        <v-select v-model="selectedRole" :items="roleItems" label="Роль" item-title="title" item-value="value" />
        <div class="d-flex justify-end ga-2">
          <v-btn variant="text" @click="dialog = false">Отмена</v-btn>
          <v-btn color="primary" @click="saveRole">Сохранить</v-btn>
        </div>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" color="success">Роль пользователя изменена</v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import PageHeader from '@/components/common/PageHeader.vue';
import StatusChip from '@/components/common/StatusChip.vue';
import { useAuthStore } from '@/stores/auth.store';
import { useDictionariesStore } from '@/stores/dictionaries.store';
import type { User, UserRole } from '@/types/domain';
import { roleLabels } from '@/utils/roleAccess';

const auth = useAuthStore();
const dictionaries = useDictionariesStore();
const dialog = ref(false);
const snackbar = ref(false);
const selectedUserId = ref('');
const selectedRole = ref<UserRole>('teacher');

const roleItems = (Object.keys(roleLabels) as UserRole[]).map((role) => ({
  title: roleLabels[role],
  value: role,
}));

function linkedEntity(user: User) {
  if (user.linkedTeacherId) return dictionaries.teacherName(user.linkedTeacherId);
  if (user.linkedStudentId) return 'Ученик школы №1795';
  return 'Не требуется';
}

function openRoleDialog(userId: string, role: UserRole) {
  selectedUserId.value = userId;
  selectedRole.value = role;
  dialog.value = true;
}

function saveRole() {
  auth.updateUserRole(selectedUserId.value, selectedRole.value);
  dialog.value = false;
  snackbar.value = true;
}
</script>
