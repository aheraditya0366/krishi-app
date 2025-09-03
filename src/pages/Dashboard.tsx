import * as React from 'react';
import { Sprout, Users, MapPin, Package, Thermometer, Droplets, Wind } from 'lucide-react';
import Card from '../components/ui/Card';
import { useKrishi } from '../context/KrishiContext';

const Dashboard: React.FC = () => {
  const { data } = useKrishi();

  const stats = [
    { title: 'Total Crops', value: data.crops.length, icon: Sprout, color: 'bg-green-500', change: '+2 this month' },
    { title: 'Active Farmers', value: data.farmers.length, icon: Users, color: 'bg-blue-500', change: '+1 this week' },
    { title: 'Total Land Area', value: `${data.crops.reduce((sum, crop) => sum + crop.area, 0)} acres`, icon: MapPin, color: 'bg-purple-500', change: '+0.5 acres' },
    { title: 'Inventory Items', value: data.inventory.length, icon: Package, color: 'bg-orange-500', change: '2 low stock' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
        <p className="text-gray-600">Welcome back! Here's your farm overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                <p className="text-xs text-green-600">{stat.change}</p>
              </div>
              <div className={`p-3 rounded-full ${stat.color} text-white`}>
                <stat.icon size={24} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold mb-4">Recent Activities</h3>
          <div className="space-y-3">
            {['Wheat crop updated - Field A', 'New farmer Mohan Singh added', 'Weather alert for next week', 'Market price update available'].map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <p className="text-sm text-gray-700">{activity}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold mb-4">Weather Summary</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Thermometer className="text-orange-500" size={20} />
                <span className="text-gray-700">Temperature</span>
              </div>
              <span className="font-semibold">{data.weather.current.temp}°C</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Droplets className="text-blue-500" size={20} />
                <span className="text-gray-700">Humidity</span>
              </div>
              <span className="font-semibold">{data.weather.current.humidity}%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Wind className="text-gray-500" size={20} />
                <span className="text-gray-700">Wind Speed</span>
              </div>
              <span className="font-semibold">{data.weather.current.windSpeed} km/h</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;


