import { api } from './client';
import type { AuthResponse } from '../types/car';

export const loginAdmin = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  const { data } = await api.post<AuthResponse>('/auth/login', {
    email,
    password,
  });
  return data;
};