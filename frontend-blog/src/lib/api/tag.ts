import { apiClient } from './client';
import type { Tag, ApiResponse } from '@/types';

export const tagApi = {
  getTags: () =>
    apiClient.get<ApiResponse<Tag[]>>('/tags'),

  getTagById: (id: string) =>
    apiClient.get<ApiResponse<Tag>>(`/tags/${id}`),

  getTagBySlug: (slug: string) =>
    apiClient.get<ApiResponse<Tag>>(`/tags/slug/${slug}`),
};

