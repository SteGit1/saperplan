import { tenant, users } from '@/mocks/demoData';
import { mockDelay } from '@/services/api/mockApi';
import type { Tenant, User, UserRole } from '@/types/domain';

export const authApi = {
  async getTenant() {
    return mockDelay<Tenant>(tenant);
  },

  async getUsers() {
    return mockDelay<User[]>(users.map((user) => ({ ...user })));
  },

  async loginAsRole(role: UserRole) {
    const user = users.find((item) => item.role === role) ?? users[0];
    return mockDelay<User>({ ...user });
  },

  async loginByCredentials(login: string) {
    const normalized = login.trim().toLowerCase();
    const user = users.find((item) => item.login === normalized) ?? users[0];
    return mockDelay<User>({ ...user });
  },
};
