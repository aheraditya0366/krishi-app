import { useState } from 'react';
import { Edit3, Plus, Trash2 } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { useKrishi } from '../context/KrishiContext';

const Crops: React.FC = () => {
  const { data, setData } = useKrishi();
  const [showModal, setShowModal] = useState(false);
  const [editingCrop, setEditingCrop] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    season: '',
    sowing: '',
    harvest: '',
    area: '',
    location: '',
  });

  const resetForm = () => {
    setFormData({ name: '', season: '', sowing: '', harvest: '', area: '', location: '' });
    setEditingCrop(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newCrop = {
      ...formData,
      id: editingCrop ? editingCrop.id : Date.now(),
      area: parseFloat(formData.area),
      status: 'Growing',
    };

    if (editingCrop) {
      setData(prev => ({
        ...prev,
        crops: prev.crops.map((crop: any) => (crop.id === editingCrop.id ? newCrop : crop)),
      }));
    } else {
      setData(prev => ({
        ...prev,
        crops: [...prev.crops, newCrop],
      }));
    }

    setShowModal(false);
    resetForm();
  };

  const handleEdit = (crop: any) => {
    setEditingCrop(crop);
    setFormData({ name: crop.name, season: crop.season, sowing: crop.sowing, harvest: crop.harvest, area: crop.area.toString(), location: crop.location });
    setShowModal(true);
  };

  const handleDelete = (cropId: number) => {
    if (window.confirm('Are you sure you want to delete this crop?')) {
      setData(prev => ({
        ...prev,
        crops: prev.crops.filter((crop: any) => crop.id !== cropId),
      }));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Crop Management</h2>
        <Button onClick={() => setShowModal(true)}>
          <Plus size={16} />
          Add New Crop
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Crop Name</th>
                <th className="text-left py-3 px-4">Season</th>
                <th className="text-left py-3 px-4">Sowing Date</th>
                <th className="text-left py-3 px-4">Harvest Date</th>
                <th className="text-left py-3 px-4">Area (acres)</th>
                <th className="text-left py-3 px-4">Location</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.crops.map((crop: any) => (
                <tr key={crop.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{crop.name}</td>
                  <td className="py-3 px-4">{crop.season}</td>
                  <td className="py-3 px-4">{crop.sowing}</td>
                  <td className="py-3 px-4">{crop.harvest}</td>
                  <td className="py-3 px-4">{crop.area}</td>
                  <td className="py-3 px-4">{crop.location}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${crop.status === 'Growing' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                      {crop.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(crop)} className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                        <Edit3 size={16} />
                      </button>
                      <button onClick={() => handleDelete(crop.id)} className="p-1 text-red-600 hover:bg-red-50 rounded">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          resetForm();
        }}
        title={editingCrop ? 'Edit Crop' : 'Add New Crop'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Crop Name</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Season</label>
            <select value={formData.season} onChange={(e) => setFormData({ ...formData, season: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" required>
              <option value="">Select Season</option>
              <option value="Kharif">Kharif</option>
              <option value="Rabi">Rabi</option>
              <option value="Zaid">Zaid</option>
              <option value="Annual">Annual</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sowing Date</label>
              <input type="date" value={formData.sowing} onChange={(e) => setFormData({ ...formData, sowing: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Harvest Date</label>
              <input type="date" value={formData.harvest} onChange={(e) => setFormData({ ...formData, harvest: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Area (acres)</label>
              <input type="number" step="0.1" value={formData.area} onChange={(e) => setFormData({ ...formData, area: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input type="text" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" required />
            </div>
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex-1">{editingCrop ? 'Update Crop' : 'Add Crop'}</Button>
            <Button type="button" variant="secondary" onClick={() => { setShowModal(false); resetForm(); }}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Crops;


