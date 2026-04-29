import type {
  Campus,
  ConstraintRule,
  NotificationItem,
  Room,
  ScheduleLesson,
  ScheduleVersion,
  SchoolClass,
  Student,
  StudyGroup,
  Subject,
  Substitution,
  Teacher,
  TeachingAssignment,
  Tenant,
  TimeSlot,
  User,
} from '@/types/domain';

export const tenant: Tenant = {
  id: 'tenant-school-1795',
  slug: 'school-1795-losinoostrovskaya',
  displayName: 'ГБОУ Школа №1795 «Лосиноостровская»',
  status: 'active',
};

export const campuses: Campus[] = [
  {
    id: 'campus-open-23a',
    name: 'Корпус 1',
    address: 'Открытое шоссе, 23А',
  },
  {
    id: 'campus-additional',
    name: 'Корпус 2',
    address: 'Дополнительный учебный корпус',
  },
];

export const rooms: Room[] = [
  {
    id: 'room-301',
    campusId: 'campus-open-23a',
    number: '301',
    name: 'Компьютерный класс',
    capacity: 30,
    roomType: 'Информатика',
    isActive: true,
  },
  {
    id: 'room-305',
    campusId: 'campus-open-23a',
    number: '305',
    name: 'Обычный кабинет',
    capacity: 32,
    roomType: 'Универсальный',
    isActive: true,
  },
  {
    id: 'room-212',
    campusId: 'campus-additional',
    number: '212',
    name: 'Обычный кабинет',
    capacity: 28,
    roomType: 'Универсальный',
    isActive: true,
  },
  {
    id: 'room-104',
    campusId: 'campus-open-23a',
    number: '104',
    name: 'Кабинет физики',
    capacity: 30,
    roomType: 'Физика',
    isActive: true,
  },
];

export const schoolClasses: SchoolClass[] = [
  { id: 'class-6a', parallel: 6, className: '6А', studentsCount: 29, isActive: true },
  { id: 'class-6b', parallel: 6, className: '6Б', studentsCount: 28, isActive: true },
  { id: 'class-6g', parallel: 6, className: '6Г', studentsCount: 27, isActive: true },
  { id: 'class-7a', parallel: 7, className: '7А', studentsCount: 30, isActive: true },
  { id: 'class-8a', parallel: 8, className: '8А', profile: 'математический', studentsCount: 26, isActive: true },
  { id: 'class-9a', parallel: 9, className: '9А', profile: 'подготовка к ОГЭ', studentsCount: 25, isActive: true },
];

export const studyGroups: StudyGroup[] = [
  {
    id: 'group-6a-info-1',
    classId: 'class-6a',
    groupName: '6А / информатика / группа 1',
    groupType: 'subgroup',
    studentsCount: 15,
    isActive: true,
  },
  {
    id: 'group-6a-info-2',
    classId: 'class-6a',
    groupName: '6А / информатика / группа 2',
    groupType: 'subgroup',
    studentsCount: 14,
    isActive: true,
  },
  {
    id: 'group-6g-info-1',
    classId: 'class-6g',
    groupName: '6Г / информатика / группа 1',
    groupType: 'subgroup',
    studentsCount: 14,
    isActive: true,
  },
  {
    id: 'group-6g-info-2',
    classId: 'class-6g',
    groupName: '6Г / информатика / группа 2',
    groupType: 'subgroup',
    studentsCount: 13,
    isActive: true,
  },
  {
    id: 'group-8a-base',
    classId: 'class-8a',
    groupName: '8А / базовая группа',
    groupType: 'full_class',
    studentsCount: 26,
    isActive: true,
  },
  {
    id: 'group-9a-oge',
    classId: 'class-9a',
    groupName: '9А / подготовка к ОГЭ',
    groupType: 'strata',
    studentsCount: 18,
    isActive: true,
  },
];

