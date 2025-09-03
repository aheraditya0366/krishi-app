import * as React from 'react';
import Card from '../components/ui/Card';
import { useKrishi } from '../context/KrishiContext';

const MarketPrices: React.FC = () => {
  const { data } = useKrishi();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Market Prices</h2>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Crop</th>
                <th className="text-left py-3 px-4">Market</th>
                <th className="text-left py-3 px-4">Price</th>
                <th className="text-left py-3 px-4">Change</th>
                <th className="text-left py-3 px-4">Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {data.marketPrices.map((price: any) => (
                <tr key={price.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{price.crop}</td>
                  <td className="py-3 px-4">{price.market}</td>
                  <td className="py-3 px-4 font-semibold">{price.price} {price.unit}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${price.change.includes('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {price.change}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">Today</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold mb-4">Top Gainers</h3>
          <div className="space-y-3">
            {data.marketPrices.filter((p: any) => p.change.includes('+')).map((price: any) => (
              <div key={price.id} className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="font-medium">{price.crop}</span>
                <span className="text-green-600 font-semibold">{price.change}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold mb-4">Top Losers</h3>
          <div className="space-y-3">
            {data.marketPrices.filter((p: any) => p.change.includes('-')).map((price: any) => (
              <div key={price.id} className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                <span className="font-medium">{price.crop}</span>
                <span className="text-red-600 font-semibold">{price.change}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default MarketPrices;


