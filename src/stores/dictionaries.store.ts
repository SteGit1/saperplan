import { defineStore } from 'pinia';
import { dictionariesApi } from '@/services/api/dictionaries.api';
import { createId } from '@/services/api/mockApi';
import type {
  Campus,
  Room,
  SchoolClass,
  StudyGroup,
  Subject,
  Teacher,
  TeachingAssignment,
  TimeSlot,
} from '@/types/domain';

export type DictionaryKind =
  | 'campuses'
  | 'rooms'
  | 'classes'
  | 'groups'
  | 'subjects'
  | 'teachers'
  | 'slots';

export interface DictionaryDraft {
  id?: string;
  name?: string;
  address?: string;
  campusId?: string;
  number?: string;
  capacity?: number;
  roomType?: string;
  isActive?: boolean;
  parallel?: number;
  className?: string;
  profile?: string;
  studentsCount?: number;
  classId?: string;
  groupName?: string;
  groupType?: 'full_class' | 'subgroup' | 'strata';
  shortName?: string;
  lastName?: string;
  firstName?: string;
  middleName?: string;
  email?: string;
  weekday?: 1 | 2 | 3 | 4 | 5 | 6;
  lessonNo?: number;
  startTime?: string;
  endTime?: string;
}

export interface AssignmentDraft {
  id?: string;
  teacherId: string;
  subjectId: string;
  classId: string;
  studyGroupId?: string;
  weeklyHours: number;
  preferredRoomId?: string;
  preferredCampusId?: string;
}

