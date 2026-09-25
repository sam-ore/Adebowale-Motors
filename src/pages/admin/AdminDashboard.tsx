import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCars } from '../../hooks/useCars';
import { useAddCar, useUpdateCar, useDeleteCar } from '../../hooks/useAdminCars';
import type { Car } from '../../types/car';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { data: cars, isLoading } = useCars();
  const addCarMutation = useAddCar();
  const updateCarMutation = useUpdateCar();
  const deleteCarMutation = useDeleteCar();

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('isAdmin');
    navigate('/admin');
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this car?')) return;
    try {
      await deleteCarMutation.mutateAsync(id);
      showNotification('success', 'Car deleted successfully!');
    } catch (error: any) {
      showNotification(
        'error',
        error.response?.data?.error || 'Failed to delete car'
      );
    }
  };

  const handleAddCar = async (formData: FormData) => {
    try {
      await addCarMutation.mutateAsync(formData);
      showNotification('success', 'Car added successfully!');
      setShowAddForm(false);
    } catch (error: any) {
      showNotification(
        'error',
        error.response?.data?.error || 'Failed to add car'
      );
    }
  };

  const handleEditCar = async (id: string, formData: FormData) => {
    try {
      await updateCarMutation.mutateAsync({ id, formData });
      showNotification('success', 'Car updated successfully!');
      setEditingCar(null);
    } catch (error: any) {
      showNotification(
        'error',
        error.response?.data?.error || 'Failed to update car'
      );
    }
  };

  return (
    <div className="min-h-screen bg-black text-white py-8">
      <div className="container mx-auto px-4">
        <AnimatePresence>
          {notification && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${
                notification.type === 'success'
                  ? 'bg-green-500 text-white'
                  : 'bg-red-500 text-white'
              }`}
            >
              {notification.message}
            </motion.div>
          )}
        </AnimatePresence>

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
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-all"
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
            <p className="text-2xl font-bold">{cars?.length || 0}</p>
          </div>
          <div className="bg-gray-900 rounded-xl p-4 border border-white/5">
            <p className="text-gray-400 text-sm">New Cars</p>
            <p className="text-2xl font-bold text-green-400">
              {cars?.filter((c) => c.condition === 'new').length || 0}
            </p>
          </div>
          <div className="bg-gray-900 rounded-xl p-4 border border-white/5">
            <p className="text-gray-400 text-sm">Used Cars</p>
            <p className="text-2xl font-bold text-orange-400">
              {cars?.filter((c) => c.condition === 'used').length || 0}
            </p>
          </div>
        </div>

        {/* Car List */}
        {isLoading ? (
          <div className="text-center py-12 text-gray-400">Loading cars...</div>
        ) : (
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
                  {cars?.map((car) => (
                    <tr
                      key={car._id || car.id}
                      className="border-t border-white/5 hover:bg-white/5"
                    >
                      <td className="px-4 py-3">
                        <img
                          src={car.images[0]}
                          alt={car.model}
                          className="w-16 h-12 object-cover rounded"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              'https://via.placeholder.com/100/1a1a1a/3b82f6?text=Car';
                          }}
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
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            car.condition === 'new'
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-orange-500/20 text-orange-400'
                          }`}
                        >
                          {car.condition}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => setEditingCar(car)}
                            className="px-3 py-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded text-xs"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(car._id || car.id || '')}
                            className="px-3 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded text-xs"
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
        )}
      </div>

      {showAddForm && (
        <CarFormModal
          onClose={() => setShowAddForm(false)}
          onSave={handleAddCar}
        />
      )}

      {editingCar && (
        <CarFormModal
          car={editingCar}
          onClose={() => setEditingCar(null)}
          onSave={(formData) =>
            handleEditCar(editingCar._id || editingCar.id || '', formData)
          }
        />
      )}
    </div>
  );
};

// Car Form Modal
interface CarFormModalProps {
  car?: Car;
  onClose: () => void;
  onSave: (formData: FormData) => void;
}

