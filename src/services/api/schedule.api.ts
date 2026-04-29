import { scheduleLessons, scheduleVersions } from '@/mocks/demoData';
import { mockDelay } from '@/services/api/mockApi';

export const scheduleApi = {
  async getSchedule() {
    return mockDelay({
      versions: scheduleVersions.map((item) => ({ ...item })),
      lessons: scheduleLessons.map((item) => ({ ...item })),
    });
  },
};
