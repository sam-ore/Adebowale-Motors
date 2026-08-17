import { useQuery } from '@tanstack/react-query';
import { fetchCars } from '../api/cars';
import type { Car } from '../types/car';

export const useCars = () => {
  return useQuery<Car[]>({
    queryKey: ['cars'],
    queryFn: fetchCars,
  });
};