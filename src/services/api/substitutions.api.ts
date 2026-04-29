import { substitutions } from '@/mocks/demoData';
import { mockDelay } from '@/services/api/mockApi';

export const substitutionsApi = {
  async getSubstitutions() {
    return mockDelay(substitutions.map((item) => ({ ...item })));
  },
};
