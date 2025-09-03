import * as React from 'react';
import { CloudSun, Droplets, MapPin, Wind } from 'lucide-react';
import Card from '../components/ui/Card';
import { useKrishi } from '../context/KrishiContext';

const Weather: React.FC = () => {
  const { data } = useKrishi();
  const weather = data.weather;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Weather Forecast</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-700 text-white">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold">Current Weather</h3>
                <p className="text-blue-100 flex items-center gap-2">
                  <MapPin size={16} />
                  {weather.location}
                </p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold">{weather.current.temp}°C</p>
                <p className="text-blue-100">{weather.current.condition}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-blue-400">
              <div className="text-center">
                <Droplets className="mx-auto mb-2" size={20} />
                <p className="text-sm text-blue-100">Humidity</p>
                <p className="font-semibold">{weather.current.humidity}%</p>
              </div>
              <div className="text-center">
                <Wind className="mx-auto mb-2" size={20} />
                <p className="text-sm text-blue-100">Wind Speed</p>
                <p className="font-semibold">{weather.current.windSpeed} km/h</p>
              </div>
              <div className="text-center">
                <CloudSun className="mx-auto mb-2" size={20} />
                <p className="text-sm text-blue-100">Rainfall</p>
                <p className="font-semibold">{weather.current.rainfall} mm</p>
              </div>
            </div>
          </Card>
        </div>

        <Card>
          <h3 className="text-lg font-semibold mb-4">Weather Alerts</h3>
          <div className="space-y-3">
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm font-medium text-yellow-800">Rain Expected</p>
              <p className="text-xs text-yellow-700">Heavy rainfall expected in 2 days</p>
            </div>
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm font-medium text-green-800">Good Weather</p>
              <p className="text-xs text-green-700">Perfect for outdoor farming activities</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="text-lg font-semibold mb-4">3-Day Forecast</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {weather.forecast.map((day: any, index: number) => (
            <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="font-medium text-gray-800">{day.day}</p>
              <div className="text-2xl my-2">{day.icon}</div>
              <p className="text-lg font-semibold text-gray-800">{day.temp}</p>
              <p className="text-sm text-gray-600">{day.condition}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Weather;


