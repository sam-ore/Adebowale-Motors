import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCar } from '../hooks/useCars';
// import { useCars } from '../hooks/useCars';

const CarDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { data: car, isLoading, error } = useCar(id || '');
  // const { data: allCars } = useCars();
  const [selectedImage, setSelectedImage] = useState(0);

  // const relatedCar = allCars?.filter(c => (c._id || c.id) !== id).slice(0, 3) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (error || !car) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center">
        <h2 className="text-2xl text-white mb-4">Car not found</h2>
        <Link to="/inventory" className="text-blue-400 hover:underline">
          ← Back to Inventory
        </Link>
      </div>
    );
  }

  const mainImage = car.images?.[selectedImage] || car.images?.[0] || 'https://via.placeholder.com/800x600/1a1a1a/3b82f6?text=No+Image';

  // ... rest of your existing CarDetail code
  // Just update to use car._id || car.id for IDs
   return (
    <div className="min-h-screen bg-black text-white py-8">
      <div className="container mx-auto px-4">
        <Link to="/inventory" className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-6">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Inventory
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Images */}
          <div>
            <motion.div 
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-gray-900 rounded-2xl overflow-hidden mb-4"
            >
              <img 
                src={mainImage} 
                alt={`${car.make} ${car.model}`}
                className="w-full h-96 object-cover"
              />
            </motion.div>

            {car.images && car.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {car.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`bg-gray-800 rounded-lg overflow-hidden transition-all ${
                      selectedImage === index 
                        ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-black' 
                        : 'hover:ring-1 hover:ring-gray-600'
                    }`}
                  >
                    <img src={image} alt={`${car.model} ${index + 1}`} className="w-full h-20 object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="bg-gray-900 rounded-2xl p-6">
            <h1 className="text-3xl font-bold mb-2">{car.make} {car.model}</h1>
            <p className="text-gray-400 mb-4">{car.year}</p>
            <p className="text-4xl font-bold text-blue-400 mb-6">
              ₦{car.price.toLocaleString()}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-800 p-3 rounded">
                <p className="text-gray-400 text-sm">Mileage</p>
                <p className="font-semibold">{car.mileage ? `${car.mileage.toLocaleString()} mi` : 'New'}</p>
              </div>
              <div className="bg-gray-800 p-3 rounded">
                <p className="text-gray-400 text-sm">Condition</p>
                <p className="font-semibold capitalize">{car.condition}</p>
              </div>
              <div className="bg-gray-800 p-3 rounded">
                <p className="text-gray-400 text-sm">Transmission</p>
                <p className="font-semibold capitalize">{car.transmission}</p>
              </div>
              <div className="bg-gray-800 p-3 rounded">
                <p className="text-gray-400 text-sm">Fuel Type</p>
                <p className="font-semibold capitalize">{car.fuelType || 'Petrol'}</p>
              </div>
            </div>

            <div className="flex gap-3 mb-6">
              <button className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-all">
                📞 Contact Dealer
              </button>
              <button className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition-all">
                💬 WhatsApp
              </button>
            </div>

            {car.features && car.features.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-3">Features</h3>
                <div className="grid grid-cols-2 gap-2">
                  {car.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-gray-300">
                      <span className="text-blue-400 mr-2">✓</span>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 bg-gray-900 rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-3">Vehicle Description</h2>
          <p className="text-gray-300 leading-relaxed">{car.description}</p>
        </div>
      </div>
    </div>
  );
};

export default CarDetail




