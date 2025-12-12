import React, { useState } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { Edit2, Plus, RotateCcw, Gift, X, Crown, Phone, Mail, MapPin } from 'lucide-react';

interface ProfileProps {
  onNavigate: (view: any) => void;
}

const Profile: React.FC<ProfileProps> = ({ onNavigate }) => {
  const { customerName } = useRestaurant();
  
  // Preferences State
  const [preferences, setPreferences] = useState<string[]>(['No Peanuts', 'Less Spicy', 'Window Seat']);
  const [isAddingPref, setIsAddingPref] = useState(false);
  const [newPref, setNewPref] = useState('');

  const handleAddPreference = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPref.trim()) {
      setPreferences([...preferences, newPref.trim()]);
      setNewPref('');
      setIsAddingPref(false);
    }
  };

  const removePreference = (index: number) => {
    setPreferences(preferences.filter((_, i) => i !== index));
  };

  // Mock Data for specific UI requirements
  const pastOrders = [
    { id: 1, name: 'Nasi Lemak Burger', date: '24 Oct, 7:30 PM', price: 28.00 },
    { id: 2, name: 'Satay Platter (12pcs)', date: '20 Oct, 8:15 PM', price: 32.00 },
    { id: 3, name: 'Teh Tarik & Roti', date: '18 Oct, 9:00 AM', price: 12.50 },
  ];

  return (
    <div className="h-full bg-brand-background overflow-y-auto font-sans p-4 lg:p-8">
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Profile & Preferences */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Profile Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-center text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-24 bg-brand-teal"></div>
             
             <div className="relative mt-8 mb-4">
                <img 
                  src="https://picsum.photos/100/100?random=100" 
                  alt="Profile" 
                  className="w-24 h-24 rounded-full border-4 border-white object-cover shadow-md"
                />
                <button className="absolute bottom-0 right-0 p-2 bg-brand-orange text-white rounded-full border-2 border-white hover:bg-orange-700 transition-colors shadow-sm">
                  <Edit2 size={14} />
                </button>
             </div>
             
             <h1 className="text-2xl font-bold text-brand-dark mb-1">{customerName}</h1>
             <p className="text-sm text-gray-500 font-medium mb-6">Member since 2023</p>

             <div className="w-full space-y-3 text-left">
                <div className="flex items-center gap-3 text-sm text-gray-600 p-3 bg-gray-50 rounded-xl">
                   <Phone size={18} className="text-brand-teal" />
                   <span className="font-medium">+60 12-345 6789</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 p-3 bg-gray-50 rounded-xl">
                   <Mail size={18} className="text-brand-teal" />
                   <span className="font-medium">sarah.lee@example.com</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 p-3 bg-gray-50 rounded-xl">
                   <MapPin size={18} className="text-brand-teal" />
                   <span className="font-medium">Penang, Malaysia</span>
                </div>
             </div>
          </div>

          {/* Preferences Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-brand-dark">Dietary Preferences</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {preferences.map((pref, i) => (
                <span key={i} className="bg-brand-background border border-gray-200 text-brand-dark px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-2 group hover:border-brand-orange transition-colors">
                  {pref}
                  <button 
                    onClick={() => removePreference(i)}
                    className="text-gray-400 hover:text-brand-red transition-colors"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}

              {isAddingPref ? (
                <form onSubmit={handleAddPreference} className="inline-block">
                  <input 
                    autoFocus
                    type="text" 
                    value={newPref}
                    onChange={(e) => setNewPref(e.target.value)}
                    onBlur={() => { if (!newPref) setIsAddingPref(false); }}
                    className="bg-white border border-brand-orange text-gray-700 px-3 py-1.5 rounded-lg text-sm font-semibold shadow-sm outline-none w-32 animate-in fade-in"
                    placeholder="Add..."
                  />
                </form>
              ) : (
                <button 
                  onClick={() => setIsAddingPref(true)}
                  className="bg-white border border-dashed border-gray-300 text-gray-500 px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1 hover:border-brand-orange hover:text-brand-orange transition-all"
                >
                  <Plus size={16} /> Add
                </button>
              )}
            </div>
          </div>

          {/* Wallet Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 overflow-hidden relative group">
             <div className="absolute right-0 top-0 w-24 h-24 bg-orange-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
             
             <h3 className="text-lg font-bold text-brand-dark mb-4 relative z-10">Rewards Wallet</h3>
             <div className="flex items-center gap-4 relative z-10">
                <div className="w-14 h-14 bg-orange-100 text-brand-orange rounded-xl flex items-center justify-center">
                  <Gift size={28} strokeWidth={2.5} />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-brand-dark text-lg leading-none mb-1">Free Teh Tarik</h4>
                  <p className="text-xs text-gray-500 font-medium">Valid until 30 Nov 2024</p>
                </div>
                <button className="bg-brand-orange text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-orange-700 active:translate-y-0.5 transition-all">
                  Redeem
                </button>
             </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Loyalty & History */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Hero Loyalty Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-teal-50 to-transparent rounded-bl-full -mr-16 -mt-16 opacity-50"></div>
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                   <div className="flex items-center gap-2 mb-2">
                     <div className="bg-brand-orange text-white p-1 rounded-md">
                       <Crown size={16} />
                     </div>
                     <span className="text-brand-teal font-bold tracking-widest uppercase text-xs">JomMakan Rewards</span>
                   </div>
                   <h2 className="text-4xl font-black tracking-tight text-brand-dark">GOLD MEMBER</h2>
                </div>
                <div className="text-right">
                   <p className="text-xs text-gray-400 font-bold uppercase mb-1">Current Balance</p>
                   <p className="text-5xl font-black text-brand-teal tracking-tighter">1,250 <span className="text-xl text-gray-400 font-bold">Pts</span></p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm font-bold text-gray-500">
                  <span>Gold Tier</span>
                  <span className="text-brand-orange">250 pts to Platinum</span>
                </div>
                <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-brand-teal to-brand-green h-full rounded-full" style={{ width: '83%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Orders Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-50 flex justify-between items-center">
              <h3 className="text-lg font-bold text-brand-dark">Recent Orders</h3>
              <button className="text-brand-orange text-sm font-bold hover:underline">View Full History</button>
            </div>
            
            <div className="divide-y divide-gray-50">
              {pastOrders.map((order) => (
                <div key={order.id} className="p-6 flex items-center justify-between hover:bg-brand-background transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-brand-background rounded-xl flex items-center justify-center text-2xl group-hover:bg-white group-hover:shadow-sm transition-all border border-transparent group-hover:border-gray-200">
                      🍲
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-dark text-lg leading-tight mb-1">{order.name}</h4>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span>{order.date}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span className="font-bold text-brand-teal">RM {order.price.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  <button className="flex items-center gap-2 bg-white border border-gray-200 text-brand-dark px-4 py-2 rounded-lg text-sm font-bold hover:border-brand-teal hover:text-brand-teal transition-all shadow-sm">
                    <RotateCcw size={16} /> Re-Order
                  </button>
                </div>
              ))}
            </div>
            <div className="p-4 bg-gray-50 text-center">
               <span className="text-xs text-gray-400 font-medium">Showing last 3 orders</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Profile;