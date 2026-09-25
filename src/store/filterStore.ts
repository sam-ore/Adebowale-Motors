import { create } from 'zustand';
import type { FilterOptions } from '../types/car';

interface FilterStore extends FilterOptions {
  setFilter: <K extends keyof FilterOptions>(
    key: K,
    value: FilterOptions[K]
  ) => void;

  resetFilters: () => void;
}

const defaultFilters: FilterOptions = {
  make: '',
  minPrice: 0,
  maxPrice: 100000000,
  condition: 'all',
  // fuelType: 'hybrid',
};

export const useFilterStore = create<FilterStore>((set) => ({
  ...defaultFilters,

  setFilter: (key, value) =>
    set((state) => ({
      ...state,
      [key]: value,
    })),

  resetFilters: () => set(defaultFilters),
}));