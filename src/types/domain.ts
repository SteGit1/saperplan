export type UUID = string;

export type UserRole =
  | 'system_admin'
  | 'school_admin'
  | 'dispatcher'
  | 'teacher'
  | 'student'
  | 'parent';

export interface Tenant {
  id: UUID;
  slug: string;
  displayName: string;
  status: 'pending' | 'active' | 'blocked';
}

export interface User {
  id: UUID;
  login: string;
  fullName: string;
  role: UserRole;
  tenantId: UUID;
  linkedTeacherId?: UUID;
  linkedStudentId?: UUID;
}

export interface Campus {
  id: UUID;
  name: string;
  address?: string;
}

export interface Room {
  id: UUID;
  campusId: UUID;
  number: string;
  name?: string;
  capacity: number;
  roomType: string;
  isActive: boolean;
}

export interface SchoolClass {
  id: UUID;
  parallel: number;
  className: string;
  profile?: string;
  studentsCount: number;
  isActive: boolean;
}

export interface StudyGroup {
  id: UUID;
  classId: UUID;
  groupName: string;
  groupType: 'full_class' | 'subgroup' | 'strata';
  studentsCount: number;
  isActive: boolean;
}

export interface Subject {
  id: UUID;
  name: string;
  shortName: string;
  isActive: boolean;
}

export interface Teacher {
  id: UUID;
  lastName: string;
  firstName: string;
  middleName?: string;
  email?: string;
  isActive: boolean;
}

export interface TimeSlot {
  id: UUID;
  weekday: 1 | 2 | 3 | 4 | 5 | 6;
  lessonNo: number;
  startTime: string;
  endTime: string;
}

export interface TeachingAssignment {
  id: UUID;
  teacherId: UUID;
  subjectId: UUID;
  classId: UUID;
  studyGroupId?: UUID;
  weeklyHours: number;
  preferredRoomId?: UUID;
  preferredCampusId?: UUID;
}

export interface ConstraintRule {
  id: UUID;
  scopeType: 'teacher' | 'class' | 'group' | 'room' | 'global';
  scopeId?: UUID;
  ruleType:
    | 'preferred_time_window'
    | 'unwanted_time_window'
    | 'even_load'
    | 'minimize_gaps';
  weight: number;
  description: string;
  isActive: boolean;
}

export interface ScheduleVersion {
  id: UUID;
  title: string;
  status: 'draft' | 'generated' | 'published' | 'archived';
  qualityScore?: number;
  createdAt: string;
}

export interface ScheduleLesson {
  id: UUID;
  scheduleVersionId: UUID;
  slotId: UUID;
  classId: UUID;
  studyGroupId?: UUID;
  subjectId: UUID;
  teacherId: UUID;
  roomId: UUID;
  status: 'planned' | 'changed' | 'conflict';
}

export interface Substitution {
  id: UUID;
  scheduleLessonId: UUID;
  actualDate: string;
  reason: string;
  status: 'draft' | 'published' | 'cancelled';
  replacementTeacherId?: UUID;
  replacementRoomId?: UUID;
  createdAt: string;
  publishedAt?: string;
}

export interface NotificationItem {
  id: UUID;
  title: string;
  message: string;
  type: 'schedule' | 'substitution' | 'system';
  createdAt: string;
  isRead: boolean;
}

export interface Student {
  id: UUID;
  fullName: string;
  classId: UUID;
  studyGroupId?: UUID;
}

export type ScheduleViewMode = 'group' | 'teacher' | 'room';

export type OptimizationStatus = 'idle' | 'running' | 'completed' | 'error';
