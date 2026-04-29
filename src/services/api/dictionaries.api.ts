import {
  campuses,
  rooms,
  schoolClasses,
  studyGroups,
  subjects,
  teachers,
  teachingAssignments,
  timeSlots,
} from '@/mocks/demoData';
import { mockDelay } from '@/services/api/mockApi';

export const dictionariesApi = {
  async getDictionaries() {
    return mockDelay({
      campuses: campuses.map((item) => ({ ...item })),
      rooms: rooms.map((item) => ({ ...item })),
      classes: schoolClasses.map((item) => ({ ...item })),
      groups: studyGroups.map((item) => ({ ...item })),
      subjects: subjects.map((item) => ({ ...item })),
      teachers: teachers.map((item) => ({ ...item })),
      slots: timeSlots.map((item) => ({ ...item })),
      assignments: teachingAssignments.map((item) => ({ ...item })),
    });
  },
};
