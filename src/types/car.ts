export interface Car {
  _id: string;
  id?: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage?: number;
  condition: 'new' | 'used';
  fuelType?: 'petrol' | 'diesel' | 'electric' | 'hybrid';
  transmission: 'manual' | 'automatic';
  images: string[];
  description: string;
  features?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface FilterOptions {
  make: string;
  minPrice: number;
  maxPrice: number;
  condition: 'all' | 'new' | 'used';
  minYear?: number;
  maxYear?: number;
}

export interface AuthResponse {
  message: string;
  token: string;
  email: string;
}

export interface CarResponse {
  message: string;
  car: Car;
}