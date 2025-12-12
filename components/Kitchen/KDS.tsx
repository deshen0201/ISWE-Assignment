import React, { useEffect, useState, useMemo } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { CheckCircle, Flame, Clock, AlertCircle } from 'lucide-react';

const KDS: React.FC = () => {
  const { orders, updateOrderStatus } = useRestaurant();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const activeOrders = orders.filter(o => o.status !== 'served' && o.status !== 'ready');

  const itemSummary = useMemo(() => {
    const summary: Record<string, number> = {};
    activeOrders.forEach(order => {
      order.items.forEach(item => {
        summary[item.name] = (summary[item.name] || 0) + item.quantity;
      });
    });
    return Object.entries(summary).sort((a, b) => b[1] - a[1]);
  }, [activeOrders]);

  const getTimerColor = (createdAt: number) => {
    const diffMins = (now - createdAt) / 60000;
    if (diffMins > 20) return { bg: 'bg-red-50', border: 'border-red-200', text: 'text-brand-red', icon: 'text-brand-red', badge: 'bg-brand-red' };
    if (diffMins > 10) return { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', icon: 'text-yellow-600', badge: 'bg-yellow-400' };
    return { bg: 'bg-green-50', border: 'border-green-200', text: 'text-brand-green', icon: 'text-brand-green', badge: 'bg-brand-green' };
  };

  const formatTimer = (createdAt: number) => {
    const diffSecs = Math.floor((now - createdAt) / 1000);
    const mins = Math.floor(diffSecs / 60);
    const secs = diffSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex h-full bg-brand-background text-brand-dark font-sans overflow-hidden">
      {/* Main Ticket Area */}
      <div className="flex-1 p-6 lg:p-8 overflow-x-auto overflow-y-hidden">
        {/* Header Bar */}
        <div className="flex justify-between items-center mb-8">
          <div>
             <h1 className="text-3xl font-black text-brand-dark tracking-tight">Production Monitor</h1>
             <p className="text-gray-500 font-medium mt-1">Live Kitchen Feed • {activeOrders.length} Pending</p>
          </div>
          <div className="flex gap-4 text-sm font-bold bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
             <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-green-50 text-brand-green border border-green-100"><div className="w-2.5 h-2.5 bg-brand-green rounded-full shadow-sm"></div> &lt; 10m</div>
             <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-yellow-50 text-yellow-700 border border-yellow-100"><div className="w-2.5 h-2.5 bg-yellow-500 rounded-full shadow-sm"></div> 10-20m</div>
             <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-red-50 text-brand-red border border-red-100"><div className="w-2.5 h-2.5 bg-brand-red rounded-full shadow-sm"></div> &gt; 20m</div>
          </div>
        </div>

        {/* Tickets Grid */}
        <div className="flex gap-6 h-[calc(100%-100px)] content-start pb-4">
           {activeOrders.length === 0 ? (
             <div className="w-full flex flex-col items-center justify-center h-full text-gray-300 border-4 border-dashed border-gray-200 rounded-[2.5rem] bg-gray-50/50">
               <CheckCircle size={80} className="mb-6 opacity-40" />
               <h2 className="text-3xl font-bold text-gray-400">All Orders Cleared</h2>
               <p className="font-medium text-lg mt-2">Kitchen is quiet</p>
             </div>
           ) : (
             activeOrders.map(order => {
               const colors = getTimerColor(order.createdAt);
               return (
                 <div key={order.id} className={`flex-shrink-0 w-[360px] flex flex-col bg-white rounded-3xl overflow-hidden border ${colors.border} shadow-lg h-full max-h-full transition-transform hover:-translate-y-1 relative group`}>
                    
                    {/* Urgency Stripe */}
                    <div className={`h-2 w-full ${colors.badge}`}></div>

                    {/* Header */}
                    <div className={`p-5 flex justify-between items-center border-b border-gray-100 ${colors.bg}`}>
                       <div className="flex flex-col">
                         <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-0.5">Table No.</span>
                         <span className="text-4xl font-black text-brand-dark">{order.tableId}</span>
                       </div>
                       <div className="flex flex-col items-end">
                         <div className={`flex items-center gap-2 text-sm font-bold ${colors.text} bg-white px-3 py-1.5 rounded-xl shadow-sm border border-white/50`}>
                            <Clock size={16} />
                            <span className="font-mono text-xl tracking-tight">{formatTimer(order.createdAt)}</span>
                         </div>
                       </div>
                    </div>

                    {/* Order Items */}
                    <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-white">
                       {order.items.map((item, idx) => (
                         <div key={idx} className="flex items-start gap-5">
                              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 border border-gray-200 text-brand-dark font-black text-xl shrink-0 shadow-sm">
                                {item.quantity}
                              </div>
                              <div className="flex-1 pt-0.5">
                                <span className="font-bold text-xl text-brand-dark leading-tight block">{item.name}</span>
                                {item.notes && (
                                  <div className="mt-2 flex items-start gap-2 text-brand-red bg-red-50 p-2 rounded-lg border border-red-100">
                                     <AlertCircle size={16} className="mt-0.5 shrink-0" />
                                     <p className="text-sm font-bold italic leading-tight uppercase tracking-wide">
                                       {item.notes}
                                     </p>
                                  </div>
                                )}
                              </div>
                         </div>
                       ))}
                    </div>

                    {/* Footer Action */}
                    <div className="p-5 bg-gray-50 border-t border-gray-200">
                        <button 
                        onClick={() => updateOrderStatus(order.id, 'ready')}
                        className="w-full py-4 bg-white border-2 border-brand-green text-brand-green hover:bg-brand-green hover:text-white transition-all rounded-2xl font-black text-xl uppercase tracking-widest flex items-center justify-center gap-3 shadow-sm hover:shadow-xl active:scale-[0.98]"
                        >
                        <CheckCircle size={24} /> Mark Ready
                        </button>
                    </div>
                 </div>
               );
             })
           )}
        </div>
      </div>

      {/* Sidebar Summary */}
      <div className="w-[380px] bg-white border-l border-gray-200 flex flex-col shadow-2xl z-10 relative">
         <div className="p-8 border-b border-gray-100 bg-white">
           <h2 className="text-2xl font-black text-brand-dark flex items-center gap-2 tracking-tight">
             <Flame className="text-brand-orange fill-brand-orange" /> Item Summary
           </h2>
           <p className="text-gray-400 text-xs mt-2 uppercase tracking-widest font-bold">Consolidated View</p>
         </div>
         
         <div className="flex-1 overflow-y-auto p-6 space-y-3 bg-gray-50/30">
              {itemSummary.map(([name, count], index) => (
                <div key={name} className={`flex justify-between items-center p-5 rounded-2xl border transition-all ${index < 3 ? 'bg-orange-50 border-orange-100 shadow-sm' : 'bg-white border-gray-200'}`}>
                  <span className={`font-bold text-base leading-tight w-2/3 ${index < 3 ? 'text-brand-dark' : 'text-gray-600'}`}>{name}</span>
                  <div className={`w-10 h-10 flex items-center justify-center rounded-xl font-black text-lg ${index < 3 ? 'bg-brand-orange text-white shadow-md' : 'bg-gray-100 text-gray-500'}`}>
                      {count}
                  </div>
                </div>
              ))}
              {itemSummary.length === 0 && (
                <div className="text-center py-20 opacity-40">
                    <p className="text-gray-400 font-bold text-lg">No pending items</p>
                </div>
              )}
         </div>
         
         <div className="p-8 bg-brand-dark text-white shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-20">
            <div className="flex justify-between items-center">
               <span className="text-gray-400 text-sm font-bold uppercase tracking-widest">Total Tickets</span>
               <span className="text-brand-orange font-black text-4xl">{activeOrders.length}</span>
            </div>
         </div>
      </div>
    </div>
  );
};

export default KDS;