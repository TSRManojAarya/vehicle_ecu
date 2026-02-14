import React, { useState, useEffect, useContext } from 'react';
import toast from 'react-hot-toast';
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Car,
  X,
  AlertCircle
} from 'lucide-react';
import { Vehicle, VehicleStatus, UserRole } from '../types';
import { AuthContext } from '../App';
import client from '../api/client';

export const Vehicles: React.FC = () => {
  const { user } = useContext(AuthContext);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Vehicle>>({
    make: '',
    model: '',
    year: new Date().getFullYear(),
    vin: '',
    plateNumber: '',
    status: VehicleStatus.AVAILABLE,
    ownerId: '',
  });

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const res = await client.get('/vehicles');
      // Backend returns _id not id. We need to map or handle it.
      // Assuming we map it here or updating backend to return id.
      // Let's map _id to id for frontend compatibility
      const mappedVehicles = res.data.map((v: any) => ({
        ...v,
        id: v._id,
      }));
      setVehicles(mappedVehicles);
      setError(null);
    } catch (err) {
      console.error("Failed to fetch vehicles", err);
      setError("Failed to load vehicles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const filteredVehicles = vehicles.filter(v =>
    v.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.plateNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({
      make: '',
      model: '',
      year: new Date().getFullYear(),
      vin: '',
      plateNumber: '',
      status: VehicleStatus.AVAILABLE,
      ownerId: user?.id || '', // Default to current user or empty
    });
    setIsModalOpen(true);
  };

  const openEditModal = (vehicle: Vehicle) => {
    setEditingId(vehicle.id);
    setFormData(vehicle);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      try {
        await client.delete(`/vehicles/${id}`);
        setVehicles(vehicles.filter(v => v.id !== id));
        toast.success('Vehicle deleted successfully');
      } catch (err) {
        console.error("Failed to delete vehicle", err);
        alert("Failed to delete vehicle");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.make || !formData.model) return;

    try {
      if (editingId) {
        const res = await client.put(`/vehicles/${editingId}`, formData);
        const updatedVehicle = { ...res.data, id: res.data._id };
        setVehicles(vehicles.map(v => v.id === editingId ? updatedVehicle : v));
        toast.success('Vehicle updated successfully');
      } else {
        const payload = {
          ...formData,
          // specific fields required by backend if any
          ownerId: formData.ownerId || user?.id, // Ensure ownerId is set
          imageUrl: `https://picsum.photos/id/${Math.floor(Math.random() * 200)}/100/100` // Mock image for now
        };
        const res = await client.post('/vehicles', payload);
        const newVehicle = { ...res.data, id: res.data._id };
        setVehicles([newVehicle, ...vehicles]);
        toast.success('Vehicle added successfully');
      }
      setIsModalOpen(false);
      setEditingId(null);
    } catch (err) {
      console.error("Failed to save vehicle", err);
      alert("Failed to save vehicle");
    }
  };

  const getStatusColor = (status: VehicleStatus) => {
    switch (status) {
      case VehicleStatus.AVAILABLE: return 'bg-green-100 text-green-800';
      case VehicleStatus.IN_USE: return 'bg-blue-100 text-blue-800';
      case VehicleStatus.MAINTENANCE: return 'bg-yellow-100 text-yellow-800';
      case VehicleStatus.RETIRED: return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const canEdit = user?.role === UserRole.ADMIN || user?.role === UserRole.MANAGER || user?.role === UserRole.TECHNICIAN;

  if (loading) return <div className="p-4">Loading vehicles...</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vehicles</h1>
          <p className="mt-1 text-sm text-gray-500">Manage fleet vehicles and customer cars.</p>
        </div>
        {canEdit && (
          <button
            onClick={openAddModal}
            className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Vehicle
          </button>
        )}
      </div>

      <div className="bg-white shadow-sm border border-gray-100 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm text-gray-900"
              placeholder="Search vehicles by make, model, or plate..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-2">
            <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none">
              <Filter className="h-4 w-4 mr-2 text-gray-500" />
              Filter
            </button>
          </div>
        </div>

        <ul className="divide-y divide-gray-200">
          {filteredVehicles.map((vehicle) => (
            <li key={vehicle.id} className="hover:bg-gray-50 transition-colors">
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center min-w-0">
                    <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-gray-200 overflow-hidden">
                      {vehicle.imageUrl ? (
                        <img src={vehicle.imageUrl} alt={`${vehicle.make} ${vehicle.model}`} className="h-full w-full object-cover" />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center">
                          <Car className="h-6 w-6 text-gray-400" />
                        </div>
                      )}
                    </div>
                    <div className="ml-4 truncate">
                      <div className="flex items-center">
                        <h3 className="text-lg font-medium text-blue-600 truncate">{vehicle.make} {vehicle.model}</h3>
                        <span className="ml-2 text-sm text-gray-500">({vehicle.year})</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-xs mr-2">{vehicle.plateNumber}</span>
                        <span className="truncate">VIN: {vehicle.vin}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-end sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 ml-4">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(vehicle.status)}`}>
                      {vehicle.status}
                    </span>
                    {canEdit && (
                      <div className="flex items-center space-x-2">
                        <button onClick={() => openEditModal(vehicle)} className="text-gray-400 hover:text-blue-600">
                          <Edit className="h-5 w-5" />
                        </button>
                        <button onClick={() => handleDelete(vehicle.id)} className="text-gray-400 hover:text-red-600">
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </li>
          ))}
          {filteredVehicles.length === 0 && (
            <li className="px-4 py-8 text-center text-gray-500 flex flex-col items-center">
              <Car className="h-10 w-10 text-gray-300 mb-2" />
              <p>No vehicles found matching your criteria.</p>
            </li>
          )}
        </ul>
      </div>

      {/* Add/Edit Vehicle Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75" onClick={() => setIsModalOpen(false)}></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    {editingId ? 'Edit Vehicle' : 'Add New Vehicle'}
                  </h3>
                  <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-500">
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Make *</label>
                      <input type="text" name="make" value={formData.make} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Model *</label>
                      <input type="text" name="model" value={formData.model} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Year</label>
                      <input type="number" name="year" value={formData.year} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Status</label>
                      <select name="status" value={formData.status} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white">
                        {Object.values(VehicleStatus).map(status => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">VIN</label>
                    <input type="text" name="vin" value={formData.vin} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Plate Number</label>
                    <input type="text" name="plateNumber" value={formData.plateNumber} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900 bg-white" />
                  </div>
                  <div className="mt-5 sm:mt-6">
                    <button type="submit" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none sm:text-sm">
                      {editingId ? 'Save Changes' : 'Add Vehicle'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};