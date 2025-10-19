import { apiClient } from './client';
import type { LoginCredentials, RegisterData, User, ApiResponse } from '@/types';

export const authApi = {
  login: (credentials: LoginCredentials) =>
    apiClient.post<ApiResponse<User>>('/auth/login', credentials),

  register: (data: RegisterData) =>
    apiClient.post<ApiResponse<User>>('/auth/register', data),

  getCurrentUser: () =>
    apiClient.get<ApiResponse<User>>('/auth/me'),

  logout: () =>
    apiClient.post('/auth/logout'),

  updateProfile: (data: Partial<User>) =>
    apiClient.put<ApiResponse<User>>('/auth/updatedetails', data),

  updatePassword: (currentPassword: string, newPassword: string) =>
    apiClient.put('/auth/updatepassword', { currentPassword, newPassword }),
};

