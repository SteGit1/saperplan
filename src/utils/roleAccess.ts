import type { UserRole } from '@/types/domain';

export interface NavigationItem {
  title: string;
  to: string;
  icon: string;
  roles: UserRole[];
}

export const roleLabels: Record<UserRole, string> = {
  system_admin: 'Системный администратор',
  school_admin: 'Администратор школы',
  dispatcher: 'Ответственный за расписание',
  teacher: 'Учитель',
  student: 'Ученик',
  parent: 'Родитель',
};

export const navigationItems: NavigationItem[] = [
  {
    title: 'Панель управления',
    to: '/app/dashboard',
    icon: 'mdi-view-dashboard-outline',
    roles: ['school_admin', 'dispatcher'],
  },
  {
    title: 'Расписание',
    to: '/app/schedule',
    icon: 'mdi-calendar-month-outline',
    roles: ['school_admin', 'dispatcher', 'teacher', 'student', 'parent'],
  },
  {
    title: 'Версии расписания',
    to: '/app/schedule/versions',
    icon: 'mdi-source-branch',
    roles: ['school_admin', 'dispatcher'],
  },
  {
    title: 'Справочники',
    to: '/app/dictionaries',
    icon: 'mdi-table-cog',
    roles: ['school_admin', 'dispatcher'],
  },
  {
    title: 'Учебная нагрузка',
    to: '/app/workload',
    icon: 'mdi-clipboard-list-outline',
    roles: ['school_admin', 'dispatcher'],
  },
  {
    title: 'Ограничения',
    to: '/app/constraints',
    icon: 'mdi-tune-variant',
    roles: ['school_admin', 'dispatcher'],
  },
  {
    title: 'Замены',
    to: '/app/substitutions',
    icon: 'mdi-swap-horizontal',
    roles: ['school_admin', 'dispatcher', 'teacher', 'student', 'parent'],
  },
  {
    title: 'Импорт / экспорт',
    to: '/app/import-export',
    icon: 'mdi-tray-arrow-down',
    roles: ['school_admin', 'dispatcher', 'teacher', 'student', 'parent'],
  },
  {
    title: 'Организация',
    to: '/app/organization',
    icon: 'mdi-domain',
    roles: ['school_admin'],
  },
  {
    title: 'Пользователи',
    to: '/app/users',
    icon: 'mdi-account-multiple-outline',
    roles: ['school_admin'],
  },
  {
    title: 'Уведомления',
    to: '/app/notifications',
    icon: 'mdi-bell-outline',
    roles: ['school_admin', 'dispatcher', 'teacher', 'student', 'parent'],
  },
  {
    title: 'Профиль',
    to: '/app/profile',
    icon: 'mdi-account-circle-outline',
    roles: ['school_admin', 'dispatcher', 'teacher', 'student', 'parent'],
  },
];

export function getNavigationForRole(role: UserRole): NavigationItem[] {
  return navigationItems.filter((item) => item.roles.includes(role));
}

export function canAccessPath(role: UserRole, path: string): boolean {
  if (path === '/app' || path === '/app/dashboard') {
    return role === 'school_admin' || role === 'dispatcher';
  }

  const route = navigationItems.find((item) => item.to === path);
  return route ? route.roles.includes(role) : true;
}

export function getStartPathForRole(role: UserRole): string {
  return getNavigationForRole(role)[0]?.to ?? '/app/profile';
}