export const subjects: Subject[] = [
  { id: 'subject-info', name: 'Информатика', shortName: 'Инф.', isActive: true },
  { id: 'subject-math', name: 'Математика', shortName: 'Мат.', isActive: true },
  { id: 'subject-russian', name: 'Русский язык', shortName: 'Рус.', isActive: true },
  { id: 'subject-english', name: 'Английский язык', shortName: 'Англ.', isActive: true },
  { id: 'subject-physics', name: 'Физика', shortName: 'Физ.', isActive: true },
  { id: 'subject-history', name: 'История', shortName: 'Ист.', isActive: true },
];

export const teachers: Teacher[] = [
  {
    id: 'teacher-kudryavtsev',
    lastName: 'Кудрявцев',
    firstName: 'Дмитрий',
    middleName: 'Юрьевич',
    email: 'kudryavtsev@school1795.ru',
    isActive: true,
  },
  {
    id: 'teacher-ivanova',
    lastName: 'Иванова',
    firstName: 'Мария',
    middleName: 'Сергеевна',
    email: 'ivanova@school1795.ru',
    isActive: true,
  },
  {
    id: 'teacher-petrov',
    lastName: 'Петров',
    firstName: 'Алексей',
    middleName: 'Игоревич',
    email: 'petrov@school1795.ru',
    isActive: true,
  },
  {
    id: 'teacher-smirnova',
    lastName: 'Смирнова',
    firstName: 'Анна',
    middleName: 'Павловна',
    email: 'smirnova@school1795.ru',
    isActive: true,
  },
];

const slotTemplates = [
  ['08:30', '09:15'],
  ['09:25', '10:10'],
  ['10:30', '11:15'],
  ['11:35', '12:20'],
  ['12:30', '13:15'],
  ['13:25', '14:10'],
] as const;

export const weekdays = [1, 2, 3, 4, 5, 6] as const;

export const timeSlots: TimeSlot[] = weekdays.flatMap((weekday) =>
  slotTemplates.map(([startTime, endTime], index) => ({
    id: `slot-${weekday}-${index + 1}`,
    weekday,
    lessonNo: index + 1,
    startTime,
    endTime,
  })),
);

export const teachingAssignments: TeachingAssignment[] = [
  {
    id: 'assign-6a-info-1',
    teacherId: 'teacher-kudryavtsev',
    subjectId: 'subject-info',
    classId: 'class-6a',
    studyGroupId: 'group-6a-info-1',
    weeklyHours: 2,
    preferredRoomId: 'room-301',
    preferredCampusId: 'campus-open-23a',
  },
  {
    id: 'assign-6a-info-2',
    teacherId: 'teacher-kudryavtsev',
    subjectId: 'subject-info',
    classId: 'class-6a',
    studyGroupId: 'group-6a-info-2',
    weeklyHours: 2,
    preferredRoomId: 'room-301',
    preferredCampusId: 'campus-open-23a',
  },
  {
    id: 'assign-6g-info-1',
    teacherId: 'teacher-kudryavtsev',
    subjectId: 'subject-info',
    classId: 'class-6g',
    studyGroupId: 'group-6g-info-1',
    weeklyHours: 2,
    preferredRoomId: 'room-301',
    preferredCampusId: 'campus-open-23a',
  },
  {
    id: 'assign-8a-math',
    teacherId: 'teacher-ivanova',
    subjectId: 'subject-math',
    classId: 'class-8a',
    studyGroupId: 'group-8a-base',
    weeklyHours: 5,
    preferredRoomId: 'room-305',
    preferredCampusId: 'campus-open-23a',
  },
  {
    id: 'assign-9a-physics',
    teacherId: 'teacher-petrov',
    subjectId: 'subject-physics',
    classId: 'class-9a',
    studyGroupId: 'group-9a-oge',
    weeklyHours: 3,
    preferredRoomId: 'room-104',
    preferredCampusId: 'campus-open-23a',
  },
  {
    id: 'assign-7a-russian',
    teacherId: 'teacher-smirnova',
    subjectId: 'subject-russian',
    classId: 'class-7a',
    weeklyHours: 4,
    preferredRoomId: 'room-212',
    preferredCampusId: 'campus-additional',
  },
];

