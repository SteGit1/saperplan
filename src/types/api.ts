export interface ApiMeta {
  tenantId?: string;
  generatedAt: string;
  nextCursor?: string | null;
}

export interface ApiResponse<T> {
  meta: ApiMeta;
  data: T;
}
