<template>
  <div class="saper-page">
    <PageHeader title="Учебная нагрузка" subtitle="Связи учитель — предмет — класс / группа">
      <template #actions>
        <v-btn color="primary" prepend-icon="mdi-plus" @click="openCreate">Добавить связь</v-btn>
      </template>
    </PageHeader>

    <WorkloadTable
      :assignments="dictionaries.assignments"
      @edit="openEdit"
      @delete="deleteAssignment"
    />

    <EntityFormDrawer v-model="drawer" title="Учебная нагрузка" @save="save">
      <div class="d-flex flex-column ga-3">
        <v-select v-model="draft.teacherId" :items="teacherItems" label="Учитель" item-title="title" item-value="value" />
        <v-select v-model="draft.subjectId" :items="subjectItems" label="Предмет" item-title="title" item-value="value" />
        <v-select v-model="draft.classId" :items="classItems" label="Класс" item-title="title" item-value="value" />
        <v-select v-model="draft.studyGroupId" :items="groupItems" label="Группа, необязательно" item-title="title" item-value="value" clearable />
        <v-text-field v-model.number="draft.weeklyHours" label="Часов в неделю" type="number" />
        <v-select v-model="draft.preferredCampusId" :items="campusItems" label="Предпочтительный корпус" item-title="title" item-value="value" clearable />
        <v-select v-model="draft.preferredRoomId" :items="roomItems" label="Предпочтительный кабинет" item-title="title" item-value="value" clearable />
      </div>
    </EntityFormDrawer>

    <v-snackbar v-model="snackbar.visible" color="success">{{ snackbar.text }}</v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import EntityFormDrawer from '@/components/common/EntityFormDrawer.vue';
import PageHeader from '@/components/common/PageHeader.vue';
import WorkloadTable from '@/components/workload/WorkloadTable.vue';
import {
  type AssignmentDraft,
  useDictionariesStore,
} from '@/stores/dictionaries.store';
import type { TeachingAssignment } from '@/types/domain';

const dictionaries = useDictionariesStore();
const drawer = ref(false);
const draft = reactive<AssignmentDraft>({
  teacherId: '',
  subjectId: '',
  classId: '',
  weeklyHours: 1,
});
const snackbar = reactive({ visible: false, text: '' });

const teacherItems = computed(() =>
  dictionaries.teachers.map((teacher) => ({ title: dictionaries.teacherName(teacher.id), value: teacher.id })),
);
const subjectItems = computed(() => dictionaries.subjects.map((subject) => ({ title: subject.name, value: subject.id })));
const classItems = computed(() => dictionaries.classes.map((item) => ({ title: item.className, value: item.id })));
const groupItems = computed(() => dictionaries.groups.map((item) => ({ title: item.groupName, value: item.id })));
const campusItems = computed(() => dictionaries.campuses.map((item) => ({ title: item.name, value: item.id })));
const roomItems = computed(() => dictionaries.rooms.map((item) => ({ title: dictionaries.roomName(item.id), value: item.id })));

function resetDraft() {
  Object.assign(draft, {
    id: undefined,
    teacherId: dictionaries.teachers[0]?.id ?? '',
    subjectId: dictionaries.subjects[0]?.id ?? '',
    classId: dictionaries.classes[0]?.id ?? '',
    studyGroupId: undefined,
    weeklyHours: 1,
    preferredCampusId: dictionaries.campuses[0]?.id,
    preferredRoomId: dictionaries.rooms[0]?.id,
  });
}

function openCreate() {
  resetDraft();
  drawer.value = true;
}

function openEdit(assignment: TeachingAssignment) {
  Object.assign(draft, assignment);
  drawer.value = true;
}

function save() {
  dictionaries.saveAssignment({ ...draft });
  drawer.value = false;
  snackbar.visible = true;
  snackbar.text = 'Учебная нагрузка сохранена';
}

function deleteAssignment(id: string) {
  dictionaries.deleteAssignment(id);
  snackbar.visible = true;
  snackbar.text = 'Связь учебной нагрузки удалена';
}
</script>
