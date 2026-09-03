import { useState } from 'react';
import { useCars } from '../hooks/useCars';
// import CarCard from '../components/cars/CarCard';
// import CarFilters from '../components/cars/CarFilters';
import { useFilterStore } from '../store/filterStore';
import { motion } from 'framer-motion';
import CarCard from '../component/cars/CarCard';
import CarFilters from '../component/cars/CarFilters';

const Inventory = () => {
  const { data: cars, isLoading } = useCars();
  const { make, minPrice, maxPrice, condition,  } = useFilterStore();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter cars based on selected filters
  const filteredCars = cars?.filter(car => {
    let match = true;
    
    if (make && !car.make.toLowerCase().includes(make.toLowerCase())) {
      match = false;
    }
    if (condition !== 'all' && car.condition !== condition) {
      match = false;
    }
    // if (fuelType !== 'all' && car.fuelType !== fuelType) {
    //   match = false;
    // }
    if (minPrice && car.price < minPrice) {
      match = false;
    }
    if (maxPrice && car.price > maxPrice) {
      match = false;
    }
    
    return match;
  });

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Our <span className="text-[#C09861]">Inventory</span>
          </h1>
          <p className="text-gray-400 mt-2">
            {filteredCars?.length || 0} cars available
          </p>
        </motion.div>

        {/* Filters and View Toggle */}
        <div className="mb-8">
          <CarFilters />
          
          {/* View Toggle */}
          <div className="flex justify-end mt-4 gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded ${
                viewMode === 'grid' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 rounded ${
                viewMode === 'list' 
                  ? 'bg-[#C09861] text-white' 
                  : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
              }`}
            >
              List
            </button>
          </div>
        </div>

        {/* Car Grid/List */}
        {isLoading ? (
          <div className={`grid ${
            viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1'
          } gap-6`}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-gray-800 rounded-lg h-80 animate-pulse"></div>
            ))}
          </div>
        ) : filteredCars && filteredCars.length > 0 ? (
          <div className={`grid ${
            viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1'
          } gap-6`}>
            {filteredCars.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <CarCard car={car} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-400 text-xl">No cars found matching your filters</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-4 text-[#C09861] hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Inventory;