import { tenant } from '@/mocks/demoData';
import type { ApiResponse } from '@/types/api';

export function wrapResponse<T>(data: T): ApiResponse<T> {
  return {
    meta: {
      tenantId: tenant.id,
      generatedAt: new Date().toISOString(),
      nextCursor: null,
    },
    data,
  };
}

export async function mockDelay<T>(data: T, delayMs = 140): Promise<ApiResponse<T>> {
  await new Promise((resolve) => window.setTimeout(resolve, delayMs));
  return wrapResponse(data);
}

export function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
