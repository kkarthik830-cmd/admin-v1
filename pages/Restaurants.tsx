import React, { useState } from 'react';
import { MOCK_RESTAURANTS } from '../services/mockData';
import { Search, Plus, Star, MapPin, MoreVertical, Loader2 } from 'lucide-react';
import { analyzeRestaurantReviews } from '../services/geminiService';

const Restaurants: React.FC = () => {
  const [restaurants] = useState(MOCK_RESTAURANTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRestaurant, setSelectedRestaurant] = useState<string | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [analyzing, setAnalyzing] = useState(false);

  const filtered = restaurants.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.cuisine.some(c => c.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAnalyze = async (name: string) => {
    setSelectedRestaurant(name);
    setAnalyzing(true);
    setAiAnalysis('');
    
    // Mock reviews for the demo
    const mockReviews = [
      "Great food, but delivery was slow.",
      "Amazing taste! Best sushi in town.",
      "The packaging was damaged, but food was okay.",
      "Love the spicy chicken, will order again!",
      "A bit pricey for the portion size."
    ];

    const result = await analyzeRestaurantReviews(name, mockReviews);
    setAiAnalysis(result);
    setAnalyzing(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Restaurants</h2>
        <button className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-red-600 transition-colors">
          <Plus className="w-5 h-5 mr-2" />
          Add Restaurant
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search restaurants by name or cuisine..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((restaurant) => (
          <div key={restaurant.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative h-48">
              <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 bg-white dark:bg-gray-900 px-2 py-1 rounded-lg text-sm font-semibold flex items-center shadow-sm">
                <Star className="w-4 h-4 text-yellow-400 mr-1 fill-current" />
                {restaurant.rating}
              </div>
              <div className={`absolute top-4 left-4 px-2 py-1 rounded-lg text-xs font-semibold text-white ${restaurant.isActive ? 'bg-green-500' : 'bg-red-500'}`}>
                {restaurant.isActive ? 'Open' : 'Closed'}
              </div>
            </div>
            
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{restaurant.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{restaurant.cuisine.join(', ')}</p>
                </div>
                <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                <MapPin className="w-4 h-4 mr-1" />
                {restaurant.address}
              </div>

              <div className="border-t border-gray-100 dark:border-gray-700 pt-4 flex justify-between items-center">
                 <div className="text-center">
                   <p className="text-xs text-gray-500">Revenue</p>
                   <p className="font-semibold text-gray-800 dark:text-gray-200">${restaurant.revenue.toLocaleString()}</p>
                 </div>
                 <div className="text-center">
                   <p className="text-xs text-gray-500">Orders</p>
                   <p className="font-semibold text-gray-800 dark:text-gray-200">{restaurant.ordersCount}</p>
                 </div>
                 <button 
                  onClick={() => handleAnalyze(restaurant.name)}
                  className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-medium rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
                 >
                   AI Audit
                 </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Analysis Modal / Panel */}
      {selectedRestaurant && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-lg w-full p-6 animate-fade-in">
            <h3 className="text-xl font-bold mb-4 dark:text-white">AI Analysis: {selectedRestaurant}</h3>
            {analyzing ? (
              <div className="flex flex-col items-center justify-center py-8">
                <Loader2 className="w-8 h-8 text-primary animate-spin mb-2" />
                <p className="text-gray-500">Reading reviews & analyzing sentiment...</p>
              </div>
            ) : (
              <div className="prose dark:prose-invert text-sm max-h-96 overflow-y-auto whitespace-pre-line">
                {aiAnalysis}
              </div>
            )}
            <div className="mt-6 flex justify-end">
              <button 
                onClick={() => setSelectedRestaurant(null)}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Restaurants;
