<template>
  <v-row justify="center" align="center" class="w-100">
    <v-col cols="12" md="8" lg="6">
      <v-card class="pa-6">
        <template v-if="submitted">
          <div class="text-center py-8">
            <v-avatar color="success" variant="tonal" size="64" class="mb-4">
              <v-icon icon="mdi-check" size="34" />
            </v-avatar>
            <div class="text-h5 font-weight-bold">Заявка отправлена и ожидает подтверждения</div>
            <p class="text-body-2 muted-text mt-2">
              После проверки организации администратор получит доступ к рабочему пространству SAPER.
            </p>
            <v-btn color="primary" to="/auth/login" class="mt-4">Вернуться ко входу</v-btn>
          </div>
        </template>

        <template v-else>
          <div class="text-h5 font-weight-bold mb-1">Регистрация организации</div>
          <p class="text-body-2 muted-text mb-5">Заполните данные школы и ответственного сотрудника.</p>

          <v-form @submit.prevent="submitted = true">
            <v-text-field v-model="form.name" label="Название организации" />
            <v-text-field v-model="form.shortName" label="Краткое название" />
            <v-text-field v-model="form.address" label="Адрес" />
            <v-text-field v-model="form.responsible" label="ФИО ответственного" />
            <v-text-field v-model="form.email" label="Email" type="email" />
            <v-text-field v-model="form.phone" label="Телефон" />
            <v-btn type="submit" color="primary" block size="large" prepend-icon="mdi-send-outline">
              Отправить заявку
            </v-btn>
          </v-form>
        </template>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';

const submitted = ref(false);
const form = reactive({
  name: 'ГБОУ Школа №1795 «Лосиноостровская»',
  shortName: 'Школа №1795',
  address: 'Открытое шоссе, 23А',
  responsible: 'Орлова Наталья Викторовна',
  email: 'admin@school1795.ru',
  phone: '+7 495 000-17-95',
});
</script>
