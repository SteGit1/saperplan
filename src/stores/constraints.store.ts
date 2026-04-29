import { defineStore } from 'pinia';
import { constraintsApi } from '@/services/api/constraints.api';
import { createId } from '@/services/api/mockApi';
import type { ConstraintRule } from '@/types/domain';

export type ConstraintDraft = Omit<ConstraintRule, 'id'> & { id?: string };

export const useConstraintsStore = defineStore('constraints', {
  state: () => ({
    loaded: false,
    rules: [] as ConstraintRule[],
  }),

  actions: {
    async load() {
      if (this.loaded) {
        return;
      }

      const response = await constraintsApi.getConstraints();
      this.rules = response.data;
      this.loaded = true;
    },

    saveRule(draft: ConstraintDraft) {
      const rule: ConstraintRule = {
        ...draft,
        id: draft.id ?? createId('constraint'),
      };
      const index = this.rules.findIndex((item) => item.id === rule.id);
      if (index >= 0) {
        this.rules.splice(index, 1, rule);
      } else {
        this.rules.push(rule);
      }
    },

    deleteRule(id: string) {
      this.rules = this.rules.filter((item) => item.id !== id);
    },

    toggleRule(id: string) {
      const rule = this.rules.find((item) => item.id === id);
      if (rule) {
        rule.isActive = !rule.isActive;
      }
    },
  },
});
