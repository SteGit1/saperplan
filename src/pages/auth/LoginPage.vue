<template>
  <v-row justify="center" align="center" class="w-100">
    <v-col cols="12" md="10" lg="8">
      <v-card class="pa-6 pa-md-8">
        <v-row>
          <v-col cols="12" md="6" class="d-flex flex-column justify-center">
            <div class="text-h3 font-weight-black text-primary mb-2">SAPER</div>
            <div class="text-h6 font-weight-bold mb-2">
              Schedule Automation and Planning Engine for Rostering
            </div>
            <p class="text-body-1 muted-text">
              Рабочий макет системы планирования школьного расписания,
              оптимизации ограничений и управления заменами.
            </p>
            <v-alert type="info" variant="tonal" class="mt-4">
              В demo-режиме пароль не проверяется. Используйте быстрый вход по роли.
            </v-alert>
          </v-col>

          <v-col cols="12" md="6">
            <v-form @submit.prevent="submit">
              <v-text-field v-model="login" label="Логин" autocomplete="username" />
              <v-text-field
                v-model="password"
                label="Пароль"
                type="password"
                autocomplete="current-password"
              />
              <v-btn type="submit" color="primary" block size="large" prepend-icon="mdi-login">
                Войти
              </v-btn>
            </v-form>

            <v-btn variant="text" block class="mt-2" to="/auth/register-organization">
              Зарегистрировать организацию
            </v-btn>

            <v-divider class="my-5" />

            <div class="text-subtitle-2 font-weight-bold mb-3">Войти как:</div>
            <div class="d-flex flex-column ga-2">
              <v-btn
                v-for="role in quickRoles"
                :key="role.value"
                variant="outlined"
                class="justify-start"
                :prepend-icon="role.icon"
                @click="quickLogin(role.value)"
              >
                {{ role.title }}
              </v-btn>
            </div>
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';
import type { UserRole } from '@/types/domain';

const auth = useAuthStore();
const router = useRouter();

const login = ref('admin');
const password = ref('demo');

const quickRoles: Array<{ title: string; value: UserRole; icon: string }> = [
  { title: 'Администратор школы', value: 'school_admin', icon: 'mdi-shield-account-outline' },
  { title: 'Ответственный за расписание', value: 'dispatcher', icon: 'mdi-calendar-edit' },
  { title: 'Учитель', value: 'teacher', icon: 'mdi-human-male-board' },
  { title: 'Ученик', value: 'student', icon: 'mdi-school-outline' },
];

async function submit() {
  await auth.bootstrap();
  await auth.login(login.value);
  await router.push('/app/dashboard');
}

async function quickLogin(role: UserRole) {
  await auth.bootstrap();
  await auth.loginAsRole(role);
  await router.push('/app/dashboard');
}
</script>
