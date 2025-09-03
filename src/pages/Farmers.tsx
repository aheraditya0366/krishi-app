import { useState } from 'react';
import { Edit3, Plus, Trash2 } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { useKrishi } from '../context/KrishiContext';

const Farmers: React.FC = () => {
  const { data, setData } = useKrishi();
  const [showModal, setShowModal] = useState(false);
  const [editingFarmer, setEditingFarmer] = useState<any>(null);
  const [formData, setFormData] = useState({ name: '', mobile: '', landSize: '', crops: '', address: '' });

  const resetForm = () => {
    setFormData({ name: '', mobile: '', landSize: '', crops: '', address: '' });
    setEditingFarmer(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newFarmer = {
      ...formData,
      id: editingFarmer ? editingFarmer.id : Date.now(),
      landSize: parseFloat(formData.landSize),
      crops: formData.crops.split(',').map(crop => crop.trim()),
    };

    if (editingFarmer) {
      setData(prev => ({
        ...prev,
        farmers: prev.farmers.map((farmer: any) => (farmer.id === editingFarmer.id ? newFarmer : farmer)),
      }));
    } else {
      setData(prev => ({
        ...prev,
        farmers: [...prev.farmers, newFarmer],
      }));
    }
    setShowModal(false);
    resetForm();
  };

  const handleEdit = (farmer: any) => {
    setEditingFarmer(farmer);
    setFormData({ name: farmer.name, mobile: farmer.mobile, landSize: farmer.landSize.toString(), crops: farmer.crops.join(', '), address: farmer.address });
    setShowModal(true);
  };

  const handleDelete = (farmerId: number) => {
    if (window.confirm('Are you sure you want to delete this farmer?')) {
      setData(prev => ({
        ...prev,
        farmers: prev.farmers.filter((farmer: any) => farmer.id !== farmerId),
      }));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Farmers Management</h2>
        <Button onClick={() => setShowModal(true)}>
          <Plus size={16} />
          Add New Farmer
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.farmers.map((farmer: any) => (
          <Card key={farmer.id} className="hover:shadow-lg transition-shadow">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">{farmer.name}</h3>
                <div className="flex gap-1">
                  <button onClick={() => handleEdit(farmer)} className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                    <Edit3 size={16} />
                  </button>
                  <button onClick={() => handleDelete(farmer.id)} className="p-1 text-red-600 hover:bg-red-50 rounded">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="space-y-2 text-sm text-gray-600">
                <p><strong>Mobile:</strong> {farmer.mobile}</p>
                <p><strong>Land Size:</strong> {farmer.landSize} acres</p>
                <p><strong>Crops:</strong> {farmer.crops.join(', ')}</p>
                <p><strong>Address:</strong> {farmer.address}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => { setShowModal(false); resetForm(); }}
        title={editingFarmer ? 'Edit Farmer' : 'Add New Farmer'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mobile</label>
            <input type="tel" value={formData.mobile} onChange={(e) => setFormData({ ...formData, mobile: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Land Size (acres)</label>
            <input type="number" step="0.1" value={formData.landSize} onChange={(e) => setFormData({ ...formData, landSize: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Crops (comma separated)</label>
            <input type="text" value={formData.crops} onChange={(e) => setFormData({ ...formData, crops: e.target.value })} placeholder="Wheat, Rice, Cotton" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <textarea value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} rows={3} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" required />
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex-1">{editingFarmer ? 'Update Farmer' : 'Add Farmer'}</Button>
            <Button type="button" variant="secondary" onClick={() => { setShowModal(false); resetForm(); }}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Farmers;


