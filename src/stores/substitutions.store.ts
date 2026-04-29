import { defineStore } from 'pinia';
import { substitutionsApi } from '@/services/api/substitutions.api';
import { createId } from '@/services/api/mockApi';
import type { Substitution } from '@/types/domain';

export type SubstitutionDraft = Omit<Substitution, 'id' | 'createdAt' | 'status'> & {
  status?: Substitution['status'];
};

export const useSubstitutionsStore = defineStore('substitutions', {
  state: () => ({
    loaded: false,
    substitutions: [] as Substitution[],
  }),

  getters: {
    todayCount: (state) =>
      state.substitutions.filter((item) => item.actualDate === new Date().toISOString().slice(0, 10))
        .length,
  },

  actions: {
    async load() {
      if (this.loaded) {
        return;
      }

      const response = await substitutionsApi.getSubstitutions();
      this.substitutions = response.data;
      this.loaded = true;
    },

    createSubstitution(draft: SubstitutionDraft) {
      const substitution: Substitution = {
        ...draft,
        id: createId('substitution'),
        status: draft.status ?? 'draft',
        createdAt: new Date().toISOString(),
      };
      this.substitutions.unshift(substitution);
      return substitution;
    },

    publish(id: string) {
      const substitution = this.substitutions.find((item) => item.id === id);
      if (!substitution) {
        return;
      }

      substitution.status = 'published';
      substitution.publishedAt = new Date().toISOString();
    },
  },
});
