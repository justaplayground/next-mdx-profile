export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const API_ENDPOINTS = {
  reactions: (slug: string) => `${API_BASE_URL}/api/reactions/${slug}`,
  shares: (slug: string) => `${API_BASE_URL}/api/shares/${slug}`,
  views: (slug: string) => `${API_BASE_URL}/api/views/${slug}`,
  content: (slug?: string) =>
    slug
      ? `${API_BASE_URL}/api/content/${slug}`
      : `${API_BASE_URL}/api/content`,
  contentLatest: `${API_BASE_URL}/api/content/latest`,
  activity: `${API_BASE_URL}/api/activity`,
} as const;
