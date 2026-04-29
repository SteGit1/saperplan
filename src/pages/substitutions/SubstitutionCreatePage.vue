<template>
  <div class="saper-page">
    <PageHeader title="Создание замены" subtitle="Пошаговый мастер подбора допустимого варианта" />
    <SubstitutionWizard @create="createSubstitution" />
    <v-snackbar v-model="snackbar.visible" color="success">{{ snackbar.text }}</v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { useRouter } from 'vue-router';
import PageHeader from '@/components/common/PageHeader.vue';
import SubstitutionWizard from '@/components/substitutions/SubstitutionWizard.vue';
import { useNotificationsStore } from '@/stores/notifications.store';
import {
  type SubstitutionDraft,
  useSubstitutionsStore,
} from '@/stores/substitutions.store';

const router = useRouter();
const substitutions = useSubstitutionsStore();
const notifications = useNotificationsStore();
const snackbar = reactive({ visible: false, text: '' });

function createSubstitution(draft: SubstitutionDraft) {
  substitutions.createSubstitution(draft);
  notifications.pushNotification({
    title: 'Создана замена',
    message: 'Черновик замены добавлен в список замен.',
    type: 'substitution',
  });
  snackbar.visible = true;
  snackbar.text = 'Замена создана';
  window.setTimeout(() => router.push('/app/substitutions'), 500);
}
</script>
