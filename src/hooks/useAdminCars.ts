import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';
import type {  CarResponse } from '../types/car';

export const useAddCar = () => {
  const queryClient = useQueryClient();

  return useMutation<CarResponse, Error, FormData>({
    mutationFn: async (formData: FormData) => {
      const { data } = await api.post<CarResponse>('/cars', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
    },
  });
};

export const useUpdateCar = () => {
  const queryClient = useQueryClient();

  return useMutation<CarResponse, Error, { id: string; formData: FormData }>({
    mutationFn: async ({ id, formData }) => {
      const { data } = await api.put<CarResponse>(`/cars/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
      queryClient.invalidateQueries({ queryKey: ['cars', variables.id] });
    },
  });
};

export const useDeleteCar = () => {
  const queryClient = useQueryClient();

  return useMutation<{ message: string }, Error, string>({
    mutationFn: async (id: string) => {
      const { data } = await api.delete<{ message: string }>(`/cars/${id}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
    },
  });
};