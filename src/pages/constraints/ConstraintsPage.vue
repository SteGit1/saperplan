<template>
  <div class="saper-page">
    <PageHeader title="Ограничения" subtitle="Правила, которые учитывает mock-оптимизация расписания">
      <template #actions>
        <v-btn color="primary" prepend-icon="mdi-plus" @click="openCreate">Добавить ограничение</v-btn>
      </template>
    </PageHeader>

    <div class="dense-grid">
      <ConstraintCard
        v-for="rule in constraints.rules"
        :key="rule.id"
        :rule="rule"
        @edit="openEdit"
        @delete="deleteRule"
        @toggle="constraints.toggleRule"
      />
    </div>

    <EntityFormDrawer v-model="drawer" title="Ограничение" @save="save">
      <ConstraintEditor v-model="draft" />
    </EntityFormDrawer>

    <v-snackbar v-model="snackbar.visible" color="success">{{ snackbar.text }}</v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import EntityFormDrawer from '@/components/common/EntityFormDrawer.vue';
import PageHeader from '@/components/common/PageHeader.vue';
import ConstraintCard from '@/components/constraints/ConstraintCard.vue';
import ConstraintEditor from '@/components/constraints/ConstraintEditor.vue';
import {
  type ConstraintDraft,
  useConstraintsStore,
} from '@/stores/constraints.store';
import type { ConstraintRule } from '@/types/domain';

const constraints = useConstraintsStore();
const drawer = ref(false);
const draft = ref<ConstraintDraft>(createEmptyDraft());
const snackbar = ref({ visible: false, text: '' });

function createEmptyDraft(): ConstraintDraft {
  return {
    scopeType: 'global',
    ruleType: 'even_load',
    weight: 50,
    description: 'Новое ограничение расписания',
    isActive: true,
  };
}

function openCreate() {
  draft.value = createEmptyDraft();
  drawer.value = true;
}

function openEdit(rule: ConstraintRule) {
  draft.value = { ...rule };
  drawer.value = true;
}

function save() {
  constraints.saveRule(draft.value);
  drawer.value = false;
  snackbar.value = { visible: true, text: 'Ограничение сохранено' };
}

function deleteRule(id: string) {
  constraints.deleteRule(id);
  snackbar.value = { visible: true, text: 'Ограничение удалено' };
}
</script>
