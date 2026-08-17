import { useState, useEffect } from 'react';
import { mockCars } from '../api/cars';
import type { Car } from '../types/car';

export const useAdminCars = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load from localStorage or use mock data
    const savedCars = localStorage.getItem('adminCars');
    if (savedCars) {
      setCars(JSON.parse(savedCars));
    } else {
      setCars(mockCars);
      localStorage.setItem('adminCars', JSON.stringify(mockCars));
    }
    setLoading(false);
  }, []);

  const saveCars = (updatedCars: Car[]) => {
    setCars(updatedCars);
    localStorage.setItem('adminCars', JSON.stringify(updatedCars));
  };

  const addCar = (car: Omit<Car, 'id'>) => {
    const newCar = { ...car, id: String(Date.now()) };
    const updated = [...cars, newCar];
    saveCars(updated);
    return newCar;
  };

  const updateCar = (updatedCar: Car) => {
    const updated = cars.map(c => c.id === updatedCar.id ? updatedCar : c);
    saveCars(updated);
  };

  const deleteCar = (id: string) => {
    const updated = cars.filter(c => c.id !== id);
    saveCars(updated);
  };

  return { cars, loading, addCar, updateCar, deleteCar };
};