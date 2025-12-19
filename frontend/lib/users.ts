import { apiRequest } from './api';
import { User } from '@/app/types/users';

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface CreateUserData {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface UpdateUserData {
  first_name?: string;
  last_name?: string;
  email?: string;
  password?: string;
  password_confirmation?: string;
}

export const usersService = {
  async getAll(page: number = 1): Promise<PaginatedResponse<User>> {
    return apiRequest<PaginatedResponse<User>>(`/users?page=${page}`);
  },

  async getById(id: number): Promise<User> {
    const response = await apiRequest<{ data: User }>(`/users/${id}`);
    return response.data;
  },

  async create(data: CreateUserData): Promise<User> {
    return apiRequest<User>('/users', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async update(id: number, data: UpdateUserData): Promise<User> {
    return apiRequest<User>(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async delete(id: number): Promise<void> {
    return apiRequest<void>(`/users/${id}`, {
      method: 'DELETE',
    });
  },
};
