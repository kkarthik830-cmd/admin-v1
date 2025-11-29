import React, { useState } from 'react';
import { MOCK_MENU_ITEMS } from '../services/mockData';
import { generateMenuDescription } from '../services/geminiService';
import { Sparkles, Loader2, Edit2, Trash2, Plus } from 'lucide-react';
import { MenuItem } from '../types';

const Menu: React.FC = () => {
  const [items, setItems] = useState<MenuItem[]>(MOCK_MENU_ITEMS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newItem, setNewItem] = useState<Partial<MenuItem>>({
    name: '',
    category: '',
    price: 0,
    description: '',
  });
  const [generating, setGenerating] = useState(false);
  const [ingredients, setIngredients] = useState('');

  const handleGenerateDescription = async () => {
    if (!newItem.name || !ingredients) return;
    setGenerating(true);
    const desc = await generateMenuDescription(newItem.name, ingredients);
    setNewItem(prev => ({ ...prev, description: desc }));
    setGenerating(false);
  };

  const handleSave = () => {
    const item: MenuItem = {
      id: Math.random().toString(36).substr(2, 9),
      restaurantId: '1', // Default for demo
      name: newItem.name!,
      description: newItem.description || '',
      price: Number(newItem.price),
      category: newItem.category!,
      isAvailable: true,
      image: 'https://picsum.photos/100/100?random=' + Math.floor(Math.random() * 100)
    };
    setItems([...items, item]);
    setIsModalOpen(false);
    setNewItem({ name: '', category: '', price: 0, description: '' });
    setIngredients('');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Menu Management</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-red-600 transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Item
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 shadow-sm rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-900/50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Item</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-10 flex-shrink-0">
                      <img className="h-10 w-10 rounded-full object-cover" src={item.image} alt="" />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 max-w-xs truncate">{item.description}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{item.category}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white font-medium">${item.price.toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${item.isAvailable ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-800'}`}>
                    {item.isAvailable ? 'Available' : 'Sold Out'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-900 mr-3"><Edit2 className="w-4 h-4" /></button>
                  <button className="text-red-600 dark:text-red-400 hover:text-red-900"><Trash2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Item Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-md p-6">
            <h3 className="text-xl font-bold mb-4 dark:text-white">Add Menu Item</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
                <input 
                  type="text" 
                  className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 p-2 text-sm dark:text-white"
                  value={newItem.name}
                  onChange={e => setNewItem({...newItem, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                <select 
                  className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 p-2 text-sm dark:text-white"
                  value={newItem.category}
                  onChange={e => setNewItem({...newItem, category: e.target.value})}
                >
                  <option value="">Select Category</option>
                  <option value="Main">Main Course</option>
                  <option value="Appetizer">Appetizer</option>
                  <option value="Dessert">Dessert</option>
                  <option value="Beverage">Beverage</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Price</label>
                <input 
                  type="number" 
                  className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 p-2 text-sm dark:text-white"
                  value={newItem.price}
                  onChange={e => setNewItem({...newItem, price: Number(e.target.value)})}
                />
              </div>
              
              <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg border border-indigo-100 dark:border-indigo-800">
                <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-indigo-900 dark:text-indigo-300">AI Description Generator</label>
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                </div>
                <input 
                  type="text"
                  placeholder="E.g. Fresh salmon, spicy mayo, avocado..."
                  className="w-full rounded-lg border-indigo-200 dark:border-indigo-700 bg-white dark:bg-gray-800 p-2 text-sm mb-2"
                  value={ingredients}
                  onChange={e => setIngredients(e.target.value)}
                />
                <button 
                    onClick={handleGenerateDescription}
                    disabled={generating || !newItem.name || !ingredients}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded flex justify-center items-center"
                >
                    {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Generate Magic Description'}
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                <textarea 
                  className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 p-2 text-sm dark:text-white"
                  rows={3}
                  value={newItem.description}
                  onChange={e => setNewItem({...newItem, description: e.target.value})}
                />
              </div>

              <div className="flex justify-end gap-2 mt-4">
                <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600 dark:text-gray-300">Cancel</button>
                <button onClick={handleSave} className="px-4 py-2 bg-primary text-white rounded-lg">Save Item</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Menu;
