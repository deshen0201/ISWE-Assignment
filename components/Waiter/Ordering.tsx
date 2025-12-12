import React, { useState } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { MENU_ITEMS } from '../../constants';
import { CartItem, MenuItem } from '../../types';
import { Search, Plus, Minus, Send, Users, Edit2, ArrowLeft, LayoutGrid, Utensils, Ban, X, ChefHat, Clock } from 'lucide-react';

interface OrderingProps {
  isCustomerView?: boolean;
}

const Ordering: React.FC<OrderingProps> = ({ isCustomerView = false }) => {
  const { tables, addOrder, updateTableStatus } = useRestaurant();
  const [selectedTable, setSelectedTable] = useState<number | null>(isCustomerView ? 5 : null);
  const [category, setCategory] = useState<string>('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isSent, setIsSent] = useState(false);
  const [isRemarksModalOpen, setIsRemarksModalOpen] = useState(false);
  const [currentRemark, setCurrentRemark] = useState('');
  const [editingItemId, setEditingItemId] = useState<string | null>(null);

  const categories = ['All', 'Appetizers', 'Mains', 'Specials', 'Drinks'];
  const SOLD_OUT_ID = 'm5';

  const filteredMenu = category === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === category);

  const addToCart = (item: MenuItem) => {
    if (item.id === SOLD_OUT_ID) return;
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsSent(false);
  };

  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };
  
  const openRemarksModal = (itemId: string, existingNote: string = '') => {
    setEditingItemId(itemId);
    setCurrentRemark(existingNote);
    setIsRemarksModalOpen(true);
  };

  const saveRemark = () => {
    if (editingItemId) {
      setCart(prev => prev.map(item => 
        item.id === editingItemId ? { ...item, notes: currentRemark } : item
      ));
    }
    setIsRemarksModalOpen(false);
    setEditingItemId(null);
    setCurrentRemark('');
  };

  const handleSendToKitchen = () => {
    if (!selectedTable || cart.length === 0) return;
    addOrder({
      id: Math.random().toString(36).substr(2, 9),
      tableId: selectedTable,
      items: [...cart],
      status: 'pending',
      createdAt: Date.now()
    });
    updateTableStatus(selectedTable, 'occupied');
    setIsSent(true);
    setTimeout(() => {
      setCart([]);
      setIsSent(false);
      if (!isCustomerView) {
        setSelectedTable(null);
      }
    }, 2000);
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const serviceCharge = subtotal * 0.10;
  const tax = subtotal * 0.06;
  const total = subtotal + serviceCharge + tax;

  // --- Table Selection View ---
  if (!selectedTable) {
    const availableCount = tables.filter(t => t.status === 'available').length;
    return (
      <div className="h-full bg-brand-background p-6 lg:p-8 overflow-y-auto font-sans">
        <div className="max-w-7xl mx-auto">
          {/* Header & Stats */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
            <div>
              <h2 className="text-3xl font-black text-brand-dark tracking-tight">Floor Plan</h2>
              <p className="text-gray-500 mt-1 font-medium">Select a table to start ordering.</p>
            </div>
            
            <div className="flex gap-4">
               <div className="bg-white px-6 py-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-50 text-brand-green flex items-center justify-center border border-green-100">
                    <LayoutGrid size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Available</p>
                    <p className="text-2xl font-black text-brand-dark">{availableCount}</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Table Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {tables.map(table => {
              const isOccupied = table.status === 'occupied';
              const isReserved = table.status === 'reserved';
              
              // Colors based on status (Matching Reservation.tsx logic)
              const getTableColors = () => {
                if (isOccupied) return { fill: '#FEE2E2', stroke: '#EF4444', chair: '#FCA5A5' }; // Red
                if (isReserved) return { fill: '#FEF9C3', stroke: '#EAB308', chair: '#FDE047' }; // Yellow
                return { fill: '#F0FDFA', stroke: '#004D40', chair: '#E0F2FE' }; // Teal/White
              };
              const colors = getTableColors();

              // Geometry variables
              const halfW = table.type === 'booth' ? 32 : table.type === 'window' ? 26 : 24;
              const halfH = table.type === 'booth' ? 22 : table.type === 'window' ? 26 : 24;
              const chairGap = 4;
              const chairDepth = 10;
              const chairWidth = 20;
              const cx = 50;
              const cy = 50;

              return (
                <button
                  key={table.id}
                  disabled={isOccupied}
                  onClick={() => setSelectedTable(table.id)}
                  className={`group relative h-72 rounded-3xl border transition-all duration-300 w-full text-left overflow-hidden ${
                    isOccupied 
                      ? 'bg-gray-50 border-gray-200 cursor-not-allowed opacity-80' 
                      : isReserved
                        ? 'bg-white border-yellow-200 shadow-sm'
                        : 'bg-white border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-green hover:-translate-y-1'
                  }`}
                >
                  {/* Card Header */}
                  <div className="absolute top-0 left-0 w-full p-5 flex justify-between items-start z-10 pointer-events-none">
                     <div className="pointer-events-auto">
                       <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-0.5">TABLE</span>
                       <span className={`text-3xl font-black ${
                         isOccupied ? 'text-gray-400' : isReserved ? 'text-yellow-600' : 'text-brand-dark'
                       }`}>{table.label}</span>
                     </div>
                     <div className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 pointer-events-auto ${
                       isOccupied ? 'bg-gray-200 text-gray-500' : 'bg-gray-100 text-gray-600'
                     }`}>
                        <Users size={14} /> {table.seats}
                     </div>
                  </div>

                  {/* High Fidelity Icon Area - Centered Absolutely */}
                  <div className="absolute inset-0 flex items-center justify-center z-0">
                     <div className={`relative transition-transform duration-500 ${!isOccupied ? 'group-hover:scale-110' : ''}`}>
                         <svg width="140" height="140" viewBox="0 0 100 100" className="drop-shadow-sm">
                            <defs>
                                <filter id={`shadow-${table.id}`} x="-20%" y="-20%" width="140%" height="140%">
                                    <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.06"/>
                                </filter>
                            </defs>
                            
                            {/* Chairs */}
                            <g fill={colors.chair} stroke={colors.stroke} strokeWidth="1">
                                {table.seats === 6 ? (
                                    <>
                                    <rect x={cx - 28} y={cy - halfH - chairGap - chairDepth} width={chairWidth} height={chairDepth} rx={3} />
                                    <rect x={cx + 8} y={cy - halfH - chairGap - chairDepth} width={chairWidth} height={chairDepth} rx={3} />
                                    <rect x={cx - 28} y={cy + halfH + chairGap} width={chairWidth} height={chairDepth} rx={3} />
                                    <rect x={cx + 8} y={cy + halfH + chairGap} width={chairWidth} height={chairDepth} rx={3} />
                                    <rect x={cx - halfW - chairGap - chairDepth} y={cy - 10} width={chairDepth} height={chairWidth} rx={3} />
                                    <rect x={cx + halfW + chairGap} y={cy - 10} width={chairDepth} height={chairWidth} rx={3} />
                                    </>
                                ) : (
                                    <>
                                    <rect x={cx - 10} y={cy - halfH - chairGap - chairDepth} width={chairWidth} height={chairDepth} rx={3} />
                                    <rect x={cx - 10} y={cy + halfH + chairGap} width={chairWidth} height={chairDepth} rx={3} />
                                    {table.seats >= 4 && (
                                        <>
                                        <rect x={cx - halfW - chairGap - chairDepth} y={cy - 10} width={chairDepth} height={chairWidth} rx={3} />
                                        <rect x={cx + halfW + chairGap} y={cy - 10} width={chairDepth} height={chairWidth} rx={3} />
                                        </>
                                    )}
                                    </>
                                )}
                            </g>

                            {/* Table Surface */}
                            <g filter={`url(#shadow-${table.id})`}>
                                {table.type === 'window' ? (
                                <circle cx={cx} cy={cy} r="26" fill={colors.fill} stroke={colors.stroke} strokeWidth="2" />
                                ) : table.type === 'booth' ? (
                                <rect x={cx - 32} y={cy - 22} width={64} height={44} rx={8} fill={colors.fill} stroke={colors.stroke} strokeWidth="2" />
                                ) : (
                                <rect x={cx - 24} y={cy - 24} width={48} height={48} rx={8} fill={colors.fill} stroke={colors.stroke} strokeWidth="2" />
                                )}
                            </g>
                        </svg>
                     </div>
                  </div>

                  {/* Card Footer - Status Badge */}
                  <div className="absolute bottom-0 left-0 w-full p-5 z-10 pointer-events-none">
                     <div className="pointer-events-auto inline-block">
                        {isOccupied ? (
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-50 text-brand-red text-xs font-bold border border-red-100">
                            <div className="w-2 h-2 rounded-full bg-brand-red"></div> Occupied
                            </div>
                        ) : isReserved ? (
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-yellow-50 text-yellow-700 text-xs font-bold border border-yellow-100">
                            <div className="w-2 h-2 rounded-full bg-yellow-500"></div> Reserved
                            </div>
                        ) : (
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-50 text-brand-green text-xs font-bold border border-green-100 group-hover:bg-brand-green group-hover:text-white group-hover:border-brand-green transition-colors">
                            <div className="w-2 h-2 rounded-full bg-current"></div> Available
                            </div>
                        )}
                     </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // --- Ordering View ---
  return (
    <div className="flex h-full bg-brand-background overflow-hidden font-sans relative">
      
      {/* LEFT: Menu Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden min-w-0">
        
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-8 py-5 flex justify-between items-center shadow-sm z-20 shrink-0">
           <div className="flex items-center gap-4">
             {!isCustomerView && (
               <button onClick={() => setSelectedTable(null)} className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 text-gray-600 hover:bg-brand-dark hover:text-white transition-all border border-gray-200">
                 <ArrowLeft size={20} />
               </button>
             )}
             <div>
               <h2 className="text-2xl font-black text-brand-dark leading-none tracking-tight">
                 {isCustomerView ? 'Menu' : `Table ${selectedTable}`}
               </h2>
               <div className="flex items-center gap-2 mt-1.5">
                 <span className={`w-2 h-2 rounded-full ${isCustomerView ? 'bg-brand-teal' : 'bg-brand-orange'}`}></span>
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    {isCustomerView ? 'Dine-In • Guest' : 'New Order • Waiter Mode'}
                 </p>
               </div>
             </div>
           </div>
           
           <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search items..." 
                className="pl-10 pr-4 py-3 rounded-xl bg-gray-100 border-transparent focus:bg-white focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 w-72 transition-all text-sm font-bold outline-none" 
              />
           </div>
        </div>

        {/* Categories */}
        <div className="bg-white/80 backdrop-blur-md border-b border-gray-200 px-8 py-3 flex gap-3 overflow-x-auto no-scrollbar shrink-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap border ${
                category === cat 
                  ? 'bg-brand-dark text-white border-brand-dark shadow-lg shadow-gray-200' 
                  : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="flex-1 overflow-y-auto p-8 bg-brand-background">
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-6 pb-20">
            {filteredMenu.map(item => {
              const isSoldOut = item.id === SOLD_OUT_ID;
              return (
                <div 
                  key={item.id} 
                  onClick={() => addToCart(item)} 
                  className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer group hover:shadow-xl hover:-translate-y-1 hover:border-brand-orange/30 transition-all flex flex-col h-[320px] ${isSoldOut ? 'opacity-60 grayscale' : ''}`}
                >
                  <div className="h-44 overflow-hidden relative shrink-0">
                     <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                     <div className="absolute top-4 right-4 bg-white/95 backdrop-blur text-brand-dark px-3 py-1.5 rounded-lg text-xs font-black shadow-sm">
                       RM {item.price.toFixed(2)}
                     </div>
                     {isSoldOut && (
                       <div className="absolute inset-0 bg-black/50 flex items-center justify-center backdrop-blur-sm">
                         <span className="bg-red-600 text-white text-xs font-black px-4 py-1.5 rounded-lg uppercase tracking-widest transform -rotate-6 shadow-xl border border-white/20">Sold Out</span>
                       </div>
                     )}
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-bold text-brand-dark text-lg leading-tight mb-2 group-hover:text-brand-orange transition-colors">{item.name}</h3>
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-4 flex-1">{item.description}</p>
                    <button 
                      disabled={isSoldOut}
                      className={`mt-auto w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                        isSoldOut 
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                        : 'bg-brand-background text-brand-dark hover:bg-brand-orange hover:text-white hover:shadow-md'
                      }`}
                    >
                      <Plus size={16} /> Add to Order
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* RIGHT: Cart Sidebar */}
      <div className="w-[420px] bg-white border-l border-gray-200 flex flex-col shadow-2xl z-30 relative shrink-0">
        <div className="p-6 border-b border-gray-100 bg-white">
          <h3 className="text-xl font-black text-brand-dark flex items-center gap-2">
            <Utensils size={20} className="text-brand-orange" /> Current Order
          </h3>
          <p className="text-xs text-gray-400 mt-1 font-medium">Order ID: #tmp-{Math.floor(Date.now() / 1000).toString().slice(-4)}</p>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/30">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-300">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                 <ChefHat size={40} className="opacity-40" />
              </div>
              <p className="font-bold text-lg text-gray-400">Cart is empty</p>
              <p className="text-sm text-gray-400 mt-1">Select items from the menu</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 group hover:border-brand-orange/30 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1 pr-4">
                    <h4 className="font-bold text-brand-dark text-base leading-tight mb-1">{item.name}</h4>
                    <p className="text-xs text-gray-500 font-medium">RM {item.price.toFixed(2)}</p>
                    {item.notes && (
                      <p className="text-[10px] text-brand-orange mt-2 bg-orange-50 px-2 py-1 rounded-lg inline-block font-bold border border-orange-100">
                        "{item.notes}"
                      </p>
                    )}
                  </div>
                  <span className="font-bold text-brand-dark">RM {(item.price * item.quantity).toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between items-center pt-2 border-t border-gray-50 mt-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); openRemarksModal(item.id, item.notes); }}
                    className={`text-[10px] font-bold flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-colors ${
                      item.notes 
                        ? 'text-brand-orange bg-orange-50 border border-orange-100' 
                        : 'text-gray-400 bg-gray-100 hover:bg-gray-200 hover:text-gray-600'
                    }`}
                  >
                    <Edit2 size={12} /> {item.notes ? 'Edit Note' : 'Add Note'}
                  </button>

                  <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
                     <button 
                        onClick={(e) => { e.stopPropagation(); updateQty(item.id, -1); }} 
                        className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm text-gray-600 hover:text-red-500 transition-all active:scale-95"
                      >
                        <Minus size={14} strokeWidth={2.5} />
                      </button>
                     <span className="font-black text-sm w-8 text-center text-brand-dark">{item.quantity}</span>
                     <button 
                        onClick={(e) => { e.stopPropagation(); updateQty(item.id, 1); }} 
                        className="w-8 h-8 flex items-center justify-center bg-brand-dark text-white rounded-lg shadow-sm hover:bg-brand-orange transition-all active:scale-95"
                      >
                        <Plus size={14} strokeWidth={2.5} />
                      </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-white border-t border-gray-200 shadow-[0_-4px_30px_rgba(0,0,0,0.05)] z-20">
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-gray-500 text-sm font-medium"><span>Subtotal</span><span>RM {subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-gray-500 text-sm font-medium"><span>Tax (6%)</span><span>RM {tax.toFixed(2)}</span></div>
            <div className="flex justify-between text-gray-500 text-sm font-medium"><span>Service (10%)</span><span>RM {serviceCharge.toFixed(2)}</span></div>
            <div className="flex justify-between items-end pt-4 border-t border-dashed border-gray-200 mt-2">
              <span className="font-black text-brand-dark text-lg">Total</span>
              <span className="font-black text-3xl text-brand-orange tracking-tight">RM {total.toFixed(2)}</span>
            </div>
          </div>
          
          <button 
            onClick={handleSendToKitchen}
            disabled={cart.length === 0}
            className={`w-full py-4 rounded-xl flex items-center justify-center font-black text-lg shadow-xl hover:shadow-2xl transition-all active:scale-[0.98] ${
              isSent 
                ? 'bg-brand-green text-white' 
                : 'bg-brand-orange text-white hover:bg-orange-700 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed disabled:shadow-none'
            }`}
          >
            {isSent ? 'Sent to Kitchen!' : <><Send className="mr-2.5 w-5 h-5" strokeWidth={2.5} /> Confirm Order</>}
          </button>
        </div>
      </div>
      
      {/* Remarks Modal */}
      {isRemarksModalOpen && (
        <div className="absolute inset-0 z-50 bg-brand-dark/40 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
           <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                 <h3 className="font-bold text-lg text-brand-dark">Special Instructions</h3>
                 <button onClick={() => setIsRemarksModalOpen(false)} className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                   <X size={20} />
                 </button>
              </div>
              <div className="p-6">
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">Chef Notes</p>
                 <textarea 
                   autoFocus
                   value={currentRemark}
                   onChange={(e) => setCurrentRemark(e.target.value)}
                   className="w-full h-32 border border-gray-200 rounded-xl p-4 text-sm focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange outline-none resize-none bg-brand-background focus:bg-white transition-all font-medium text-brand-dark"
                   placeholder="e.g. Less spicy, no peanuts..."
                 />
                 <div className="flex gap-4 mt-6">
                    <button 
                      onClick={() => setIsRemarksModalOpen(false)}
                      className="flex-1 py-3 text-gray-500 font-bold hover:bg-gray-100 rounded-xl transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={saveRemark}
                      className="flex-1 py-3 bg-brand-orange text-white font-bold rounded-xl shadow-md hover:bg-orange-700 transition-colors"
                    >
                      Save Note
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Ordering;