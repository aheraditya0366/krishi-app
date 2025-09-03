export const initialData = {
  crops: [
    { id: 1, name: 'Wheat', season: 'Rabi', sowing: '2024-11-10', harvest: '2025-03-20', area: 3.5, status: 'Growing', location: 'Field A' },
    { id: 2, name: 'Rice', season: 'Kharif', sowing: '2024-06-15', harvest: '2024-10-01', area: 2.0, status: 'Harvested', location: 'Field B' },
    { id: 3, name: 'Cotton', season: 'Kharif', sowing: '2024-05-20', harvest: '2024-12-15', area: 4.2, status: 'Growing', location: 'Field C' },
    { id: 4, name: 'Sugarcane', season: 'Annual', sowing: '2024-02-10', harvest: '2025-01-30', area: 1.8, status: 'Growing', location: 'Field D' },
  ],
  farmers: [
    { id: 1, name: 'Rajesh Kumar', mobile: '9876543210', landSize: 5.5, crops: ['Wheat', 'Rice'], address: 'Village Rampur, Uttar Pradesh' },
    { id: 2, name: 'Sunita Devi', mobile: '9765432109', landSize: 3.2, crops: ['Cotton', 'Wheat'], address: 'Village Krishnapur, Maharashtra' },
    { id: 3, name: 'Mohan Singh', mobile: '9654321098', landSize: 7.8, crops: ['Sugarcane', 'Rice'], address: 'Village Hariyali, Punjab' },
  ],
  marketPrices: [
    { id: 1, crop: 'Wheat', market: 'Delhi Mandi', price: 2150, unit: '₹/quintal', change: '+2.5%' },
    { id: 2, crop: 'Rice', market: 'Mumbai Mandi', price: 3200, unit: '₹/quintal', change: '-1.2%' },
    { id: 3, crop: 'Cotton', market: 'Ahmedabad Mandi', price: 5800, unit: '₹/quintal', change: '+4.1%' },
    { id: 4, crop: 'Sugarcane', market: 'Lucknow Mandi', price: 350, unit: '₹/quintal', change: '+0.8%' },
  ],
  inventory: [
    { id: 1, item: 'Seeds (Wheat)', quantity: 50, unit: 'kg', lastUpdated: '2024-08-15', status: 'Good' },
    { id: 2, item: 'Fertilizer (NPK)', quantity: 8, unit: 'bags', lastUpdated: '2024-08-20', status: 'Low' },
    { id: 3, item: 'Pesticide', quantity: 25, unit: 'liters', lastUpdated: '2024-08-10', status: 'Good' },
    { id: 4, item: 'Irrigation Pipes', quantity: 2, unit: 'sets', lastUpdated: '2024-07-30', status: 'Critical' },
  ],
  weather: {
    location: 'Delhi, India',
    current: { temp: 28, condition: 'Partly Cloudy', humidity: 65, windSpeed: 12, rainfall: 0 },
    forecast: [
      { day: 'Today', temp: '28°/22°', condition: 'Partly Cloudy', icon: '⛅' },
      { day: 'Tomorrow', temp: '30°/24°', condition: 'Sunny', icon: '☀️' },
      { day: 'Day After', temp: '26°/20°', condition: 'Rainy', icon: '🌧️' },
    ],
  },
};


