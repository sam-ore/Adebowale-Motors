import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';
import type { Car } from '../types/car';

const fetchCars = async (): Promise<Car[]> => {
  const { data } = await api.get<Car[]>('/cars');
  return data;
};

const fetchCarById = async (id: string): Promise<Car> => {
  const { data } = await api.get<Car>(`/cars/${id}`);
  return data;
};

export const useCars = () => {
  return useQuery<Car[]>({
    queryKey: ['cars'],
    queryFn: fetchCars,
    staleTime: 30000,
    refetchOnWindowFocus: true,
  });
};

export const useCar = (id: string) => {
  return useQuery<Car>({
    queryKey: ['cars', id],
    queryFn: () => fetchCarById(id),
    enabled: !!id,
  });
};