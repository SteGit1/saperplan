<template>
  <div class="saper-page">
    <PageHeader title="Замены" subtitle="Планирование, публикация и контроль замен">
      <template #actions>
        <v-btn color="primary" prepend-icon="mdi-plus" to="/app/substitutions/create">
          Создать замену
        </v-btn>
      </template>
    </PageHeader>

    <v-card class="saper-section pa-4">
      <v-row dense>
        <v-col cols="12" md="3">
          <v-text-field v-model="filters.date" type="date" label="Дата" hide-details clearable />
        </v-col>
        <v-col cols="12" md="3">
          <v-select v-model="filters.status" :items="statusItems" label="Статус" hide-details clearable />
        </v-col>
        <v-col cols="12" md="3">
          <v-select
            v-model="filters.teacherId"
            :items="teacherItems"
            label="Учитель"
            item-title="title"
            item-value="value"
            hide-details
            clearable
          />
        </v-col>
        <v-col cols="12" md="3">
          <v-select
            v-model="filters.classId"
            :items="classItems"
            label="Класс"
            item-title="title"
            item-value="value"
            hide-details
            clearable
          />
        </v-col>
      </v-row>
    </v-card>

    <div class="dense-grid">
      <SubstitutionCard
        v-for="substitution in filteredSubstitutions"
        :key="substitution.id"
        :substitution="substitution"
        @publish="publish"
      />
    </div>

    <v-snackbar v-model="snackbar.visible" color="success">{{ snackbar.text }}</v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue';
import PageHeader from '@/components/common/PageHeader.vue';
import SubstitutionCard from '@/components/substitutions/SubstitutionCard.vue';
import { useDictionariesStore } from '@/stores/dictionaries.store';
import { useNotificationsStore } from '@/stores/notifications.store';
import { useScheduleStore } from '@/stores/schedule.store';
import { useSubstitutionsStore } from '@/stores/substitutions.store';

const dictionaries = useDictionariesStore();
const schedule = useScheduleStore();
const substitutions = useSubstitutionsStore();
const notifications = useNotificationsStore();

const filters = reactive({
  date: '',
  status: '',
  teacherId: '',
  classId: '',
});
const snackbar = reactive({ visible: false, text: '' });

const statusItems = ['draft', 'published', 'cancelled'];
const teacherItems = computed(() =>
  dictionaries.teachers.map((teacher) => ({ title: dictionaries.teacherName(teacher.id), value: teacher.id })),
);
const classItems = computed(() => dictionaries.classes.map((item) => ({ title: item.className, value: item.id })));

const filteredSubstitutions = computed(() =>
  substitutions.substitutions.filter((substitution) => {
    const lesson = schedule.lessons.find((item) => item.id === substitution.scheduleLessonId);
    return (
      (!filters.date || substitution.actualDate === filters.date) &&
      (!filters.status || substitution.status === filters.status) &&
      (!filters.teacherId || lesson?.teacherId === filters.teacherId) &&
      (!filters.classId || lesson?.classId === filters.classId)
    );
  }),
);

function publish(id: string) {
  substitutions.publish(id);
  notifications.pushNotification({
    title: 'Опубликована замена',
    message: 'Информация о замене доступна пользователям.',
    type: 'substitution',
  });
  snackbar.visible = true;
  snackbar.text = 'Замена опубликована';
}
</script>
