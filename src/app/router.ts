import { createRouter, createWebHistory } from 'vue-router';
import AppLayout from '@/layouts/AppLayout.vue';
import AuthLayout from '@/layouts/AuthLayout.vue';
import LoginPage from '@/pages/auth/LoginPage.vue';
import RegisterOrganizationPage from '@/pages/auth/RegisterOrganizationPage.vue';
import ConstraintsPage from '@/pages/constraints/ConstraintsPage.vue';
import DashboardPage from '@/pages/dashboard/DashboardPage.vue';
import DictionariesPage from '@/pages/dictionaries/DictionariesPage.vue';
import ImportExportPage from '@/pages/importExport/ImportExportPage.vue';
import NotificationsPage from '@/pages/notifications/NotificationsPage.vue';
import OrganizationPage from '@/pages/organization/OrganizationPage.vue';
import ProfilePage from '@/pages/profile/ProfilePage.vue';
import SchedulePage from '@/pages/schedule/SchedulePage.vue';
import ScheduleVersionsPage from '@/pages/schedule/ScheduleVersionsPage.vue';
import SubstitutionCreatePage from '@/pages/substitutions/SubstitutionCreatePage.vue';
import SubstitutionsPage from '@/pages/substitutions/SubstitutionsPage.vue';
import UsersPage from '@/pages/users/UsersPage.vue';
import WorkloadPage from '@/pages/workload/WorkloadPage.vue';
import { useAuthStore } from '@/stores/auth.store';
import { canAccessPath, getStartPathForRole } from '@/utils/roleAccess';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/auth/login',
    },
    {
      path: '/auth',
      component: AuthLayout,
      children: [
        { path: '', redirect: '/auth/login' },
        { path: 'login', component: LoginPage },
        { path: 'register-organization', component: RegisterOrganizationPage },
      ],
    },
    {
      path: '/app',
      component: AppLayout,
      children: [
        { path: '', redirect: '/app/dashboard' },
        { path: 'dashboard', component: DashboardPage },
        { path: 'schedule', component: SchedulePage },
        { path: 'schedule/versions', component: ScheduleVersionsPage },
        { path: 'substitutions', component: SubstitutionsPage },
        { path: 'substitutions/create', component: SubstitutionCreatePage },
        { path: 'dictionaries', component: DictionariesPage },
        { path: 'workload', component: WorkloadPage },
        { path: 'constraints', component: ConstraintsPage },
        { path: 'organization', component: OrganizationPage },
        { path: 'users', component: UsersPage },
        { path: 'notifications', component: NotificationsPage },
        { path: 'import-export', component: ImportExportPage },
        { path: 'profile', component: ProfilePage },
      ],
    },
  ],
});

router.beforeEach(async (to) => {
  const auth = useAuthStore();
  await auth.bootstrap();

  if (to.path.startsWith('/app') && !auth.isAuthenticated) {
    return '/auth/login';
  }

  if (to.path.startsWith('/app') && auth.currentUser && !canAccessPath(auth.currentUser.role, to.path)) {
    return getStartPathForRole(auth.currentUser.role);
  }

  if (to.path.startsWith('/auth') && auth.isAuthenticated) {
    return getStartPathForRole(auth.currentRole);
  }

  return true;
});

export default router;
