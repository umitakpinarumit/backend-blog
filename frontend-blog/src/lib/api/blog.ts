import { apiClient } from './client';
import type { Blog, CreateBlogData, UpdateBlogData, ApiResponse, PaginatedResponse } from '@/types';

export const blogApi = {
  getBlogs: (params?: {
    page?: number;
    limit?: number;
    search?: string;
    category?: string;
    tag?: string;
    sort?: string;
  }) => apiClient.get<PaginatedResponse<Blog>>('/blogs', { params }),

  getBlogById: (id: string) =>
    apiClient.get<ApiResponse<Blog>>(`/blogs/${id}`),

  getBlogBySlug: (slug: string) =>
    apiClient.get<ApiResponse<Blog>>(`/blogs/slug/${slug}`),

  createBlog: (data: CreateBlogData) =>
    apiClient.post<ApiResponse<Blog>>('/blogs', data),

  updateBlog: (id: string, data: UpdateBlogData) =>
    apiClient.put<ApiResponse<Blog>>(`/blogs/${id}`, data),

  deleteBlog: (id: string) =>
    apiClient.delete(`/blogs/${id}`),

  likeBlog: (id: string) =>
    apiClient.post<ApiResponse<{ likesCount: number; isLiked: boolean }>>(`/blogs/${id}/like`),

  incrementView: (id: string) =>
    apiClient.post(`/blogs/${id}/view`),

  getSimilarBlogs: (id: string) =>
    apiClient.get<ApiResponse<Blog[]>>(`/blogs/${id}/similar`),

  uploadImage: (file: File) => {
    const formData = new FormData();
    formData.append('blogImage', file);
    return apiClient.post('/blogs/upload-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