const CarFormModal = ({ car, onClose, onSave }: CarFormModalProps) => {
  const [formData, setFormData] = useState({
    make: car?.make || '',
    model: car?.model || '',
    year: car?.year || new Date().getFullYear(),
    price: car?.price || 0,
    condition: car?.condition || ('new' as 'new' | 'used'),
    fuelType: car?.fuelType || ('petrol' as 'petrol' | 'diesel' | 'electric' | 'hybrid'),
    transmission: car?.transmission || ('automatic' as 'manual' | 'automatic'),
    mileage: car?.mileage || '',
    description: car?.description || '',
    features: car?.features?.join(', ') || '',
  });

  const [newImages, setNewImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>(
    car?.images || []
  );
  const [saving, setSaving] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setNewImages([...newImages, ...files]);

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
    if (index >= (car?.images?.length || 0)) {
      const newIndex = index - (car?.images?.length || 0);
      setNewImages((prev) => prev.filter((_, i) => i !== newIndex));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const data = new FormData();
    data.append('make', formData.make);
    data.append('model', formData.model);
    data.append('year', String(formData.year));
    data.append('price', String(formData.price));
    data.append('condition', formData.condition);
    data.append('fuelType', formData.fuelType);
    data.append('transmission', formData.transmission);
    if (formData.mileage) data.append('mileage', String(formData.mileage));
    data.append('description', formData.description);
    data.append(
      'features',
      JSON.stringify(
        formData.features
          .split(',')
          .map((f) => f.trim())
          .filter(Boolean)
      )
    );

    const existingImages = imagePreviews.filter(
      (img) => !img.startsWith('data:')
    );
    data.append('existingImages', JSON.stringify(existingImages));

    newImages.forEach((image) => {
      data.append('images', image);
    });

    onSave(data);
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gray-900 rounded-2xl p-6 max-w-2xl w-full my-8 border border-white/5"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">
            {car ? 'Edit Car' : 'Add New Car'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-300 text-sm mb-1">Make *</label>
              <input
                type="text"
                required
                value={formData.make}
                onChange={(e) => setFormData({ ...formData, make: e.target.value })}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-300 text-sm mb-1">Model *</label>
              <input
                type="text"
                required
                value={formData.model}
                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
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
                onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-300 text-sm mb-1">Price (₦) *</label>
              <input
                type="number"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-300 text-sm mb-1">Condition *</label>
              <select
                value={formData.condition}
                onChange={(e) =>
                  setFormData({ ...formData, condition: e.target.value as 'new' | 'used' })
                }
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
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    transmission: e.target.value as 'manual' | 'automatic',
                  })
                }
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              >
                <option value="automatic">Automatic</option>
                <option value="manual">Manual</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-300 text-sm mb-1">Fuel Type</label>
              <select
                value={formData.fuelType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    fuelType: e.target.value as 'petrol' | 'diesel' | 'electric' | 'hybrid',
                  })
                }
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              >
                <option value="petrol">Petrol</option>
                <option value="diesel">Diesel</option>
                <option value="electric">Electric</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-300 text-sm mb-1">Mileage</label>
              <input
                type="number"
                value={formData.mileage}
                onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                placeholder="e.g. 35000"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-300 text-sm mb-1">Description *</label>
            <textarea
              required
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm mb-1">
              Features (comma separated)
            </label>
            <input
              type="text"
              value={formData.features}
              onChange={(e) => setFormData({ ...formData, features: e.target.value })}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              placeholder="LED headlights, Apple CarPlay, Sunroof"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-gray-300 text-sm mb-1">
              Upload Images
            </label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageChange}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700"
            />
            
            {/* Image Previews */}
            {imagePreviews.length > 0 && (
              <div className="grid grid-cols-4 gap-2 mt-3">
                {imagePreviews.map((preview, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={preview}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-20 object-cover rounded border border-white/10"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all disabled:opacity-50"
            >
              {saving ? 'Saving...' : car ? 'Update Car' : 'Add Car'}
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