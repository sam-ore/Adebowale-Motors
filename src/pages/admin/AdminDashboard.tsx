import { useState } from 'react';
import {  useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mockCars } from '../../api/cars';
import type { Car } from '../../types/car';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [cars, setCars] = useState<Car[]>(mockCars);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/admin');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this car?')) {
      setCars(cars.filter(car => car.id !== id));
    }
  };

  const handleAddCar = (newCar: Omit<Car, 'id'>) => {
    const carWithId = {
      ...newCar,
      id: String(Date.now()),
    };
    setCars([...cars, carWithId]);
    setShowAddForm(false);
  };

  const handleEditCar = (updatedCar: Car) => {
    setCars(cars.map(car => car.id === updatedCar.id ? updatedCar : car));
    setEditingCar(null);
  };

  return (
    <div className="min-h-screen bg-black text-white py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">
              Admin <span className="text-blue-400">Dashboard</span>
            </h1>
            <p className="text-gray-400 text-sm">Manage your car inventory</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowAddForm(true)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-all hover:scale-105"
            >
              + Add Car
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg font-medium transition-all"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-900 rounded-xl p-4 border border-white/5">
            <p className="text-gray-400 text-sm">Total Cars</p>
            <p className="text-2xl font-bold text-white">{cars.length}</p>
          </div>
          <div className="bg-gray-900 rounded-xl p-4 border border-white/5">
            <p className="text-gray-400 text-sm">New Cars</p>
            <p className="text-2xl font-bold text-green-400">
              {cars.filter(c => c.condition === 'new').length}
            </p>
          </div>
          <div className="bg-gray-900 rounded-xl p-4 border border-white/5">
            <p className="text-gray-400 text-sm">Used Cars</p>
            <p className="text-2xl font-bold text-orange-400">
              {cars.filter(c => c.condition === 'used').length}
            </p>
          </div>
        </div>

        {/* Car List */}
        <div className="bg-gray-900 rounded-xl border border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-800">
                <tr>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Image</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Make/Model</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Year</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Price</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Condition</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {cars.map((car) => (
                  <tr key={car.id} className="border-t border-white/5 hover:bg-white/5">
                    <td className="px-4 py-3">
                      <img 
                        src={car.images[0]} 
                        alt={car.model}
                        className="w-16 h-12 object-cover rounded"
                      />
                    </td>
                    <td className="px-4 py-3 font-medium">
                      {car.make} {car.model}
                    </td>
                    <td className="px-4 py-3 text-gray-400">{car.year}</td>
                    <td className="px-4 py-3 text-blue-400 font-bold">
                      ₦{car.price.toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        car.condition === 'new' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'
                      }`}>
                        {car.condition}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditingCar(car)}
                          className="px-3 py-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded text-xs transition-all"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(car.id)}
                          className="px-3 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded text-xs transition-all"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Car Modal */}
      {showAddForm && (
        <CarFormModal
          onClose={() => setShowAddForm(false)}
          onSave={handleAddCar}
        />
      )}

      {/* Edit Car Modal */}
      {editingCar && (
        <CarFormModal
          car={editingCar}
          onClose={() => setEditingCar(null)}
          onSave={handleEditCar}
        />
      )}
    </div>
  );
};

// Car Form Modal Component
const CarFormModal = ({ 
  car, 
  onClose, 
  onSave 
}: { 
  car?: Car; 
  onClose: () => void; 
  onSave: (car: any) => void;
}) => {
  const [formData, setFormData] = useState({
    make: car?.make || '',
    model: car?.model || '',
    year: car?.year || 2024,
    price: car?.price || 0,
    condition: car?.condition || 'new',
    transmission: car?.transmission || 'automatic',
    mileage: car?.mileage || '',
    description: car?.description || '',
    features: car?.features?.join(', ') || '',
    images: car?.images?.join(', ') || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const carData = {
      ...formData,
      mileage: formData.mileage ? Number(formData.mileage) : undefined,
      price: Number(formData.price),
      year: Number(formData.year),
      features: formData.features.split(',').map(f => f.trim()).filter(Boolean),
      images: formData.images.split(',').map(f => f.trim()).filter(Boolean),
      id: car?.id || String(Date.now()),
    };
    onSave(carData);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gray-900 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/5"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">
            {car ? 'Edit Car' : 'Add New Car'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-300 text-sm mb-1">Make *</label>
              <input
                type="text"
                required
                value={formData.make}
                onChange={(e) => setFormData({...formData, make: e.target.value})}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-300 text-sm mb-1">Model *</label>
              <input
                type="text"
                required
                value={formData.model}
                onChange={(e) => setFormData({...formData, model: e.target.value})}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-300 text-sm mb-1">Year *</label>
              <input
                type="number"
                required
                value={formData.year}
                onChange={(e) => setFormData({...formData, year: Number(e.target.value)})}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-300 text-sm mb-1">Price (₦) *</label>
              <input
                type="number"
                required
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: Number(e.target.value)})}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-300 text-sm mb-1">Condition *</label>
              <select
                value={formData.condition}
                onChange={(e) => setFormData({...formData, condition: e.target.value as 'new' | 'used'})}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              >
                <option value="new">New</option>
                <option value="used">Used</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-300 text-sm mb-1">Transmission</label>
              <select
                value={formData.transmission}
                onChange={(e) => setFormData({...formData, transmission: e.target.value as 'manual' | 'automatic'})}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              >
                <option value="automatic">Automatic</option>
                <option value="manual">Manual</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-gray-300 text-sm mb-1">Mileage (optional)</label>
            <input
              type="number"
              value={formData.mileage}
              onChange={(e) => setFormData({...formData, mileage: e.target.value})}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              placeholder="e.g. 35000"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm mb-1">Description *</label>
            <textarea
              required
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm mb-1">Features (comma separated)</label>
            <input
              type="text"
              value={formData.features}
              onChange={(e) => setFormData({...formData, features: e.target.value})}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              placeholder="LED headlights, Apple CarPlay, Sunroof"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm mb-1">Image URLs (comma separated)</label>
            <input
              type="text"
              value={formData.images}
              onChange={(e) => setFormData({...formData, images: e.target.value})}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all"
            >
              {car ? 'Update Car' : 'Add Car'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;