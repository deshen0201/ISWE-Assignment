import React, { useState } from 'react';
import { RestaurantProvider } from './context/RestaurantContext';
import Reservation from './components/Customer/Reservation';
import Profile from './components/Customer/Profile';
import Ordering from './components/Waiter/Ordering';
import KDS from './components/Kitchen/KDS';
import Checkout from './components/POS/Checkout';
import Analytics from './components/Manager/Analytics';
import Login from './components/Auth/Login';
import { Utensils, ChefHat, Monitor, BarChart2, User, LogOut, BookOpen, Wifi, Calendar } from 'lucide-react';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<string>('customer-res');

  const handleLogin = (view: string) => {
    setIsAuthenticated(true);
    setCurrentView(view);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('customer-res');
  };

  const renderView = () => {
    switch (currentView) {
      case 'customer-res': return <Reservation />;
      case 'customer-menu': return <Ordering isCustomerView={true} />;
      case 'customer-pro': return <Profile onNavigate={setCurrentView} />;
      case 'waiter': return <Ordering />;
      case 'kitchen': return <KDS />;
      case 'pos': return <Checkout />;
      case 'admin': return <Analytics />;
      default: return <Reservation />;
    }
  };

  const isStaffView = ['waiter', 'kitchen', 'pos', 'admin'].includes(currentView);

  if (!isAuthenticated) {
    return (
      <RestaurantProvider>
        <Login onLogin={handleLogin} />
      </RestaurantProvider>
    );
  }

  return (
    <RestaurantProvider>
      <div className="flex flex-col h-screen font-sans text-brand-dark bg-brand-background overflow-hidden selection:bg-brand-orange selection:text-white">
        
        {/* HEADER */}
        {isStaffView ? (
             /* STAFF HEADER */
             <div className="bg-brand-teal text-white shadow-lg z-50 relative h-16 flex-none">
                <div className="h-full px-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center text-white font-black text-xl border border-white/20 shadow-inner">J</div>
                        <span className="font-bold text-lg tracking-tight text-white/90 hidden md:block">JomMakan<span className="text-brand-orange">.</span></span>
                    </div>

                    <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-1.5 bg-black/20 rounded-full border border-white/5 backdrop-blur-sm">
                        {currentView === 'waiter' && <><Utensils size={16} className="text-brand-orange" /> <span className="text-sm font-bold tracking-wide uppercase">Waiter Station</span></>}
                        {currentView === 'kitchen' && <><ChefHat size={16} className="text-brand-orange" /> <span className="text-sm font-bold tracking-wide uppercase">Kitchen Display</span></>}
                        {currentView === 'pos' && <><Monitor size={16} className="text-brand-orange" /> <span className="text-sm font-bold tracking-wide uppercase">POS Terminal</span></>}
                        {currentView === 'admin' && <><BarChart2 size={16} className="text-brand-orange" /> <span className="text-sm font-bold tracking-wide uppercase">Admin Portal</span></>}
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full text-xs font-bold text-teal-100 border border-white/10">
                            <Wifi size={14} /> <span className="hidden sm:inline">Online</span>
                        </div>
                        <div className="w-9 h-9 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center text-sm font-bold border-2 border-white/20 shadow-md">
                            S
                        </div>
                        <button 
                            onClick={handleLogout}
                            className="p-2 text-teal-200 hover:text-white hover:bg-white/10 rounded-xl transition-all active:scale-95"
                            title="Logout"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>
                </div>
             </div>
        ) : (
            /* CUSTOMER HEADER */
            <div className="bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm z-50 relative h-20 flex-none">
                <div className="h-full max-w-7xl mx-auto px-6 flex items-center justify-between">
                    <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setCurrentView('customer-res')}>
                        <div className="w-10 h-10 bg-gradient-to-br from-brand-orange to-orange-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-orange-500/30 group-hover:scale-105 transition-transform">J</div>
                        <span className="font-bold text-xl text-brand-dark tracking-tight">JomMakan<span className="text-brand-orange">.</span></span>
                    </div>

                    <div className="flex items-center gap-1 sm:gap-2 bg-gray-100/50 p-1.5 rounded-2xl border border-gray-200/50">
                        <button 
                            onClick={() => setCurrentView('customer-res')}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${currentView === 'customer-res' ? 'bg-white text-brand-orange shadow-sm scale-100' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50 scale-95 hover:scale-100'}`}
                        >
                            <Calendar size={18} /> <span className="hidden sm:inline">Book Table</span>
                        </button>
                        <button 
                            onClick={() => setCurrentView('customer-menu')}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${currentView === 'customer-menu' ? 'bg-white text-brand-orange shadow-sm scale-100' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50 scale-95 hover:scale-100'}`}
                        >
                            <BookOpen size={18} /> <span className="hidden sm:inline">Browse Menu</span>
                        </button>
                        <button 
                            onClick={() => setCurrentView('customer-pro')}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${currentView === 'customer-pro' ? 'bg-white text-brand-orange shadow-sm scale-100' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50 scale-95 hover:scale-100'}`}
                        >
                            <User size={18} /> <span className="hidden sm:inline">My Profile</span>
                        </button>
                    </div>
                    
                    <button 
                        onClick={handleLogout}
                        className="ml-2 p-2.5 text-gray-400 hover:text-brand-red hover:bg-red-50 rounded-xl transition-all"
                        title="Sign Out"
                    >
                        <LogOut size={20} />
                    </button>
                </div>
            </div>
        )}

        {/* MAIN CONTENT WRAPPER */}
        <div className="flex-1 overflow-hidden relative">
          {renderView()}
        </div>
      </div>
    </RestaurantProvider>
  );
};

export default App;