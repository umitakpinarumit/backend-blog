import { apiClient } from './client';
import type { Category, ApiResponse } from '@/types';

export const categoryApi = {
  getCategories: () =>
    apiClient.get<ApiResponse<Category[]>>('/categories'),

  getCategoryById: (id: string) =>
    apiClient.get<ApiResponse<Category>>(`/categories/${id}`),

  getCategoryBySlug: (slug: string) =>
    apiClient.get<ApiResponse<Category>>(`/categories/slug/${slug}`),
};

