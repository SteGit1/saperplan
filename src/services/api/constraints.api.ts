import { constraintRules } from '@/mocks/demoData';
import { mockDelay } from '@/services/api/mockApi';

export const constraintsApi = {
  async getConstraints() {
    return mockDelay(constraintRules.map((item) => ({ ...item })));
  },
};
