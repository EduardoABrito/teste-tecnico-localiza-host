export const URLS = {
  LIST: '/clients',
  DETAIL: (id: string) => `/clients/${id}`,
  CREATE: '/clients',
  UPDATE: (id: string) => `/clients/${id}`,
  DELETE: (id: string) => `/clients/${id}`,
} as const
