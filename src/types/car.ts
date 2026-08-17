export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage?: number;
  condition: 'new' | 'used';
  images: string[];
  description: string;
}

export interface FilterOptions {
  make: string;
  minPrice: number;
  maxPrice: number;
  condition: 'all' | 'new' | 'used';
  fuelType: 'all' | 'petrol' | 'diesel' | 'electric' | 'hybrid';
}