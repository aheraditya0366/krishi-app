import * as React from 'react';
import { Sprout, CloudSun, TrendingUp, Package, Users, Home, Menu } from 'lucide-react';
import type { Dispatch, SetStateAction } from 'react';
import type { AllowedTab } from '../../utils/storage';

type NavbarProps = {
  activeTab: AllowedTab;
  setActiveTab: Dispatch<SetStateAction<AllowedTab>>;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
};

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen }) => (
  <nav className="bg-green-700 text-white shadow-lg">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center gap-4">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden p-2 rounded-md hover:bg-green-800">
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-2">
            <Sprout size={28} />
            <h1 className="text-xl font-bold">Krishi App</h1>
          </div>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          {([
            { id: 'dashboard', label: 'Dashboard', icon: Home },
            { id: 'crops', label: 'Crops', icon: Sprout },
            { id: 'weather', label: 'Weather', icon: CloudSun },
            { id: 'prices', label: 'Market Prices', icon: TrendingUp },
            { id: 'farmers', label: 'Farmers', icon: Users },
            { id: 'inventory', label: 'Inventory', icon: Package },
          ] as Array<{ id: AllowedTab; label: string; icon: React.ComponentType<{ size?: number }> }>).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md transition-all ${
                activeTab === id ? 'bg-green-800 text-white' : 'text-green-100 hover:text-white hover:bg-green-600'
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  </nav>
);

export default Navbar;


