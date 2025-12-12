import React, { useState } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { Calendar, Clock, Users, CheckCircle, ArrowLeft, MapPin, Phone, Mail, User, FileText, ChevronRight } from 'lucide-react';
import { Table } from '../../types';

const Reservation: React.FC = () => {
  const { tables, updateTableStatus } = useRestaurant();
  const [step, setStep] = useState(1);
  const [guestDetails, setGuestDetails] = useState({
    name: '',
    phone: '',
    email: '',
    specialRequest: ''
  });
  
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState<string>('7:00 PM');
  const [partySize, setPartySize] = useState(2);
  const [selectedTable, setSelectedTable] = useState<number | null>(null);

  const times = ['5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'];

  const handleTableSelect = (id: number) => {
    setSelectedTable(id);
  };

  const handleConfirm = () => {
    if (selectedTable) {
      updateTableStatus(selectedTable, 'reserved');
      setStep(4);
    }
  };

  const getTableColor = (t: Table) => {
    if (t.status === 'occupied') return { fill: '#FEE2E2', stroke: '#EF4444', text: '#991B1B' }; // Red-ish
    if (t.status === 'reserved') return { fill: '#FEF9C3', stroke: '#EAB308', text: '#854D0E' }; // Yellow-ish
    if (selectedTable === t.id) return { fill: '#E65100', stroke: '#BF360C', text: 'white' }; // Brand Orange
    return { fill: '#FFFFFF', stroke: '#004D40', text: '#004D40' }; // White with Teal stroke for available
  };

  const StepIndicator = () => (
    <div className="flex items-center justify-center space-x-4 mb-8">
      {[1, 2, 3].map((num) => (
        <React.Fragment key={num}>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all shadow-sm ${
            step >= num ? 'bg-brand-orange text-white shadow-orange-200' : 'bg-gray-100 text-gray-400'
          }`}>
            {num}
          </div>
          {num < 3 && <div className={`w-16 h-1.5 rounded-full ${step > num ? 'bg-brand-orange' : 'bg-gray-100'}`} />}
        </React.Fragment>
      ))}
    </div>
  );

  // Step 1: Preferences
  if (step === 1) {
    return (
      <div className="flex flex-col h-full overflow-y-auto bg-brand-background font-sans">
        {/* Hero Section */}
        <div className="relative h-72 w-full shrink-0">
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80" 
            alt="Restaurant Interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/40 to-transparent flex flex-col justify-end p-8 pb-12">
            <div className="max-w-4xl mx-auto w-full">
                <span className="bg-brand-orange text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 inline-block">Reservations</span>
                <h1 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight">Book a Table</h1>
                <p className="text-gray-200 flex items-center gap-2 font-medium">
                <MapPin size={18} className="text-brand-orange" /> JomMakan Fusion, Penang
                </p>
            </div>
          </div>
        </div>

        <div className="flex-1 px-4 md:px-8 pb-8 -mt-8 relative z-10 max-w-4xl mx-auto w-full">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
            <StepIndicator />
            
            <div className="max-w-md mx-auto space-y-8">
              <div className="text-center mb-8">
                 <h2 className="text-2xl font-black text-brand-dark">Find a Table</h2>
                 <p className="text-gray-500">Select your preferred date and time</p>
              </div>

              {/* Date */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2 uppercase tracking-wide">
                  <Calendar size={16} className="text-brand-orange" /> Date
                </label>
                <input 
                  type="date" 
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange outline-none font-bold text-brand-dark transition-all"
                />
              </div>

              {/* Time */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2 uppercase tracking-wide">
                  <Clock size={16} className="text-brand-orange" /> Time
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {times.map(t => (
                    <button
                      key={t}
                      onClick={() => setSelectedTime(t)}
                      className={`py-3 rounded-xl text-sm font-bold transition-all ${
                        selectedTime === t 
                          ? 'bg-brand-teal text-white shadow-lg shadow-teal-700/30 scale-105' 
                          : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Guests */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2 uppercase tracking-wide">
                  <Users size={16} className="text-brand-orange" /> Party Size
                </label>
                <div className="flex items-center justify-between bg-gray-50 p-2 rounded-2xl border border-gray-200">
                  <button 
                    onClick={() => setPartySize(Math.max(1, partySize - 1))}
                    className="w-14 h-14 bg-white rounded-xl shadow-sm border border-gray-100 text-brand-teal text-2xl font-black hover:bg-teal-50 transition-colors"
                  >-</button>
                  <span className="text-2xl font-black text-brand-dark">{partySize} <span className="text-sm font-bold text-gray-400 uppercase">Guests</span></span>
                  <button 
                    onClick={() => setPartySize(partySize + 1)}
                    className="w-14 h-14 bg-brand-orange rounded-xl shadow-md text-white text-2xl font-black hover:bg-orange-700 transition-colors"
                  >+</button>
                </div>
              </div>

              <button 
                onClick={() => setStep(2)}
                className="w-full mt-8 bg-brand-orange text-white py-4 rounded-xl font-black text-lg shadow-lg hover:bg-orange-700 hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                Search Availability <ChevronRight size={20} strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Step 2: Floor Plan
  if (step === 2) {
    return (
      <div className="flex flex-col h-full bg-brand-background font-sans p-4 md:p-8">
        <div className="max-w-4xl mx-auto w-full h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <button onClick={() => setStep(1)} className="p-3 bg-white rounded-xl shadow-sm text-gray-600 hover:text-brand-dark hover:shadow-md transition-all">
                    <ArrowLeft size={20} />
                </button>
                <h2 className="font-black text-2xl text-brand-dark">Select Your Table</h2>
                <div className="w-12"></div> 
            </div>

            <div className="flex-1 bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col p-6 md:p-8">
                <StepIndicator />
                
                <div className="flex-1 flex flex-col items-center justify-center overflow-auto min-h-[400px]">
                     <div className="relative w-full max-w-[500px] aspect-square">
                        <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
                        <defs>
                            <pattern id="floorGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#F3F4F6" strokeWidth="1.5"/>
                            </pattern>
                            <filter id="tableShadow" x="-50%" y="-50%" width="200%" height="200%">
                            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000000" floodOpacity="0.1"/>
                            </filter>
                            <linearGradient id="windowGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#E0F2FE" stopOpacity="1" />
                            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                            </linearGradient>
                        </defs>

                        <rect x="0" y="0" width="400" height="400" fill="#FFFFFF" rx="20" />
                        <rect x="0" y="0" width="400" height="400" fill="url(#floorGrid)" rx="20" />
                        
                        <path d="M 0 0 L 400 0 L 400 80 L 0 80 Z" fill="url(#windowGradient)" opacity="0.5" />
                        <text x="200" y="40" textAnchor="middle" className="fill-brand-teal text-[10px] font-black tracking-[0.3em] uppercase opacity-60">Ocean View</text>

                        {/* Tables */}
                        {tables.map((table) => {
                            const col = (table.id - 1) % 3;
                            const row = Math.floor((table.id - 1) / 3);
                            const startX = 85;
                            const startY = 110;
                            const gapX = 115;
                            const gapY = 100;
                            const x = startX + col * gapX;
                            const y = startY + row * gapY;
                            const styles = getTableColor(table);
                            const isSelected = selectedTable === table.id;
                            const chairColor = table.status === 'available' ? '#E2E8F0' : '#F1F5F9';

                            // Dimensions
                            const halfW = table.type === 'booth' ? 32 : table.type === 'window' ? 26 : 24;
                            const halfH = table.type === 'booth' ? 22 : table.type === 'window' ? 26 : 24;
                            const chairGap = 5;
                            const chairDepth = 12;
                            const chairWidth = 24;
                            
                            return (
                            <g 
                                key={table.id} 
                                onClick={() => table.status === 'available' && handleTableSelect(table.id)}
                                className={`${table.status === 'available' ? 'cursor-pointer hover:opacity-90' : 'cursor-not-allowed'} transition-all duration-300`}
                                style={{ 
                                    transformOrigin: `${x}px ${y}px`, 
                                    transform: isSelected ? 'scale(1.15)' : 'scale(1)',
                                    opacity: (table.status !== 'available' && !isSelected) ? 0.6 : 1
                                }}
                            >
                                {isSelected && <circle cx={x} cy={y} r="50" fill="#E65100" opacity="0.1" animate="pulse" />}

                                {/* Chairs */}
                                <g fill={chairColor} stroke="#CBD5E1" strokeWidth="0.5">
                                    {table.seats === 6 ? (
                                        <>
                                        <rect x={x - 28} y={y - halfH - chairGap - chairDepth} width={chairWidth} height={chairDepth} rx={4} />
                                        <rect x={x + 4} y={y - halfH - chairGap - chairDepth} width={chairWidth} height={chairDepth} rx={4} />
                                        <rect x={x - 28} y={y + halfH + chairGap} width={chairWidth} height={chairDepth} rx={4} />
                                        <rect x={x + 4} y={y + halfH + chairGap} width={chairWidth} height={chairDepth} rx={4} />
                                        <rect x={x - halfW - chairGap - chairDepth} y={y - 12} width={chairDepth} height={chairWidth} rx={4} />
                                        <rect x={x + halfW + chairGap} y={y - 12} width={chairDepth} height={chairWidth} rx={4} />
                                        </>
                                    ) : (
                                        <>
                                        <rect x={x - 12} y={y - halfH - chairGap - chairDepth} width={chairWidth} height={chairDepth} rx={4} />
                                        <rect x={x - 12} y={y + halfH + chairGap} width={chairWidth} height={chairDepth} rx={4} />
                                        {table.seats >= 4 && (
                                            <>
                                            <rect x={x - halfW - chairGap - chairDepth} y={y - 12} width={chairDepth} height={chairWidth} rx={4} />
                                            <rect x={x + halfW + chairGap} y={y - 12} width={chairDepth} height={chairWidth} rx={4} />
                                            </>
                                        )}
                                        </>
                                    )}
                                </g>

                                {/* Table Surface */}
                                <g filter="url(#tableShadow)">
                                    {table.type === 'window' ? (
                                    <circle cx={x} cy={y} r="26" fill={styles.fill} stroke={styles.stroke} strokeWidth="2.5" />
                                    ) : table.type === 'booth' ? (
                                    <rect x={x - 32} y={y - 22} width={64} height={44} rx={14} fill={styles.fill} stroke={styles.stroke} strokeWidth="2.5" />
                                    ) : (
                                    <rect x={x - 24} y={y - 24} width={48} height={48} rx={14} fill={styles.fill} stroke={styles.stroke} strokeWidth="2.5" />
                                    )}
                                </g>

                                <text x={x} y={y} dy="4" textAnchor="middle" fill={styles.text} fontSize="11" fontWeight="900" style={{ pointerEvents: 'none' }}>
                                {table.label}
                                </text>
                            </g>
                            );
                        })}
                        </svg>
                     </div>
                </div>

                <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex gap-4 bg-gray-50 px-6 py-3 rounded-xl border border-gray-100">
                        <div className="flex items-center gap-2 text-sm font-bold text-gray-500"><div className="w-3 h-3 bg-white border-2 border-brand-teal rounded-full"></div> Available</div>
                        <div className="flex items-center gap-2 text-sm font-bold text-gray-500"><div className="w-3 h-3 bg-red-100 border-2 border-red-500 rounded-full"></div> Occupied</div>
                        <div className="flex items-center gap-2 text-sm font-bold text-gray-500"><div className="w-3 h-3 bg-yellow-100 border-2 border-yellow-500 rounded-full"></div> Reserved</div>
                    </div>

                    <button 
                        disabled={!selectedTable}
                        onClick={() => setStep(3)}
                        className="w-full md:w-auto px-8 py-4 bg-brand-orange text-white rounded-xl font-black text-lg shadow-lg hover:bg-orange-700 disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none transition-all active:scale-95"
                    >
                        Confirm Selection
                    </button>
                </div>
            </div>
        </div>
      </div>
    );
  }

  // Step 3: Guest Details Form
  if (step === 3) {
    return (
      <div className="flex flex-col h-full bg-brand-background font-sans p-4 md:p-8">
         <div className="max-w-2xl mx-auto w-full h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <button onClick={() => setStep(2)} className="p-3 bg-white rounded-xl shadow-sm text-gray-600 hover:text-brand-dark hover:shadow-md transition-all">
                    <ArrowLeft size={20} />
                </button>
                <h2 className="font-black text-2xl text-brand-dark">Contact Info</h2>
                <div className="w-12"></div>
            </div>

            <div className="flex-1 bg-white rounded-3xl shadow-xl border border-gray-100 p-8 flex flex-col">
                 <StepIndicator />
                 
                 <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100 mb-8 flex items-center gap-4">
                     <div className="w-12 h-12 bg-brand-orange rounded-full flex items-center justify-center text-white shrink-0 shadow-md shadow-orange-200">
                         <Calendar size={24} />
                     </div>
                     <div>
                         <p className="text-sm font-bold text-orange-800/60 uppercase tracking-wide">Reservation Summary</p>
                         <p className="text-xl font-black text-brand-dark">{selectedDate} @ {selectedTime}</p>
                         <p className="font-medium text-gray-600">Table {selectedTable} • {partySize} Guests</p>
                     </div>
                 </div>

                 <div className="space-y-5">
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-500 uppercase ml-1">Full Name</label>
                        <div className="relative group">
                            <User className="absolute left-4 top-4 text-gray-400 group-focus-within:text-brand-orange transition-colors" size={18} />
                            <input 
                                type="text" 
                                placeholder="e.g. Sarah Lee"
                                value={guestDetails.name}
                                onChange={e => setGuestDetails({...guestDetails, name: e.target.value})}
                                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange outline-none font-medium transition-all"
                            />
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 uppercase ml-1">Phone Number</label>
                            <div className="relative group">
                                <Phone className="absolute left-4 top-4 text-gray-400 group-focus-within:text-brand-orange transition-colors" size={18} />
                                <input 
                                    type="tel" 
                                    placeholder="012-345 6789"
                                    value={guestDetails.phone}
                                    onChange={e => setGuestDetails({...guestDetails, phone: e.target.value})}
                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange outline-none font-medium transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 uppercase ml-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-4 text-gray-400 group-focus-within:text-brand-orange transition-colors" size={18} />
                                <input 
                                    type="email" 
                                    placeholder="sarah@example.com"
                                    value={guestDetails.email}
                                    onChange={e => setGuestDetails({...guestDetails, email: e.target.value})}
                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange outline-none font-medium transition-all"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-500 uppercase ml-1">Special Requests</label>
                        <div className="relative group">
                            <FileText className="absolute left-4 top-4 text-gray-400 group-focus-within:text-brand-orange transition-colors" size={18} />
                            <textarea 
                                placeholder="Allergies, high chair needed, etc."
                                value={guestDetails.specialRequest}
                                onChange={e => setGuestDetails({...guestDetails, specialRequest: e.target.value})}
                                rows={3}
                                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange outline-none font-medium transition-all resize-none"
                            />
                        </div>
                    </div>
                 </div>

                 <button 
                    disabled={!guestDetails.name || !guestDetails.phone}
                    onClick={handleConfirm}
                    className="w-full mt-8 bg-brand-orange text-white py-4 rounded-xl font-black text-lg shadow-lg hover:bg-orange-700 hover:shadow-xl transition-all disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none active:scale-95"
                  >
                    Complete Booking
                  </button>
            </div>
         </div>
      </div>
    );
  }

  // Step 4: Success Ticket
  return (
    <div className="flex flex-col h-full bg-brand-teal items-center justify-center p-6 animate-in zoom-in duration-500 font-sans relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal-400 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden relative z-10">
         <div className="bg-brand-orange p-8 text-white text-center relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full"></div>
            <div className="absolute top-8 -left-8 w-20 h-20 bg-white/10 rounded-full"></div>
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/30">
                <CheckCircle className="w-10 h-10 text-white" strokeWidth={3} />
            </div>
            <h2 className="text-3xl font-black tracking-tight mb-1">BOOKED!</h2>
            <p className="text-orange-100 font-medium">Your table is ready.</p>
         </div>

         <div className="p-8 relative">
            {/* Ticket Cutouts */}
            <div className="absolute top-0 left-0 w-full -translate-y-1/2 flex justify-between px-[-10px]">
               <div className="w-8 h-8 bg-brand-teal rounded-full -ml-4"></div>
               <div className="flex-1 border-t-2 border-dashed border-gray-300 mx-4 mt-4"></div>
               <div className="w-8 h-8 bg-brand-teal rounded-full -mr-4"></div>
            </div>

            <div className="text-center mb-8 mt-2">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Guest Name</p>
              <p className="text-2xl font-black text-brand-dark">{guestDetails.name || 'Guest'}</p>
            </div>

            <div className="grid grid-cols-2 gap-y-6 gap-x-4 bg-gray-50 p-6 rounded-2xl border border-gray-100">
               <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Date</p>
                  <p className="text-brand-dark font-bold text-lg leading-none">{selectedDate}</p>
               </div>
               <div className="text-right">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Time</p>
                  <p className="text-brand-dark font-bold text-lg leading-none">{selectedTime}</p>
               </div>
               <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Table</p>
                  <p className="text-brand-orange font-black text-2xl leading-none">#{selectedTable}</p>
               </div>
               <div className="text-right">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Guests</p>
                  <p className="text-brand-dark font-bold text-lg leading-none">{partySize} Pax</p>
               </div>
            </div>

            <div className="mt-8 text-center">
               <p className="text-xs text-gray-400 mb-2 font-medium">Booking Reference</p>
               <p className="font-mono text-xl font-bold tracking-widest text-brand-teal">#JM-8821</p>
            </div>
         </div>

         <div className="bg-gray-50 p-4 text-center border-t border-gray-100">
            <button 
              onClick={() => { setStep(1); setSelectedTable(null); setGuestDetails({name:'', phone:'', email:'', specialRequest:''}); }}
              className="text-brand-orange font-bold text-sm hover:underline py-2"
            >
              Make Another Reservation
            </button>
         </div>
      </div>
    </div>
  );
};

export default Reservation;