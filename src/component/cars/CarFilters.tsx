import { useFilterStore } from '../../store/filterStore';
import type { FilterOptions } from '../../types/car';

const CarFilters = () => {
  const { make, minPrice, maxPrice, condition,  setFilter } =
    useFilterStore();

  const handleChange = <K extends keyof FilterOptions>(
    key: K,
    value: FilterOptions[K]
  ) => {
    setFilter(key, value);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-gray-100 rounded">
      <input
        type="text"
        placeholder="Make"
        value={make}
        onChange={(e) => handleChange('make', e.target.value)}
        className="p-2 border rounded"
      />

      <input
        type="number"
        placeholder="Min Price"
        value={minPrice || ''}
        onChange={(e) => handleChange('minPrice', Number(e.target.value))}
        className="p-2 border rounded"
      />

      <input
        type="number"
        placeholder="Max Price"
        value={maxPrice || ''}
        onChange={(e) => handleChange('maxPrice', Number(e.target.value))}
        className="p-2 border rounded"
      />

      <select
        value={condition}
        onChange={(e) =>
          handleChange('condition', e.target.value as any)
        }
        className="p-2 border rounded"
      >
        <option value="all">All Conditions</option>
        <option value="new">New</option>
        <option value="used">Used</option>
      </select>
    </div>
  );
};

export default CarFilters;