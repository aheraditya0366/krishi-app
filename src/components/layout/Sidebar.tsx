import * as React from 'react';
import { Sprout, CloudSun, TrendingUp, Package, Users, Home } from 'lucide-react';
import type { Dispatch, SetStateAction } from 'react';
import type { AllowedTab } from '../../utils/storage';

type SidebarProps = {
  activeTab: AllowedTab;
  setActiveTab: Dispatch<SetStateAction<AllowedTab>>;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
};

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => (
  <>
    {isOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" onClick={() => setIsOpen(false)} />}
    <div className={`fixed left-0 top-16 h-full bg-white shadow-lg z-50 w-64 transform transition-transform duration-300 md:hidden ${
      isOpen ? 'translate-x-0' : '-translate-x-full'
    }`}>
      <div className="p-4 space-y-2">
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
            onClick={() => {
              setActiveTab(id);
              setIsOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === id ? 'bg-green-100 text-green-700 font-medium' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Icon size={20} />
            {label}
          </button>
        ))}
      </div>
    </div>
  </>
);

export default Sidebar;


