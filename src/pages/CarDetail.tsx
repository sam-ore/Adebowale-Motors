import { useParams } from 'react-router-dom';
import { useCars } from '../hooks/useCars';

const CarDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { data: cars, isLoading } = useCars();
  
  const car = cars?.find(c => c.id === id);

  if (isLoading) return <div>Loading...</div>;
  if (!car) return <div>Car not found</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold">
        {car.make} {car.model}
      </h1>
      <p className="text-xl">${car.price}</p>
      <p>Condition: {car.condition}</p>
      <p>Year: {car.year}</p>
      {car.mileage && <p>Mileage: {car.mileage} miles</p>}
    </div>
  );
};

export default CarDetail;