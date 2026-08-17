import type { Car } from '../types/car';

export const mockCars: Car[] = [
  {
    id: '1',
    make: 'Toyota',
    model: 'Camry',
    year: 2023,
    price: 4334304000 ,
    condition: 'new',
    // fuelType: 'hybrid',
    // transmission: 'automatic',
    images: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&h=400&fit=crop'
    ],
    description: 'Brand new Toyota Camry with advanced safety features and hybrid efficiency.',
    // features: ['LED headlights', 'Apple CarPlay', 'Adaptive cruise control'],
  },
  {
    id: '2',
    make: 'Honda',
    model: 'Civic',
    year: 2020,
    price: 29798340,
    mileage: 35000,
    condition: 'used',
    // fuelType: 'petrol',
    // transmission: 'manual',
    images: [
      'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=600&h=400&fit=crop'
    ],
    description: 'Well-maintained Honda Civic with low mileage and one owner.',
    // features: ['Sunroof', 'Alloy wheels', 'Bluetooth'],
  },
  {
    id: '3',
    make: 'BMW',
    model: 'X5',
    year: 2022,
    price: 88040550,
    condition: 'new',
    // fuelType: 'diesel',
    // transmission: 'automatic',
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop'
    ],
    description: 'Luxury SUV with premium features and powerful diesel engine.',
    // features: ['Leather seats', 'Panoramic roof', '360° camera'],
  },
  {
    id: '4',
    make: 'Mercedes',
    model: 'C-Class',
    year: 2021,
    price: 65000,
    mileage: 20000,
    condition: 'used',
    // fuelType: 'petrol',
    // transmission: 'automatic',
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop'
    ],
    description: 'Elegant and powerful sedan with luxury features.',
    // features: ['Leather seats', 'Navigation', 'Premium sound'],
  },
  {
    id: '5',
    make: 'Tesla',
    model: 'Model 3',
    year: 2023,
    price: 55000,
    condition: 'new',
    // fuelType: 'electric',
    // transmission: 'automatic',
    images: [
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&h=400&fit=crop'
    ],
    description: 'Electric performance with cutting-edge technology.',
    // features: ['Autopilot', 'Glass roof', '15" touchscreen'],
  },
  {
    id: '6',
    make: 'Lexus',
    model: 'RX 350',
    year: 2020,
    price: 38000,
    mileage: 28000,
    condition: 'used',
    // fuelType: 'hybrid',
    // transmission: 'automatic',
    images: [
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&h=400&fit=crop'
    ],
    description: 'Luxury hybrid SUV with excellent reliability.',
    // features: ['Leather seats', 'Premium audio', 'Heated seats'],
  },
];

export const fetchCars = (): Promise<Car[]> => {
  return Promise.resolve(mockCars);
};

export const fetchCarById = (id: string): Promise<Car | undefined> => {
  return Promise.resolve(mockCars.find(car => car.id === id));
};