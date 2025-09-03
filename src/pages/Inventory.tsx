import { useState } from 'react';
import { Edit3, Plus, Trash2 } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { useKrishi } from '../context/KrishiContext';

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Good': return 'bg-green-100 text-green-700';
    case 'Low': return 'bg-yellow-100 text-yellow-700';
    case 'Critical': return 'bg-red-100 text-red-700';
    default: return 'bg-gray-100 text-gray-700';
  }
};

const getStatusFromQuantity = (quantity: number) => {
  if (quantity <= 5) return 'Critical';
  if (quantity <= 15) return 'Low';
  return 'Good';
};

const Inventory: React.FC = () => {
  const { data, setData } = useKrishi();
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [formData, setFormData] = useState({ item: '', quantity: '', unit: '', lastUpdated: '' });

  const resetForm = () => {
    setFormData({ item: '', quantity: '', unit: '', lastUpdated: '' });
    setEditingItem(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const quantity = parseInt(formData.quantity);
    const newItem = {
      ...formData,
      id: editingItem ? editingItem.id : Date.now(),
      quantity,
      status: getStatusFromQuantity(quantity),
      lastUpdated: formData.lastUpdated || new Date().toISOString().split('T')[0],
    };

    if (editingItem) {
      setData(prev => ({
        ...prev,
        inventory: prev.inventory.map((item: any) => (item.id === editingItem.id ? newItem : item)),
      }));
    } else {
      setData(prev => ({
        ...prev,
        inventory: [...prev.inventory, newItem],
      }));
    }
    setShowModal(false);
    resetForm();
  };

  const handleEdit = (item: any) => {
    setEditingItem(item);
    setFormData({ item: item.item, quantity: item.quantity.toString(), unit: item.unit, lastUpdated: item.lastUpdated });
    setShowModal(true);
  };

  const handleDelete = (itemId: number) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      setData(prev => ({
        ...prev,
        inventory: prev.inventory.filter((item: any) => item.id !== itemId),
      }));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Inventory Management</h2>
        <Button onClick={() => setShowModal(true)}>
          <Plus size={16} />
          Add New Item
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-green-50 border-green-200">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{data.inventory.filter((item: any) => item.status === 'Good').length}</div>
            <div className="text-sm text-green-700">Items in Good Stock</div>
          </div>
        </Card>
        <Card className="bg-yellow-50 border-yellow-200">
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">{data.inventory.filter((item: any) => item.status === 'Low').length}</div>
            <div className="text-sm text-yellow-700">Items Low in Stock</div>
          </div>
        </Card>
        <Card className="bg-red-50 border-red-200">
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">{data.inventory.filter((item: any) => item.status === 'Critical').length}</div>
            <div className="text-sm text-red-700">Critical Stock Items</div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Item</th>
                <th className="text-left py-3 px-4">Quantity</th>
                <th className="text-left py-3 px-4">Unit</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Last Updated</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.inventory.map((item: any) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{item.item}</td>
                  <td className="py-3 px-4">{item.quantity}</td>
                  <td className="py-3 px-4">{item.unit}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>{item.status}</span>
                  </td>
                  <td className="py-3 px-4">{item.lastUpdated}</td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(item)} className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                        <Edit3 size={16} />
                      </button>
                      <button onClick={() => handleDelete(item.id)} className="p-1 text-red-600 hover:bg-red-50 rounded">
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

      <Modal isOpen={showModal} onClose={() => { setShowModal(false); resetForm(); }} title={editingItem ? 'Edit Item' : 'Add New Item'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Item Name</label>
            <input type="text" value={formData.item} onChange={(e) => setFormData({ ...formData, item: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
              <input type="number" value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
              <select value={formData.unit} onChange={(e) => setFormData({ ...formData, unit: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" required>
                <option value="">Select Unit</option>
                <option value="kg">Kilograms</option>
                <option value="bags">Bags</option>
                <option value="liters">Liters</option>
                <option value="sets">Sets</option>
                <option value="pieces">Pieces</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Last Updated</label>
            <input type="date" value={formData.lastUpdated} onChange={(e) => setFormData({ ...formData, lastUpdated: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex-1">{editingItem ? 'Update Item' : 'Add Item'}</Button>
            <Button type="button" variant="secondary" onClick={() => { setShowModal(false); resetForm(); }}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Inventory;


