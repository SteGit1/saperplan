<template>
  <div class="saper-page">
    <PageHeader title="Справочники" subtitle="Корпуса, кабинеты, классы, группы, предметы, учителя и слоты">
      <template #actions>
        <v-btn color="primary" prepend-icon="mdi-plus" @click="openCreate">Добавить</v-btn>
      </template>
    </PageHeader>

    <v-card class="saper-section pa-4">
      <v-tabs v-model="activeKind" color="primary" show-arrows>
        <v-tab v-for="tab in tabs" :key="tab.kind" :value="tab.kind">{{ tab.title }}</v-tab>
      </v-tabs>
      <v-divider class="my-4" />
      <v-text-field v-model="search" prepend-inner-icon="mdi-magnify" label="Поиск" hide-details />
    </v-card>

    <DictionaryTable
      :headers="activeConfig.headers"
      :items="currentItems"
      :search="search"
      @edit="openEdit"
      @delete="deleteItem"
    />

    <EntityFormDrawer
      v-model="drawer"
      :title="drawerTitle"
      subtitle="Изменения сохраняются в Pinia mock-состоянии"
      @save="save"
    >
      <div class="d-flex flex-column ga-3">
        <template v-if="activeKind === 'campuses'">
          <v-text-field v-model="draft.name" label="Название корпуса" />
          <v-text-field v-model="draft.address" label="Адрес" />
        </template>

        <template v-if="activeKind === 'rooms'">
          <v-text-field v-model="draft.number" label="Номер кабинета" />
          <v-text-field v-model="draft.name" label="Название" />
          <v-select v-model="draft.campusId" :items="campusItems" label="Корпус" item-title="title" item-value="value" />
          <v-text-field v-model.number="draft.capacity" label="Вместимость" type="number" />
          <v-text-field v-model="draft.roomType" label="Тип кабинета" />
          <v-switch v-model="draft.isActive" label="Активен" color="success" />
        </template>

        <template v-if="activeKind === 'classes'">
          <v-text-field v-model.number="draft.parallel" label="Параллель" type="number" />
          <v-text-field v-model="draft.className" label="Класс" />
          <v-text-field v-model="draft.profile" label="Профиль" />
          <v-text-field v-model.number="draft.studentsCount" label="Количество учеников" type="number" />
          <v-switch v-model="draft.isActive" label="Активен" color="success" />
        </template>

        <template v-if="activeKind === 'groups'">
          <v-select v-model="draft.classId" :items="classItems" label="Класс" item-title="title" item-value="value" />
          <v-text-field v-model="draft.groupName" label="Название группы" />
          <v-select v-model="draft.groupType" :items="groupTypeItems" label="Тип группы" item-title="title" item-value="value" />
          <v-text-field v-model.number="draft.studentsCount" label="Количество учеников" type="number" />
          <v-switch v-model="draft.isActive" label="Активна" color="success" />
        </template>

        <template v-if="activeKind === 'subjects'">
          <v-text-field v-model="draft.name" label="Название предмета" />
          <v-text-field v-model="draft.shortName" label="Краткое название" />
          <v-switch v-model="draft.isActive" label="Активен" color="success" />
        </template>

        <template v-if="activeKind === 'teachers'">
          <v-text-field v-model="draft.lastName" label="Фамилия" />
          <v-text-field v-model="draft.firstName" label="Имя" />
          <v-text-field v-model="draft.middleName" label="Отчество" />
          <v-text-field v-model="draft.email" label="Email" />
          <v-switch v-model="draft.isActive" label="Активен" color="success" />
        </template>

        <template v-if="activeKind === 'slots'">
          <v-select v-model="draft.weekday" :items="weekdayItems" label="День недели" item-title="title" item-value="value" />
          <v-text-field v-model.number="draft.lessonNo" label="Номер урока" type="number" />
          <v-text-field v-model="draft.startTime" label="Начало" type="time" />
          <v-text-field v-model="draft.endTime" label="Окончание" type="time" />
        </template>
      </div>
    </EntityFormDrawer>

    <v-snackbar v-model="snackbar.visible" color="success">{{ snackbar.text }}</v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import EntityFormDrawer from '@/components/common/EntityFormDrawer.vue';
import PageHeader from '@/components/common/PageHeader.vue';
import DictionaryTable, { type DictionaryHeader } from '@/components/dictionaries/DictionaryTable.vue';
import {
  type DictionaryDraft,
  type DictionaryKind,
  useDictionariesStore,
} from '@/stores/dictionaries.store';
import { weekdayLabels } from '@/utils/dateFormat';

interface DictionaryConfig {
  kind: DictionaryKind;
  title: string;
  headers: DictionaryHeader[];
}

