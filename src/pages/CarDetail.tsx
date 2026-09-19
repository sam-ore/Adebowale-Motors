import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mockCars } from '../api/cars';

const CarDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState<'all' | 'interior' | 'exterior' | 'seats'>('all');
  
  // Find the car from mockCars using the ID
  const car = mockCars.find(c => c.id === id);
  
  // Get related cars (3 other cars, excluding current)
  const relatedCars = mockCars.filter(c => c.id !== id).slice(0, 3);

  // Sample additional images for interior, exterior, seats
  // In a real app, these would come from your data
  const getInteriorImages = () => {
    // You can add real interior images here
    return [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop',
    ];
  };

  const getExteriorImages = () => {
    // You can add real exterior images here
    return [
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552519507-88aa2dfa9fdb?w=800&h=600&fit=crop',
    ];
  };

  const getSeatImages = () => {
    // You can add real seat images here
    return [
      'https://images.unsplash.com/photo-1581540222194-d0fd2cda6b39?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop',
    ];
  };

  // Get images based on active tab
  const getDisplayImages = () => {
    const allImages = car?.images || [];
    
    switch (activeTab) {
      case 'interior':
        return getInteriorImages();
      case 'exterior':
        return getExteriorImages();
      case 'seats':
        return getSeatImages();
      default:
        return allImages;
    }
  };

  const displayImages = getDisplayImages();

  if (!car) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-white mb-4">Car not found</h2>
          <Link to="/inventory" className="text-[#C09861] hover:underline">
            ← Back to Inventory
          </Link>
        </div>
      </div>
    );
  }

  const mainImage = displayImages[selectedImage] || displayImages[0] || car.images[0];

  return (
    <div className="min-h-screen bg-black text-white py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link 
          to="/inventory" 
          className="inline-flex items-center text-[#C09861] hover:text-blue-300 mb-6 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Inventory
        </Link>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Images */}
          <div>
            {/* Image Tabs */}
            <div className="flex gap-2 mb-4 bg-gray-900 rounded-lg p-1">
              <button
                onClick={() => { setActiveTab('all'); setSelectedImage(0); }}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'all' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                All Photos
              </button>
              <button
                onClick={() => { setActiveTab('exterior'); setSelectedImage(0); }}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'exterior' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                Exterior
              </button>
              <button
                onClick={() => { setActiveTab('interior'); setSelectedImage(0); }}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'interior' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                Interior
              </button>
              <button
                onClick={() => { setActiveTab('seats'); setSelectedImage(0); }}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'seats' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                Seats
              </button>
            </div>

            {/* Main Image */}
            <motion.div 
              key={`${activeTab}-${selectedImage}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-900 rounded-2xl overflow-hidden mb-4"
            >
              <img 
                src={mainImage} 
                alt={`${car.make} ${car.model}`}
                className="w-full h-96 object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x600/1a1a1a/3b82f6?text=No+Image';
                }}
              />
            </motion.div>

            {/* Thumbnail Gallery */}
            {displayImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {displayImages.map((image, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedImage(index)}
                    className={`bg-gray-800 rounded-lg overflow-hidden transition-all ${
                      selectedImage === index 
                        ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-black' 
                        : 'hover:ring-1 hover:ring-gray-600'
                    }`}
                  >
                    <img 
                      src={image} 
                      alt={`${car.make} ${car.model} ${index + 1}`}
                      className="w-full h-20 object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200/1a1a1a/3b82f6?text=Image';
                      }}
                    />
                  </motion.button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column - Car Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-gray-900 rounded-2xl p-6 h-full"
            >
              {/* Title */}
              <div className="mb-4">
                <h1 className="text-3xl md:text-4xl font-bold text-white">
                  {car.make} {car.model}
                </h1>
                <p className="text-gray-400 text-lg">{car.year}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <p className="text-4xl md:text-5xl font-bold text-[#C09861]">
                  ₦{car.price.toLocaleString()}
                </p>
              </div>

              {/* Vehicle Specs Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-800 rounded-lg p-3">
                  <p className="text-gray-400 text-sm">Mileage</p>
                  <p className="text-white font-semibold">
                    {car.mileage ? `${car.mileage.toLocaleString()} mi` : 'New'}
                  </p>
                </div>
                <div className="bg-gray-800 rounded-lg p-3">
                  <p className="text-gray-400 text-sm">Condition</p>
                  <p className={`font-semibold ${
                    car.condition === 'new' ? 'text-green-400' : 'text-orange-400'
                  }`}>
                    {car.condition.charAt(0).toUpperCase() + car.condition.slice(1)}
                  </p>
                </div>
                <div className="bg-gray-800 rounded-lg p-3">
                  <p className="text-gray-400 text-sm">Transmission</p>
                  <p className="text-white font-semibold capitalize">{car.transmission}</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-3">
                  <p className="text-gray-400 text-sm">Body Type</p>
                  <p className="text-white font-semibold">Sedan</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <button className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all hover:scale-105">
                  📞 Contact Dealer
                </button>
                <button className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-all hover:scale-105">
                  💬 Chat on WhatsApp
                </button>
              </div>

              {/* Features */}
              {car.features && car.features.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Features</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {car.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-gray-300">
                        <span className="text-[#C09861] mr-2">✓</span>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Description Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 bg-gray-900 rounded-2xl p-6"
        >
          <h2 className="text-2xl font-bold text-white mb-3">Vehicle Description</h2>
          <p className="text-gray-300 leading-relaxed">{car.description}</p>
        </motion.div>

        {/* Related Vehicles */}
        {relatedCars.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12"
          >
            <h2 className="text-2xl font-bold text-white mb-6">You May Also Like</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedCars.map((relatedCar) => (
                <Link
                  key={relatedCar.id}
                  to={`/car/${relatedCar.id}`}
                  className="bg-gray-900 rounded-xl overflow-hidden hover:shadow-xl hover:shadow-blue-500/20 transition-all hover:scale-105"
                >
                  <img 
                    src={relatedCar.images[0]} 
                    alt={`${relatedCar.make} ${relatedCar.model}`}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://via.placeholder.com/600/1a1a1a/3b82f6?text=Car';
                    }}
                  />
                  <div className="p-4">
                    <h3 className="text-white font-semibold">
                      {relatedCar.make} {relatedCar.model}
                    </h3>
                    <p className="text-blue-400 font-bold">
                      ₦{relatedCar.price.toLocaleString()}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CarDetail;