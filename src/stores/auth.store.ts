import { defineStore } from 'pinia';
import { authApi } from '@/services/api/auth.api';
import type { Tenant, User, UserRole } from '@/types/domain';

const CURRENT_USER_KEY = 'saper-current-user';

function readStoredUser(): User | null {
  const raw = localStorage.getItem(CURRENT_USER_KEY);
  return raw ? (JSON.parse(raw) as User) : null;
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    tenant: null as Tenant | null,
    currentUser: readStoredUser(),
    users: [] as User[],
    loading: false,
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.currentUser),
    currentRole: (state): UserRole => state.currentUser?.role ?? 'student',
  },

  actions: {
    async bootstrap() {
      if (this.tenant && this.users.length > 0) {
        return;
      }

      this.loading = true;
      const [tenantResponse, usersResponse] = await Promise.all([
        authApi.getTenant(),
        authApi.getUsers(),
      ]);
      this.tenant = tenantResponse.data;
      this.users = usersResponse.data;
      this.loading = false;
    },

    async login(login: string) {
      const response = await authApi.loginByCredentials(login);
      this.currentUser = response.data;
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(response.data));
    },

    async loginAsRole(role: UserRole) {
      const response = await authApi.loginAsRole(role);
      this.currentUser = response.data;
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(response.data));
    },

    setRole(role: UserRole) {
      const user = this.users.find((item) => item.role === role) ?? this.currentUser;
      if (!user) {
        return;
      }

      this.currentUser = { ...user, role };
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(this.currentUser));
    },

    updateUserRole(userId: string, role: UserRole) {
      const user = this.users.find((item) => item.id === userId);
      if (!user) {
        return;
      }

      user.role = role;
      if (this.currentUser?.id === userId) {
        this.currentUser = { ...this.currentUser, role };
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(this.currentUser));
      }
    },

    logout() {
      this.currentUser = null;
      localStorage.removeItem(CURRENT_USER_KEY);
    },
  },
});
