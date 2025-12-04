import React, { useState } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import Dashboard from './components/Dashboard';
import CarbonTracker from './components/CarbonTracker';
import WasteSorter from './components/WasteSorter';
import ClimateChat from './components/ClimateChat';
import EnergyOptimizer from './components/EnergyOptimizer';
import ClimateReporter from './components/ClimateReporter';
import TravelPlanner from './components/TravelPlanner';
import { LayoutDashboard, Leaf, Trash2, MessageCircle, Zap, AlertCircle, Map, Menu, X, ArrowRight } from 'lucide-react';

// --- Onboarding Component ---
const UserOnboarding: React.FC = () => {
  const [name, setName] = useState('');
  const { initializeUser } = useGame();

  const handleStart = () => {
    if (name.trim()) {
      initializeUser(name.trim());
    }
  };

  return (
    <div className="fixed inset-0 bg-eco-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 text-center border border-eco-100">
        <div className="w-20 h-20 bg-eco-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Leaf className="w-10 h-10 text-eco-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome to EcoPartner Pro</h1>
        <p className="text-gray-500 mb-8">Your personal AI companion for climate action. Track habits, reduce waste, and earn rewards for saving the planet.</p>
        
        <div className="space-y-4">
          <div className="text-left">
            <label className="text-sm font-semibold text-gray-700 ml-1 block mb-2">What should we call you?</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-eco-500 focus:outline-none text-lg"
              onKeyDown={(e) => e.key === 'Enter' && handleStart()}
            />
          </div>
          <button
            onClick={handleStart}
            disabled={!name.trim()}
            className="w-full bg-eco-600 text-white font-bold py-4 rounded-xl hover:bg-eco-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            Start My Journey <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main App Wrapper ---
const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user } = useGame();

  // If user has no name, show onboarding
  if (!user.name) {
    return <UserOnboarding />;
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'carbon', label: 'Carbon Tracker', icon: Leaf },
    { id: 'waste', label: 'Waste Sorter', icon: Trash2 },
    { id: 'energy', label: 'Energy Opt.', icon: Zap },
    { id: 'travel', label: 'Travel Plan', icon: Map },
    { id: 'chat', label: 'Climate Bot', icon: MessageCircle },
    { id: 'report', label: 'Reporter', icon: AlertCircle },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'carbon': return <CarbonTracker />;
      case 'waste': return <WasteSorter />;
      case 'chat': return <ClimateChat />;
      case 'energy': return <EnergyOptimizer />;
      case 'report': return <ClimateReporter />;
      case 'travel': return <TravelPlanner />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans flex flex-col md:flex-row animate-in fade-in duration-500">
      {/* Mobile Header */}
      <div className="md:hidden bg-white shadow-sm p-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-xl font-bold text-eco-700 flex items-center gap-2">
          <Leaf className="fill-eco-500 text-eco-600" /> EcoPartner Pro
        </h1>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar / Mobile Nav */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out
        md:translate-x-0 md:static md:h-screen
        ${isMobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-gray-100 hidden md:block">
          <h1 className="text-2xl font-bold text-eco-700 flex items-center gap-2">
            <Leaf className="fill-eco-500 text-eco-600" /> EcoPartner Pro
          </h1>
        </div>
        
        <div className="p-6 pb-2">
          <div className="bg-eco-50 rounded-xl p-4 border border-eco-100">
            <p className="text-xs text-eco-600 font-bold uppercase mb-1">Welcome back</p>
            <p className="font-bold text-gray-800 truncate">{user.name}</p>
          </div>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setIsMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium
                ${activeTab === item.id 
                  ? 'bg-eco-50 text-eco-700 border border-eco-200' 
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}
              `}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-[calc(100vh-64px)] md:h-screen p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
            <header className="mb-8 hidden md:block">
              <h2 className="text-2xl font-bold text-gray-800">
                {navItems.find(n => n.id === activeTab)?.label}
              </h2>
              <p className="text-gray-500">Track, reduce, and improve your climate impact.</p>
            </header>
            {renderContent()}
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
};

export default App;