export const constraintRules: ConstraintRule[] = [
  {
    id: 'constraint-even-load',
    scopeType: 'global',
    ruleType: 'even_load',
    weight: 80,
    description: 'Равномерно распределять сложные предметы по неделе',
    isActive: true,
  },
  {
    id: 'constraint-kudryavtsev-window',
    scopeType: 'teacher',
    scopeId: 'teacher-kudryavtsev',
    ruleType: 'preferred_time_window',
    weight: 70,
    description: 'Информатику ставить преимущественно на 2-4 урок',
    isActive: true,
  },
  {
    id: 'constraint-minimize-gaps',
    scopeType: 'teacher',
    ruleType: 'minimize_gaps',
    weight: 60,
    description: 'Сокращать окна в расписании учителей',
    isActive: true,
  },
  {
    id: 'constraint-room-104',
    scopeType: 'room',
    scopeId: 'room-104',
    ruleType: 'unwanted_time_window',
    weight: 45,
    description: 'Не ставить физику в 104 кабинете шестым уроком',
    isActive: false,
  },
];

export const scheduleVersions: ScheduleVersion[] = [
  {
    id: 'version-published',
    title: 'Основное расписание, 4 четверть',
    status: 'published',
    qualityScore: 91,
    createdAt: '2026-04-20T08:15:00.000Z',
  },
  {
    id: 'version-generated',
    title: 'Автоматическая версия от 24 апреля',
    status: 'generated',
    qualityScore: 86,
    createdAt: '2026-04-24T11:40:00.000Z',
  },
  {
    id: 'version-draft',
    title: 'Ручные корректировки для замены учителя',
    status: 'draft',
    qualityScore: 78,
    createdAt: '2026-04-26T15:30:00.000Z',
  },
];

export const scheduleLessons: ScheduleLesson[] = [
  {
    id: 'lesson-6a-info-mon-2',
    scheduleVersionId: 'version-published',
    slotId: 'slot-1-2',
    classId: 'class-6a',
    studyGroupId: 'group-6a-info-1',
    subjectId: 'subject-info',
    teacherId: 'teacher-kudryavtsev',
    roomId: 'room-301',
    status: 'planned',
  },
  {
    id: 'lesson-6a-info-wed-3',
    scheduleVersionId: 'version-published',
    slotId: 'slot-3-3',
    classId: 'class-6a',
    studyGroupId: 'group-6a-info-2',
    subjectId: 'subject-info',
    teacherId: 'teacher-kudryavtsev',
    roomId: 'room-301',
    status: 'changed',
  },
  {
    id: 'lesson-6g-info-tue-4',
    scheduleVersionId: 'version-published',
    slotId: 'slot-2-4',
    classId: 'class-6g',
    studyGroupId: 'group-6g-info-1',
    subjectId: 'subject-info',
    teacherId: 'teacher-kudryavtsev',
    roomId: 'room-301',
    status: 'planned',
  },
  {
    id: 'lesson-8a-math-mon-3',
    scheduleVersionId: 'version-published',
    slotId: 'slot-1-3',
    classId: 'class-8a',
    studyGroupId: 'group-8a-base',
    subjectId: 'subject-math',
    teacherId: 'teacher-ivanova',
    roomId: 'room-305',
    status: 'planned',
  },
  {
    id: 'lesson-8a-math-thu-2',
    scheduleVersionId: 'version-published',
    slotId: 'slot-4-2',
    classId: 'class-8a',
    studyGroupId: 'group-8a-base',
    subjectId: 'subject-math',
    teacherId: 'teacher-ivanova',
    roomId: 'room-305',
    status: 'planned',
  },
  {
    id: 'lesson-9a-physics-tue-5',
    scheduleVersionId: 'version-published',
    slotId: 'slot-2-5',
    classId: 'class-9a',
    studyGroupId: 'group-9a-oge',
    subjectId: 'subject-physics',
    teacherId: 'teacher-petrov',
    roomId: 'room-104',
    status: 'conflict',
  },
  {
    id: 'lesson-7a-russian-fri-1',
    scheduleVersionId: 'version-published',
    slotId: 'slot-5-1',
    classId: 'class-7a',
    subjectId: 'subject-russian',
    teacherId: 'teacher-smirnova',
    roomId: 'room-212',
    status: 'planned',
  },
  {
    id: 'lesson-9a-history-fri-4',
    scheduleVersionId: 'version-published',
    slotId: 'slot-5-4',
    classId: 'class-9a',
    subjectId: 'subject-history',
    teacherId: 'teacher-smirnova',
    roomId: 'room-212',
    status: 'planned',
  },
];

