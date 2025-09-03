import * as React from 'react';
import { useEffect, useState } from 'react';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import Crops from './pages/Crops';
import Weather from './pages/Weather';
import MarketPrices from './pages/MarketPrices';
import Farmers from './pages/Farmers';
import Inventory from './pages/Inventory';
import { KrishiProvider } from './context/KrishiContext';
import { AllowedTab, ALLOWED_TABS, loadActiveTab, persistActiveTab } from './utils/storage';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AllowedTab>(() => loadActiveTab('dashboard'));
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    persistActiveTab(activeTab);
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'crops':
        return <Crops />;
      case 'weather':
        return <Weather />;
      case 'prices':
        return <MarketPrices />;
      case 'farmers':
        return <Farmers />;
      case 'inventory':
        return <Inventory />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <KrishiProvider>
      <div className="min-h-screen bg-gray-50">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
        <main className="max-w-7xl mx-auto px-4 py-6">{renderContent()}</main>
      </div>
    </KrishiProvider>
  );
};

export default App;