export const useDictionariesStore = defineStore('dictionaries', {
  state: () => ({
    loaded: false,
    campuses: [] as Campus[],
    rooms: [] as Room[],
    classes: [] as SchoolClass[],
    groups: [] as StudyGroup[],
    subjects: [] as Subject[],
    teachers: [] as Teacher[],
    slots: [] as TimeSlot[],
    assignments: [] as TeachingAssignment[],
  }),

  getters: {
    teacherName: (state) => (id?: string) => {
      const teacher = state.teachers.find((item) => item.id === id);
      return teacher
        ? `${teacher.lastName} ${teacher.firstName} ${teacher.middleName ?? ''}`.trim()
        : 'Не назначен';
    },
    subjectName: (state) => (id?: string) =>
      state.subjects.find((item) => item.id === id)?.name ?? 'Предмет не найден',
    className: (state) => (id?: string) =>
      state.classes.find((item) => item.id === id)?.className ?? 'Класс не найден',
    groupName: (state) => (id?: string) =>
      state.groups.find((item) => item.id === id)?.groupName ?? 'Вся параллель',
    roomName: (state) => (id?: string) => {
      const room = state.rooms.find((item) => item.id === id);
      return room ? `${room.number} · ${room.name ?? room.roomType}` : 'Кабинет не найден';
    },
    campusName: (state) => (id?: string) =>
      state.campuses.find((item) => item.id === id)?.name ?? 'Корпус не выбран',
  },

  actions: {
    async load() {
      if (this.loaded) {
        return;
      }

      const response = await dictionariesApi.getDictionaries();
      this.campuses = response.data.campuses;
      this.rooms = response.data.rooms;
      this.classes = response.data.classes;
      this.groups = response.data.groups;
      this.subjects = response.data.subjects;
      this.teachers = response.data.teachers;
      this.slots = response.data.slots;
      this.assignments = response.data.assignments;
      this.loaded = true;
    },

    saveEntity(kind: DictionaryKind, draft: DictionaryDraft) {
      switch (kind) {
        case 'campuses':
          this.saveCampus(draft);
          break;
        case 'rooms':
          this.saveRoom(draft);
          break;
        case 'classes':
          this.saveClass(draft);
          break;
        case 'groups':
          this.saveGroup(draft);
          break;
        case 'subjects':
          this.saveSubject(draft);
          break;
        case 'teachers':
          this.saveTeacher(draft);
          break;
        case 'slots':
          this.saveSlot(draft);
          break;
      }
    },

    deleteEntity(kind: DictionaryKind, id: string) {
      const remove = <T extends { id: string }>(items: T[]) =>
        items.filter((item) => item.id !== id);

      if (kind === 'campuses') this.campuses = remove(this.campuses);
      if (kind === 'rooms') this.rooms = remove(this.rooms);
      if (kind === 'classes') this.classes = remove(this.classes);
      if (kind === 'groups') this.groups = remove(this.groups);
      if (kind === 'subjects') this.subjects = remove(this.subjects);
      if (kind === 'teachers') this.teachers = remove(this.teachers);
      if (kind === 'slots') this.slots = remove(this.slots);
    },

    saveCampus(draft: DictionaryDraft) {
      const entity: Campus = {
        id: draft.id ?? createId('campus'),
        name: draft.name ?? 'Новый корпус',
        address: draft.address,
      };
      this.upsert(this.campuses, entity);
    },

    saveRoom(draft: DictionaryDraft) {
      const entity: Room = {
        id: draft.id ?? createId('room'),
        campusId: draft.campusId ?? this.campuses[0]?.id ?? '',
        number: draft.number ?? '000',
        name: draft.name,
        capacity: Number(draft.capacity ?? 30),
        roomType: draft.roomType ?? 'Универсальный',
        isActive: draft.isActive ?? true,
      };
      this.upsert(this.rooms, entity);
    },

    saveClass(draft: DictionaryDraft) {
      const entity: SchoolClass = {
        id: draft.id ?? createId('class'),
        parallel: Number(draft.parallel ?? 6),
        className: draft.className ?? draft.name ?? 'Новый класс',
        profile: draft.profile,
        studentsCount: Number(draft.studentsCount ?? 25),
        isActive: draft.isActive ?? true,
      };
      this.upsert(this.classes, entity);
    },

    saveGroup(draft: DictionaryDraft) {
      const entity: StudyGroup = {
        id: draft.id ?? createId('group'),
        classId: draft.classId ?? this.classes[0]?.id ?? '',
        groupName: draft.groupName ?? draft.name ?? 'Новая группа',
        groupType: draft.groupType ?? 'subgroup',
        studentsCount: Number(draft.studentsCount ?? 12),
        isActive: draft.isActive ?? true,
      };
      this.upsert(this.groups, entity);
    },

    saveSubject(draft: DictionaryDraft) {
      const entity: Subject = {
        id: draft.id ?? createId('subject'),
        name: draft.name ?? 'Новый предмет',
        shortName: draft.shortName ?? draft.name?.slice(0, 4) ?? 'Пред.',
        isActive: draft.isActive ?? true,
      };
      this.upsert(this.subjects, entity);
    },

    saveTeacher(draft: DictionaryDraft) {
      const entity: Teacher = {
        id: draft.id ?? createId('teacher'),
        lastName: draft.lastName ?? 'Фамилия',
        firstName: draft.firstName ?? 'Имя',
        middleName: draft.middleName,
        email: draft.email,
        isActive: draft.isActive ?? true,
      };
      this.upsert(this.teachers, entity);
    },

    saveSlot(draft: DictionaryDraft) {
      const entity: TimeSlot = {
        id: draft.id ?? createId('slot'),
        weekday: draft.weekday ?? 1,
        lessonNo: Number(draft.lessonNo ?? 1),
        startTime: draft.startTime ?? '08:30',
        endTime: draft.endTime ?? '09:15',
      };
      this.upsert(this.slots, entity);
    },

    saveAssignment(draft: AssignmentDraft) {
      const entity: TeachingAssignment = {
        id: draft.id ?? createId('assign'),
        teacherId: draft.teacherId,
        subjectId: draft.subjectId,
        classId: draft.classId,
        studyGroupId: draft.studyGroupId,
        weeklyHours: Number(draft.weeklyHours),
        preferredRoomId: draft.preferredRoomId,
        preferredCampusId: draft.preferredCampusId,
      };
      this.upsert(this.assignments, entity);
    },

    deleteAssignment(id: string) {
      this.assignments = this.assignments.filter((item) => item.id !== id);
    },

    upsert<T extends { id: string }>(items: T[], entity: T) {
      const index = items.findIndex((item) => item.id === entity.id);
      if (index >= 0) {
        items.splice(index, 1, entity);
      } else {
        items.push(entity);
      }
    },
  },
});
