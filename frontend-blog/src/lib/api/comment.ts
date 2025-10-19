import { apiClient } from './client';
import type { Comment, CreateCommentData, ApiResponse } from '@/types';

export const commentApi = {
  getCommentsByBlogId: (blogId: string) =>
    apiClient.get<ApiResponse<Comment[]>>(`/comments/blog/${blogId}`),

  createComment: (data: CreateCommentData) =>
    apiClient.post<ApiResponse<Comment>>('/comments', data),

  updateComment: (id: string, content: string) =>
    apiClient.put<ApiResponse<Comment>>(`/comments/${id}`, { content }),

  deleteComment: (id: string) =>
    apiClient.delete(`/comments/${id}`),

  likeComment: (id: string) =>
    apiClient.post(`/comments/${id}/like`),
};

