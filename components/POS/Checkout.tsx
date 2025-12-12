import React, { useState } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { CreditCard, Banknote, QrCode, Printer, Mail, CheckCircle, UserPlus, Scissors, Ticket, Ban, RefreshCw, X, LayoutGrid, ChevronRight, Calculator, Send } from 'lucide-react';

const Checkout: React.FC = () => {
  const { tables, orders, processPayment } = useRestaurant();
  const [selectedTableId, setSelectedTableId] = useState<number | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'qr' | null>(null);
  const [isCashModalOpen, setIsCashModalOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [amountTendered, setAmountTendered] = useState<string>('');
  const [step, setStep] = useState(1);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const getTableBill = (tableId: number) => {
    const tableOrders = orders.filter(o => o.tableId === tableId && o.status !== 'served');
    const subtotal = tableOrders.reduce((sum, order) => {
      return sum + order.items.reduce((orderSum, item) => orderSum + (item.price * item.quantity), 0);
    }, 0);
    const serviceCharge = subtotal * 0.10;
    const tax = subtotal * 0.06;
    return { subtotal, serviceCharge, tax, total: subtotal + serviceCharge + tax, items: tableOrders.flatMap(o => o.items) };
  };

  const selectedBill = selectedTableId ? getTableBill(selectedTableId) : null;

  const handleQuickPayment = (method: 'card' | 'qr') => {
    if (!selectedTableId || !selectedBill) return;
    setPaymentMethod(method);
    if (method === 'qr') {
      setIsQRModalOpen(true);
    } else {
      processPayment(selectedTableId, selectedBill.total);
      setStep(3);
    }
  };

  const handleQRPaymentConfirm = () => {
    if (!selectedTableId || !selectedBill) return;
    processPayment(selectedTableId, selectedBill.total);
    setIsQRModalOpen(false);
    setStep(3);
  };

  const handleCashPayment = () => {
    if (!selectedTableId || !selectedBill) return;
    const tendered = parseFloat(amountTendered);
    if (isNaN(tendered) || tendered < selectedBill.total) {
        alert("Insufficient amount tendered");
        return;
    }
    processPayment(selectedTableId, selectedBill.total);
    setPaymentMethod('cash');
    setIsCashModalOpen(false);
    setStep(3);
  };

  const handleKeypadInput = (val: string) => {
    if (val === 'C') {
        setAmountTendered('');
    } else if (val === 'BS') {
        setAmountTendered(prev => prev.slice(0, -1));
    } else if (val === '.') {
        if (!amountTendered.includes('.')) setAmountTendered(prev => prev + '.');
    } else {
        setAmountTendered(prev => prev + val);
    }
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handlePrint = () => {
    showToast("Printing receipt to thermal printer...");
  };

  const handleEmailClick = () => {
    setEmailModalOpen(true);
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailModalOpen(false);
    showToast(`Receipt emailed to ${emailInput || 'customer'}`);
    setEmailInput('');
  };

  const resetPOS = () => {
    setStep(1);
    setSelectedTableId(null);
    setPaymentMethod(null);
    setAmountTendered('');
    setToast(null);
    setEmailModalOpen(false);
    setIsQRModalOpen(false);
    setIsCashModalOpen(false);
  };

  // --- SUCCESS SCREEN ---
  if (step === 3) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-brand-background animate-in zoom-in duration-300 font-sans relative">
         {toast && (
            <div className="absolute top-10 bg-brand-dark text-white px-6 py-3 rounded-full shadow-2xl animate-in fade-in slide-in-from-top-4 z-50 flex items-center gap-2">
                <CheckCircle size={18} className="text-brand-green" />
                <span className="font-bold text-sm">{toast}</span>
            </div>
         )}

         {emailModalOpen && (
             <div className="absolute inset-0 z-40 bg-brand-dark/40 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
                 <div className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-sm animate-in zoom-in-95">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-lg text-brand-dark flex items-center gap-2">
                            <Mail size={20} className="text-brand-teal" /> Email Receipt
                        </h3>
                        <button onClick={() => setEmailModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                            <X size={20} />
                        </button>
                    </div>
                    <form onSubmit={handleSendEmail}>
                        <p className="text-sm text-gray-500 mb-2 font-medium">Customer Email Address</p>
                        <input 
                            autoFocus
                            type="email" 
                            required
                            placeholder="customer@example.com" 
                            value={emailInput}
                            onChange={e => setEmailInput(e.target.value)}
                            className="w-full p-4 border border-gray-200 rounded-xl mb-6 focus:ring-2 focus:ring-brand-teal focus:border-brand-teal outline-none font-bold text-brand-dark bg-gray-50 focus:bg-white transition-colors"
                        />
                        <div className="flex gap-3">
                            <button 
                                type="button" 
                                onClick={() => setEmailModalOpen(false)} 
                                className="flex-1 py-3 text-gray-500 font-bold hover:bg-gray-100 rounded-xl transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit" 
                                className="flex-1 py-3 bg-brand-teal text-white font-bold rounded-xl shadow-md hover:bg-teal-700 transition-colors flex items-center justify-center gap-2"
                            >
                                <Send size={16} /> Send
                            </button>
                        </div>
                    </form>
                 </div>
             </div>
         )}

         <div className="w-24 h-24 bg-brand-green rounded-full flex items-center justify-center shadow-xl mb-6 ring-8 ring-green-100">
           <CheckCircle className="w-12 h-12 text-white" strokeWidth={3} />
         </div>
         <h1 className="text-4xl font-black text-brand-dark mb-2 tracking-tight">Payment Successful</h1>
         <p className="text-slate-500 mb-10 font-mono text-lg font-medium">Tx ID: #TX-{Math.floor(Math.random()*10000)}</p>
         
         <div className="flex gap-6">
           <button 
             onClick={handlePrint}
             className="flex flex-col items-center justify-center w-36 h-36 bg-white border-2 border-gray-100 rounded-2xl hover:border-brand-orange hover:text-brand-orange hover:shadow-lg transition-all text-slate-500 font-bold gap-3 shadow-sm active:scale-95"
           >
             <Printer className="w-8 h-8" /> 
             Print
           </button>
           <button 
             onClick={handleEmailClick}
             className="flex flex-col items-center justify-center w-36 h-36 bg-white border-2 border-gray-100 rounded-2xl hover:border-brand-teal hover:text-brand-teal hover:shadow-lg transition-all text-slate-500 font-bold gap-3 shadow-sm active:scale-95"
           >
             <Mail className="w-8 h-8" /> 
             Email
           </button>
           <button 
             onClick={resetPOS}
             className="flex flex-col items-center justify-center w-36 h-36 bg-brand-teal text-white rounded-2xl hover:bg-teal-700 transition-all font-bold gap-3 shadow-xl active:scale-95"
           >
             <RefreshCw className="w-8 h-8" /> 
             New Sale
           </button>
         </div>
      </div>
    );
  }

  // --- MAIN POS INTERFACE ---
  return (
    <div className="h-full bg-brand-background p-6 lg:p-8 flex gap-6 overflow-hidden font-sans text-brand-dark">
       
       {/* COLUMN 1: TABLE GRID (30%) */}
       <div className="w-3/12 flex flex-col gap-6">
          <div className="flex items-center justify-between">
             <h2 className="text-2xl font-black text-brand-dark flex items-center gap-2 tracking-tight">
               Active Tables
             </h2>
             <span className="text-xs font-bold bg-white border border-gray-200 px-3 py-1 rounded-full text-slate-500 shadow-sm">
                {tables.filter(t => t.status === 'occupied').length} Active
             </span>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-2 gap-4 content-start">
             {tables.map(table => {
                const bill = getTableBill(table.id);
                const isOccupied = table.status === 'occupied';
                const isSelected = selectedTableId === table.id;

                return (
                  <button
                    key={table.id}
                    onClick={() => isOccupied && setSelectedTableId(table.id)}
                    disabled={!isOccupied}
                    className={`relative p-4 rounded-2xl border text-left transition-all h-32 flex flex-col justify-between group ${
                      isSelected 
                        ? 'bg-brand-dark text-white border-brand-dark shadow-xl scale-[1.03] z-10' 
                        : isOccupied 
                          ? 'bg-white border-orange-100 hover:border-brand-orange hover:shadow-lg shadow-sm' 
                          : 'bg-gray-100 border-transparent opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className={`text-3xl font-black ${isSelected ? 'text-white' : 'text-brand-dark'}`}>
                        {table.label}
                      </span>
                      {isOccupied && (
                        <div className={`w-3 h-3 rounded-full ${isSelected ? 'bg-brand-orange' : 'bg-brand-orange'} animate-pulse shadow-sm`}></div>
                      )}
                    </div>

                    <div>
                      {isOccupied ? (
                        <>
                          <p className={`text-[10px] uppercase font-bold tracking-wider mb-1 ${isSelected ? 'text-gray-400' : 'text-gray-400'}`}>Current Bill</p>
                          <p className={`text-xl font-bold font-mono ${isSelected ? 'text-brand-orange' : 'text-brand-dark'}`}>
                            RM{bill.total.toFixed(2)}
                          </p>
                        </>
                      ) : (
                         <p className="text-sm font-bold text-gray-400">Empty</p>
                      )}
                    </div>
                  </button>
                );
             })}
          </div>
       </div>

       {/* COLUMN 2: RECEIPT VIEW (40%) */}
       <div className="w-5/12 bg-white rounded-2xl shadow-lg flex flex-col overflow-hidden border border-gray-100 relative">
          {/* Header */}
          <div className="p-6 border-b border-dashed border-gray-200 bg-gray-50/50">
             <div className="flex justify-between items-center mb-4">
               <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Order ID</span>
                  <span className="font-mono font-bold text-brand-dark text-lg">#{selectedTableId ? (selectedTableId * 2382).toString() : '---'}</span>
               </div>
               <button className="flex items-center gap-2 bg-white border border-gray-200 text-brand-teal px-4 py-2 rounded-xl text-xs font-bold hover:bg-teal-50 hover:border-teal-200 transition-colors shadow-sm">
                 <UserPlus size={14} /> Link Customer
               </button>
             </div>
             <div className="text-center py-2">
               <h2 className="font-black text-2xl tracking-tight text-brand-dark">JomMakan Fusion</h2>
               <p className="text-xs text-gray-400 font-medium mt-1">123 Culinary Road, Penang, Malaysia</p>
             </div>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 bg-white">
             {selectedTableId && selectedBill ? (
               <div className="space-y-4">
                 {selectedBill.items.map((item, idx) => (
                   <div key={idx} className="flex justify-between items-start text-sm group">
                     <div className="flex gap-4">
                       <span className="font-mono font-bold text-gray-400 w-8 pt-0.5">{item.quantity}x</span>
                       <div>
                         <p className="font-bold text-brand-dark leading-tight text-base">{item.name}</p>
                         {item.notes && <p className="text-[10px] text-gray-400 italic mt-0.5">{item.notes}</p>}
                       </div>
                     </div>
                     <span className="font-mono font-bold text-brand-dark">{(item.price * item.quantity).toFixed(2)}</span>
                   </div>
                 ))}
               </div>
             ) : (
               <div className="h-full flex flex-col items-center justify-center text-gray-300">
                 <Ticket size={64} strokeWidth={1} className="opacity-50" />
                 <p className="mt-4 font-bold text-gray-400">Select a table to view bill</p>
               </div>
             )}
          </div>

          {/* Footer Totals */}
          {selectedTableId && selectedBill && (
             <div className="bg-gray-50 p-6 border-t border-gray-200">
               <div className="space-y-2 mb-6 text-sm text-gray-600">
                 <div className="flex justify-between font-medium">
                   <span>Subtotal</span>
                   <span className="font-mono">RM {selectedBill.subtotal.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between text-xs text-gray-500">
                   <span>Service Tax (6%)</span>
                   <span className="font-mono">RM {selectedBill.tax.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between text-xs text-gray-500">
                   <span>Service Charge (10%)</span>
                   <span className="font-mono">RM {selectedBill.serviceCharge.toFixed(2)}</span>
                 </div>
               </div>
               
               <div className="bg-brand-dark text-white p-6 -mx-6 -mb-6 flex justify-between items-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10"></div>
                  <span className="font-bold text-gray-400 uppercase tracking-widest text-sm relative z-10">Total Due</span>
                  <span className="font-black text-4xl tracking-tighter text-brand-orange relative z-10">RM {selectedBill.total.toFixed(2)}</span>
               </div>
             </div>
          )}
       </div>

       {/* COLUMN 3: ACTION PANEL (30%) */}
       <div className="w-4/12 flex flex-col gap-6">
          {/* Action Grid */}
          <div className="grid grid-cols-2 gap-4">
             <button disabled={!selectedTableId} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 hover:border-brand-teal hover:bg-teal-50 flex flex-col items-center gap-2 text-brand-dark disabled:opacity-50 transition-all hover:-translate-y-0.5">
               <Scissors size={24} className="text-gray-600" /> <span className="text-xs font-bold uppercase tracking-wide">Split Bill</span>
             </button>
             <button disabled={!selectedTableId} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 hover:border-brand-teal hover:bg-teal-50 flex flex-col items-center gap-2 text-brand-dark disabled:opacity-50 transition-all hover:-translate-y-0.5">
               <Ticket size={24} className="text-gray-600" /> <span className="text-xs font-bold uppercase tracking-wide">Voucher</span>
             </button>
             <button disabled={!selectedTableId} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 hover:border-brand-teal hover:bg-teal-50 flex flex-col items-center gap-2 text-brand-dark disabled:opacity-50 transition-all hover:-translate-y-0.5">
               <Ban size={24} className="text-gray-600" /> <span className="text-xs font-bold uppercase tracking-wide">Waive Tax</span>
             </button>
             <button disabled={!selectedTableId} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 hover:border-brand-teal hover:bg-teal-50 flex flex-col items-center gap-2 text-brand-dark disabled:opacity-50 transition-all hover:-translate-y-0.5">
               <Calculator size={24} className="text-gray-600" /> <span className="text-xs font-bold uppercase tracking-wide">Custom</span>
             </button>
          </div>

          {/* Payment Methods */}
          <div className="flex-1 flex flex-col gap-4">
             <button 
               onClick={() => setIsCashModalOpen(true)}
               disabled={!selectedTableId}
               className="flex-1 bg-brand-green text-white rounded-2xl shadow-lg hover:bg-green-700 hover:shadow-green-500/30 transition-all flex items-center justify-between px-8 group disabled:opacity-50 disabled:grayscale disabled:shadow-none hover:-translate-y-1"
             >
                <div className="flex items-center gap-5">
                  <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm"><Banknote className="w-8 h-8" /></div>
                  <div className="text-left">
                    <span className="block font-black text-2xl tracking-wide">CASH</span>
                    <span className="text-green-100 text-xs font-bold tracking-wide">Keypad Entry</span>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
             </button>

             <button 
               onClick={() => handleQuickPayment('card')}
               disabled={!selectedTableId}
               className="flex-1 bg-brand-navy text-white rounded-2xl shadow-lg hover:bg-blue-900 hover:shadow-blue-900/30 transition-all flex items-center justify-between px-8 group disabled:opacity-50 disabled:grayscale disabled:shadow-none hover:-translate-y-1"
             >
                <div className="flex items-center gap-5">
                  <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm"><CreditCard className="w-8 h-8" /></div>
                  <div className="text-left">
                    <span className="block font-black text-2xl tracking-wide">CARD</span>
                    <span className="text-blue-200 text-xs font-bold tracking-wide">Visa / Master</span>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
             </button>

             <button 
               onClick={() => handleQuickPayment('qr')}
               disabled={!selectedTableId}
               className="flex-1 bg-brand-orange text-white rounded-2xl shadow-lg hover:bg-orange-700 hover:shadow-orange-500/30 transition-all flex items-center justify-between px-8 group disabled:opacity-50 disabled:grayscale disabled:shadow-none hover:-translate-y-1"
             >
                <div className="flex items-center gap-5">
                  <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm"><QrCode className="w-8 h-8" /></div>
                  <div className="text-left">
                    <span className="block font-black text-2xl tracking-wide">TNG / QR</span>
                    <span className="text-orange-100 text-xs font-bold tracking-wide">DuitNow Scan</span>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
             </button>
          </div>
       </div>

       {/* CASH PAYMENT MODAL */}
       {isCashModalOpen && selectedBill && (
          <div className="absolute inset-0 z-50 bg-brand-dark/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
             <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col animate-in zoom-in-95">
                <div className="bg-brand-dark p-8 flex justify-between items-start text-white">
                   <div>
                     <p className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-1">Total Amount Due</p>
                     <p className="text-5xl font-black text-brand-orange tracking-tight">RM {selectedBill.total.toFixed(2)}</p>
                   </div>
                   <button onClick={() => setIsCashModalOpen(false)} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><X size={20} /></button>
                </div>

                <div className="p-8 bg-brand-background flex-1">
                   <div className="bg-white border-2 border-brand-orange rounded-2xl p-4 mb-6 flex justify-between items-center shadow-sm">
                      <span className="text-gray-500 font-bold uppercase text-xs tracking-wider">Tendered</span>
                      <span className="text-4xl font-mono font-black text-brand-dark tracking-tight">{amountTendered || '0.00'}</span>
                   </div>

                   <div className="grid grid-cols-3 gap-4 mb-8">
                      {['1','2','3','4','5','6','7','8','9','C','0','.'].map(key => (
                        <button 
                          key={key}
                          onClick={() => key === 'C' ? setAmountTendered('') : handleKeypadInput(key)}
                          className={`h-16 rounded-xl font-bold text-2xl shadow-sm active:scale-95 transition-all ${
                            key === 'C' 
                            ? 'bg-red-50 text-brand-red border border-red-100 hover:bg-red-100' 
                            : 'bg-white border border-gray-200 text-brand-dark hover:bg-gray-50 hover:border-gray-300'
                          }`}
                        >
                          {key}
                        </button>
                      ))}
                   </div>

                   {parseFloat(amountTendered || '0') >= selectedBill.total && (
                      <div className="mb-6 p-5 bg-green-50 border border-green-200 rounded-2xl flex justify-between items-center animate-in slide-in-from-top-2">
                         <span className="text-brand-green font-bold uppercase text-xs tracking-wider">Change Due</span>
                         <span className="text-3xl font-black text-brand-green font-mono">
                           RM {(parseFloat(amountTendered) - selectedBill.total).toFixed(2)}
                         </span>
                      </div>
                   )}

                   <button 
                     onClick={handleCashPayment}
                     disabled={parseFloat(amountTendered || '0') < selectedBill.total}
                     className="w-full py-4 bg-brand-green text-white font-black text-xl rounded-2xl shadow-lg hover:bg-green-700 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed disabled:shadow-none transition-all active:scale-[0.98]"
                   >
                     COMPLETE TRANSACTION
                   </button>
                </div>
             </div>
          </div>
       )}

       {/* QR PAYMENT MODAL */}
       {isQRModalOpen && selectedBill && (
          <div className="absolute inset-0 z-50 bg-brand-dark/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
             <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden flex flex-col animate-in zoom-in-95">
                <div className="bg-brand-orange p-6 text-white flex justify-between items-center">
                   <div>
                       <h3 className="font-bold text-lg uppercase tracking-wider mb-1">TNG / DuitNow</h3>
                       <p className="opacity-90 text-sm font-medium">Customer Scan</p>
                   </div>
                   <button onClick={() => setIsQRModalOpen(false)} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                     <X size={20} />
                   </button>
                </div>
                
                <div className="p-8 flex flex-col items-center bg-white flex-1">
                    <div className="bg-white p-4 rounded-3xl border-2 border-brand-dark mb-8 shadow-sm relative group cursor-pointer">
                        <QrCode size={180} className="text-brand-dark group-hover:scale-105 transition-transform duration-500" strokeWidth={1.5} />
                        <div className="absolute top-4 left-4 right-4 h-0.5 bg-brand-orange shadow-[0_0_15px_rgba(230,81,0,0.8)] animate-[pulse_2s_ease-in-out_infinite]"></div>
                    </div>
                    
                    <div className="text-center mb-8 w-full">
                        <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                            <p className="text-gray-400 font-bold text-xs uppercase mb-1 tracking-widest">Amount to Pay</p>
                            <p className="text-4xl font-black text-brand-dark tracking-tight">RM {selectedBill.total.toFixed(2)}</p>
                        </div>
                    </div>

                    <button 
                        onClick={handleQRPaymentConfirm}
                        className="w-full py-4 bg-brand-green text-white font-black text-lg rounded-2xl shadow-lg hover:bg-green-700 hover:shadow-xl transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                    >
                        CONFIRM PAYMENT RECEIVED
                    </button>
                </div>
             </div>
          </div>
       )}
    </div>
  );
};

export default Checkout;