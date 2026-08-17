import { Link } from 'react-router-dom';
import type { Car } from '../../types/car';

interface CarCardProps {
  car: Car;
}

const CarCard = ({ car }: CarCardProps) => {
  // Use a reliable placeholder if no image
  const imageUrl = car.images?.[0] || 'https://placehold.co/600x400/1a1a1a/3b82f6?text=No+Image';

  return (
    <Link to={`/car/${car.id}`} className="block bg-gray-800 rounded-lg overflow-hidden hover:shadow-xl hover:shadow-blue-500/20 transition-all hover:scale-[1.02] h-full  flex-col">
      {/* Image Container */}
      <div className="relative h-52 overflow-hidden shrink-0 bg-gray-700">
        <img 
          src={imageUrl} 
          alt={`${car.make} ${car.model}`}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            // If image fails to load, show colored placeholder
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
            // Show a colored background with car name
            const parent = target.parentElement;
            if (parent) {
              parent.style.backgroundColor = '#1a1a1a';
              parent.innerHTML = `
                <div class="flex items-center justify-center h-full text-white text-center p-4">
                  <div>
                    <div class="text-4xl mb-2">🚗</div>
                    <div class="font-semibold">${car.make}</div>
                    <div class="text-sm text-gray-400">${car.model}</div>
                  </div>
                </div>
              `;
            }
          }}
        />
        {/* Condition Badge */}
        <span className={`absolute top-2 right-2 px-3 py-1 rounded-full text-xs font-bold uppercase ${
          car.condition === 'new' 
            ? 'bg-green-500 text-white' 
            : 'bg-orange-500 text-white'
        }`}>
          {car.condition}
        </span>
        
        {/* Year Badge */}
        <span className="absolute bottom-2 left-2 px-3 py-1 bg-black/70 text-white rounded-full text-xs font-bold">
          {car.year}
        </span>
      </div>
      
      {/* Content Container */}
      <div className="p-4 flex flex-col grow">
        {/* Title and Price */}
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-semibold text-white">
              {car.make} {car.model}
            </h3>
          </div>
          <p className="text-xl font-bold text-blue-400">
            ₦{car.price.toLocaleString()}
          </p>
        </div>
        
        {/* Car Details */}
        <div className="flex items-center gap-3 text-sm text-gray-400 mt-1 flex-wrap">
          {/* <span className="capitalize">{car.fuelType}</span> */}
          <span>•</span>
          {/* <span className="capitalize">{car.transmission}</span> */}
          {car.mileage && (
            <>
              <span>•</span>
              <span>{car.mileage.toLocaleString()} mi</span>
            </>
          )}
        </div>
        
        {/* Description */}
        {car.description && (
          <p className="text-gray-400 text-sm mt-2 line-clamp-2 grow">
            {car.description}
          </p>
        )}
        
        {/* View Details Button */}
        <div className="mt-3 pt-3 border-t border-gray-700">
          <span className="text-blue-400 hover:text-blue-300 text-sm font-medium inline-flex items-center gap-1">
            View Details 
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default CarCard;