const dictionaries = useDictionariesStore();
const activeKind = ref<DictionaryKind>('campuses');
const search = ref('');
const drawer = ref(false);
const draft = ref<DictionaryDraft>({});
const editing = ref(false);
const snackbar = ref({ visible: false, text: '' });

const tabs: DictionaryConfig[] = [
  { kind: 'campuses', title: 'Корпуса', headers: [{ title: 'Название', key: 'name' }, { title: 'Адрес', key: 'address' }] },
  {
    kind: 'rooms',
    title: 'Кабинеты',
    headers: [
      { title: 'Номер', key: 'number' },
      { title: 'Название', key: 'name' },
      { title: 'Вместимость', key: 'capacity' },
      { title: 'Тип', key: 'roomType' },
    ],
  },
  {
    kind: 'classes',
    title: 'Классы',
    headers: [
      { title: 'Параллель', key: 'parallel' },
      { title: 'Класс', key: 'className' },
      { title: 'Профиль', key: 'profile' },
      { title: 'Учеников', key: 'studentsCount' },
    ],
  },
  {
    kind: 'groups',
    title: 'Учебные группы',
    headers: [
      { title: 'Название', key: 'groupName' },
      { title: 'Тип', key: 'groupType' },
      { title: 'Учеников', key: 'studentsCount' },
    ],
  },
  {
    kind: 'subjects',
    title: 'Предметы',
    headers: [
      { title: 'Название', key: 'name' },
      { title: 'Кратко', key: 'shortName' },
      { title: 'Активен', key: 'isActive' },
    ],
  },
  {
    kind: 'teachers',
    title: 'Учителя',
    headers: [
      { title: 'Фамилия', key: 'lastName' },
      { title: 'Имя', key: 'firstName' },
      { title: 'Отчество', key: 'middleName' },
      { title: 'Email', key: 'email' },
    ],
  },
  {
    kind: 'slots',
    title: 'Временные слоты',
    headers: [
      { title: 'День', key: 'weekday' },
      { title: 'Урок', key: 'lessonNo' },
      { title: 'Начало', key: 'startTime' },
      { title: 'Окончание', key: 'endTime' },
    ],
  },
];

const activeConfig = computed(() => tabs.find((tab) => tab.kind === activeKind.value) ?? tabs[0]);
const drawerTitle = computed(() => (editing.value ? 'Редактирование записи' : 'Новая запись'));

const currentItems = computed<Record<string, unknown>[]>(() => {
  const source = {
    campuses: dictionaries.campuses,
    rooms: dictionaries.rooms,
    classes: dictionaries.classes,
    groups: dictionaries.groups,
    subjects: dictionaries.subjects,
    teachers: dictionaries.teachers,
    slots: dictionaries.slots.map((slot) => ({
      ...slot,
      weekday: weekdayLabels[slot.weekday],
    })),
  }[activeKind.value];

  return source.map((item) => ({ ...item })) as Record<string, unknown>[];
});

const campusItems = computed(() => dictionaries.campuses.map((item) => ({ title: item.name, value: item.id })));
const classItems = computed(() => dictionaries.classes.map((item) => ({ title: item.className, value: item.id })));
const weekdayItems = Object.entries(weekdayLabels).map(([value, title]) => ({ title, value: Number(value) }));
const groupTypeItems = [
  { title: 'Весь класс', value: 'full_class' },
  { title: 'Подгруппа', value: 'subgroup' },
  { title: 'Страта', value: 'strata' },
];

function openCreate() {
  editing.value = false;
  draft.value = {
    isActive: true,
    campusId: dictionaries.campuses[0]?.id,
    classId: dictionaries.classes[0]?.id,
    groupType: 'subgroup',
    weekday: 1,
  };
  drawer.value = true;
}

function openEdit(item: Record<string, unknown>) {
  editing.value = true;
  draft.value = findOriginal(String(item.id));
  drawer.value = true;
}

function findOriginal(id: string): DictionaryDraft {
  const collections = {
    campuses: dictionaries.campuses,
    rooms: dictionaries.rooms,
    classes: dictionaries.classes,
    groups: dictionaries.groups,
    subjects: dictionaries.subjects,
    teachers: dictionaries.teachers,
    slots: dictionaries.slots,
  };
  const item = collections[activeKind.value].find((entry) => entry.id === id);
  return item ? ({ ...item } as DictionaryDraft) : {};
}

function save() {
  dictionaries.saveEntity(activeKind.value, draft.value);
  drawer.value = false;
  snackbar.value = { visible: true, text: 'Запись справочника сохранена' };
}

function deleteItem(id: string) {
  dictionaries.deleteEntity(activeKind.value, id);
  snackbar.value = { visible: true, text: 'Запись удалена из mock-данных' };
}
</script>