export const substitutions: Substitution[] = [
  {
    id: 'substitution-physics-1',
    scheduleLessonId: 'lesson-9a-physics-tue-5',
    actualDate: '2026-04-30',
    reason: 'Учитель на городском методическом семинаре',
    status: 'published',
    replacementTeacherId: 'teacher-kudryavtsev',
    replacementRoomId: 'room-104',
    createdAt: '2026-04-28T10:10:00.000Z',
    publishedAt: '2026-04-28T10:25:00.000Z',
  },
  {
    id: 'substitution-russian-1',
    scheduleLessonId: 'lesson-7a-russian-fri-1',
    actualDate: '2026-05-01',
    reason: 'Корректировка расписания из-за школьного мероприятия',
    status: 'draft',
    replacementTeacherId: 'teacher-ivanova',
    replacementRoomId: 'room-305',
    createdAt: '2026-04-29T08:45:00.000Z',
  },
];

export const notifications: NotificationItem[] = [
  {
    id: 'note-optimization-complete',
    title: 'Оптимизация завершена',
    message: 'Версия расписания получила оценку качества 91%.',
    type: 'schedule',
    createdAt: '2026-04-29T08:30:00.000Z',
    isRead: false,
  },
  {
    id: 'note-substitution-published',
    title: 'Опубликована замена',
    message: 'Для 9А назначена замена по физике на 30 апреля.',
    type: 'substitution',
    createdAt: '2026-04-28T10:25:00.000Z',
    isRead: false,
  },
  {
    id: 'note-dictionaries',
    title: 'Проверка справочников',
    message: 'Все обязательные справочники заполнены.',
    type: 'system',
    createdAt: '2026-04-27T13:15:00.000Z',
    isRead: true,
  },
];

export const students: Student[] = [
  {
    id: 'student-sokolov',
    fullName: 'Соколов Артем Павлович',
    classId: 'class-6a',
    studyGroupId: 'group-6a-info-1',
  },
  {
    id: 'student-volkova',
    fullName: 'Волкова Елизавета Андреевна',
    classId: 'class-8a',
    studyGroupId: 'group-8a-base',
  },
];

export const users: User[] = [
  {
    id: 'user-school-admin',
    login: 'admin',
    fullName: 'Орлова Наталья Викторовна',
    role: 'school_admin',
    tenantId: tenant.id,
  },
  {
    id: 'user-dispatcher',
    login: 'dispatcher',
    fullName: 'Мельников Сергей Андреевич',
    role: 'dispatcher',
    tenantId: tenant.id,
  },
  {
    id: 'user-teacher',
    login: 'teacher',
    fullName: 'Кудрявцев Дмитрий Юрьевич',
    role: 'teacher',
    tenantId: tenant.id,
    linkedTeacherId: 'teacher-kudryavtsev',
  },
  {
    id: 'user-student',
    login: 'student',
    fullName: 'Соколов Артем Павлович',
    role: 'student',
    tenantId: tenant.id,
    linkedStudentId: 'student-sokolov',
  },
  {
    id: 'user-parent',
    login: 'parent',
    fullName: 'Соколова Ирина Михайловна',
    role: 'parent',
    tenantId: tenant.id,
    linkedStudentId: 'student-sokolov',
  },
];

export const importExportHistory = [
  {
    id: 'operation-export-xlsx',
    title: 'Экспорт основного расписания в XLSX',
    status: 'Файл сформирован',
    createdAt: '2026-04-29T09:05:00.000Z',
  },
  {
    id: 'operation-import-workload',
    title: 'Импорт учебной нагрузки',
    status: 'Проверено 6 записей',
    createdAt: '2026-04-26T16:20:00.000Z',
  },
];
