import React, { useState, useEffect } from 'react';
import { ChefHat, Smartphone, Monitor, ArrowRight, Mail, Lock, User, MapPin, Quote, ArrowLeft, Delete, Keypad, UtensilsCrossed, Star } from 'lucide-react';

interface LoginProps {
  onLogin: (view: string) => void;
}

type AuthView = 'portal' | 'customer' | 'staff' | 'admin-login';

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [currentView, setCurrentView] = useState<AuthView>('portal');
  
  // Customer Login State
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPass, setCustomerPass] = useState('');
  
  // Staff PIN State
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  // Animation state for portal load
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setLoaded(true); }, []);

  const handleCustomerLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin('customer-res');
  };

  const handlePinInput = (num: string) => {
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      setError(false);
      
      if (newPin.length === 4) {
        verifyPin(newPin);
      }
    }
  };

  const handlePinClear = () => {
    setPin('');
    setError(false);
  };

  const handlePinBackspace = () => {
    setPin(prev => prev.slice(0, -1));
    setError(false);
  };

  const verifyPin = (inputPin: string) => {
    setTimeout(() => {
        // Staff PINs (Green Screen)
        if (currentView === 'staff') {
             switch(inputPin) {
                case '1111': onLogin('waiter'); break;
                case '2222': onLogin('kitchen'); break;
                case '3333': onLogin('pos'); break;
                default: setError(true); setPin('');
            }
        } 
        // Admin PINs (Blue Screen)
        else if (currentView === 'admin-login') {
            if (inputPin === '9999') {
                onLogin('admin');
            } else {
                setError(true); 
                setPin('');
            }
        }
    }, 300);
  };

  // --- RENDERERS ---

  // 1. Portal Selection Screen (Redesigned)
  if (currentView === 'portal') {
      return (
        <div className="min-h-screen bg-gradient-to-br from-brand-teal via-[#003d33] to-brand-navy flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans relative overflow-hidden">
          
          {/* Background Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
             <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-brand-teal rounded-full mix-blend-screen opacity-20 blur-[100px] animate-blob"></div>
             <div className="absolute top-[20%] -right-[10%] w-[500px] h-[500px] bg-brand-navy rounded-full mix-blend-screen opacity-20 blur-[100px] animate-blob animation-delay-2000"></div>
             <div className="absolute -bottom-[20%] left-[20%] w-[600px] h-[600px] bg-brand-orange rounded-full mix-blend-screen opacity-10 blur-[120px] animate-blob animation-delay-4000"></div>
             <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
          </div>

          {/* Main Card */}
          <div className={`relative z-10 w-full max-w-5xl bg-white/95 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col lg:flex-row transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
             
             {/* LEFT: Branding Area */}
             <div className="lg:w-2/5 relative bg-gray-50 p-10 lg:p-14 flex flex-col justify-between overflow-hidden group">
                {/* Image Background for Left Panel */}
                <div className="absolute inset-0 z-0">
                    <img 
                        src="https://images.unsplash.com/photo-1626078426002-c8452427df61?q=80&w=800&auto=format&fit=crop" 
                        alt="Background" 
                        className="w-full h-full object-cover opacity-10 grayscale group-hover:grayscale-0 group-hover:opacity-20 transition-all duration-700 scale-105 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent"></div>
                </div>

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 bg-brand-orange rounded-2xl flex items-center justify-center text-white shadow-lg shadow-orange-200">
                            <span className="font-black text-2xl">J</span>
                        </div>
                        <span className="font-bold text-2xl tracking-tight text-brand-dark">JomMakan<span className="text-brand-orange">.</span></span>
                    </div>

                    <h1 className="text-4xl lg:text-5xl font-black text-brand-dark leading-[1.1] mb-6">
                        Seamless <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-red-500">Dining</span> <br/>
                        Experience.
                    </h1>
                    
                    <p className="text-gray-500 font-medium leading-relaxed max-w-xs">
                        Empowering staff and delighting customers with Malaysia's #1 RMS solution.
                    </p>
                </div>

                <div className="relative z-10 mt-12">
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                             {[1,2,3].map(i => (
                                 <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                                     <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" className="w-full h-full object-cover" />
                                 </div>
                             ))}
                        </div>
                        <div>
                            <div className="flex items-center text-brand-orange text-sm">
                                <Star size={14} fill="currentColor" />
                                <Star size={14} fill="currentColor" />
                                <Star size={14} fill="currentColor" />
                                <Star size={14} fill="currentColor" />
                                <Star size={14} fill="currentColor" />
                            </div>
                            <p className="text-xs font-bold text-gray-400">Trusted by 500+ outlets</p>
                        </div>
                    </div>
                </div>
             </div>

             {/* RIGHT: Selection Area */}
             <div className="lg:w-3/5 p-8 lg:p-14 bg-white flex flex-col justify-center">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-brand-dark mb-2">Select Access Portal</h2>
                    <p className="text-gray-400">Who are you logging in as today?</p>
                </div>

                <div className="grid gap-4">
                    {/* Customer Card */}
                    <button
                        onClick={() => setCurrentView('customer')}
                        className="group flex items-center p-5 rounded-2xl border border-gray-100 bg-white hover:border-brand-orange hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 text-left relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-orange-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="w-14 h-14 rounded-2xl bg-orange-50 text-brand-orange flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm relative z-10">
                            <Smartphone size={28} strokeWidth={2} />
                        </div>
                        <div className="ml-5 relative z-10 flex-1">
                            <h3 className="font-bold text-lg text-brand-dark group-hover:text-brand-orange transition-colors">Customer</h3>
                            <p className="text-sm text-gray-400 font-medium mt-0.5">Reservations, Ordering & Loyalty</p>
                        </div>
                        <div className="relative z-10 w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-brand-orange group-hover:text-white transition-all">
                            <ArrowRight size={16} />
                        </div>
                    </button>

                    {/* Staff Card */}
                    <button
                        onClick={() => setCurrentView('staff')}
                        className="group flex items-center p-5 rounded-2xl border border-gray-100 bg-white hover:border-brand-teal hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-300 text-left relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-teal-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="w-14 h-14 rounded-2xl bg-teal-50 text-brand-teal flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm relative z-10">
                            <ChefHat size={28} strokeWidth={2} />
                        </div>
                        <div className="ml-5 relative z-10 flex-1">
                            <h3 className="font-bold text-lg text-brand-dark group-hover:text-brand-teal transition-colors">Staff</h3>
                            <p className="text-sm text-gray-400 font-medium mt-0.5">POS, Kitchen & Waiter Ops</p>
                        </div>
                        <div className="relative z-10 w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-brand-teal group-hover:text-white transition-all">
                            <ArrowRight size={16} />
                        </div>
                    </button>

                    {/* Admin Card */}
                    <button
                        onClick={() => setCurrentView('admin-login')}
                        className="group flex items-center p-5 rounded-2xl border border-gray-100 bg-white hover:border-brand-navy hover:shadow-xl hover:shadow-blue-900/10 transition-all duration-300 text-left relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="w-14 h-14 rounded-2xl bg-blue-50 text-brand-navy flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm relative z-10">
                            <Monitor size={28} strokeWidth={2} />
                        </div>
                        <div className="ml-5 relative z-10 flex-1">
                            <h3 className="font-bold text-lg text-brand-dark group-hover:text-brand-navy transition-colors">Admin</h3>
                            <p className="text-sm text-gray-400 font-medium mt-0.5">Management & Analytics</p>
                        </div>
                        <div className="relative z-10 w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-brand-navy group-hover:text-white transition-all">
                            <ArrowRight size={16} />
                        </div>
                    </button>
                </div>

                <div className="mt-10 flex justify-between items-center text-xs font-semibold text-gray-400 border-t border-gray-100 pt-6">
                    <span>v2.4.0-stable</span>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-brand-dark transition-colors">Help</a>
                        <a href="#" className="hover:text-brand-dark transition-colors">Privacy</a>
                    </div>
                </div>
             </div>
          </div>
        </div>
      );
  }

  // 2. Staff PIN Login Screen (Deep Teal)
  if (currentView === 'staff') {
      return (
        <div className="flex min-h-screen bg-[#004D40] items-center justify-center font-sans p-6 relative overflow-hidden animate-in fade-in duration-300">
            {/* Ambient Background */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                 <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-teal-400 rounded-full blur-[150px]"></div>
                 <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-teal-900 rounded-full blur-[100px]"></div>
            </div>

            <div className="w-full max-w-[400px] relative z-10">
                <div className="text-center mb-10">
                    <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/20 shadow-2xl">
                        <ChefHat size={36} className="text-teal-50" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Staff Access</h2>
                    <p className="text-teal-200/80 text-sm font-medium">Enter your 4-digit PIN to clock in</p>
                </div>

                {/* Keypad Container */}
                <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 shadow-[0_30px_60px_-10px_rgba(0,0,0,0.3)]">
                    {/* PIN Dots */}
                    <div className="flex justify-center gap-6 mb-10 h-8 items-center">
                        {[0, 1, 2, 3].map((i) => (
                            <div 
                                key={i} 
                                className={`rounded-full transition-all duration-300 ${
                                    i < pin.length 
                                        ? error ? 'w-4 h-4 bg-red-400 shadow-[0_0_15px_rgba(248,113,113,0.5)]' : 'w-4 h-4 bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]' 
                                        : 'w-3 h-3 bg-white/20'
                                }`}
                            />
                        ))}
                    </div>
                    
                    {error && (
                        <div className="absolute top-28 left-0 w-full text-center animate-shake">
                            <span className="bg-red-500/90 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg backdrop-blur-sm">
                                Incorrect PIN
                            </span>
                        </div>
                    )}

                    {/* Numeric Keypad */}
                    <div className="grid grid-cols-3 gap-x-6 gap-y-6 px-2">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                            <button
                                key={num}
                                onClick={() => handlePinInput(num.toString())}
                                className="h-16 w-16 mx-auto rounded-full bg-white/5 hover:bg-white/20 border border-white/10 text-white font-bold text-2xl transition-all duration-200 active:scale-90 flex items-center justify-center shadow-lg hover:shadow-xl hover:border-white/30 backdrop-blur-sm group"
                            >
                                <span className="group-active:scale-90 transition-transform">{num}</span>
                            </button>
                        ))}
                        
                        {/* Bottom Row */}
                        <div className="flex items-center justify-center h-16">
                            {pin.length > 0 && (
                                <button onClick={handlePinClear} className="text-xs font-bold text-teal-200 uppercase tracking-widest hover:text-white transition-colors">
                                    Clear
                                </button>
                            )}
                        </div>
                        
                        <button
                            onClick={() => handlePinInput('0')}
                            className="h-16 w-16 mx-auto rounded-full bg-white/5 hover:bg-white/20 border border-white/10 text-white font-bold text-2xl transition-all duration-200 active:scale-90 flex items-center justify-center shadow-lg hover:shadow-xl hover:border-white/30 backdrop-blur-sm"
                        >
                            0
                        </button>
                        
                        <button 
                            onClick={handlePinBackspace} 
                            className="h-16 w-16 mx-auto flex items-center justify-center text-white/40 hover:text-white transition-colors rounded-full hover:bg-white/10 active:scale-90"
                        >
                            <Delete size={24} strokeWidth={2.5} />
                        </button>
                    </div>
                </div>

                <button 
                    onClick={() => setCurrentView('portal')} 
                    className="w-full mt-8 text-teal-200/60 hover:text-white transition-colors flex items-center justify-center gap-2 text-sm font-bold tracking-wide group"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Return to Portal
                </button>
            </div>
        </div>
      );
  }

  // 3. Admin PIN Login Screen (Navy Blue)
  if (currentView === 'admin-login') {
      return (
        <div className="flex min-h-screen bg-[#001F3F] items-center justify-center font-sans p-6 relative overflow-hidden animate-in fade-in duration-300">
            {/* Ambient Background */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                 <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-blue-400 rounded-full blur-[150px]"></div>
                 <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-900 rounded-full blur-[100px]"></div>
            </div>

            <div className="w-full max-w-[400px] relative z-10">
                <div className="text-center mb-10">
                    <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/20 shadow-2xl">
                        <Monitor size={36} className="text-blue-50" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Admin Access</h2>
                    <p className="text-blue-200/80 text-sm font-medium">Restricted area. Authorized personnel only.</p>
                </div>

                {/* Keypad Container */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 shadow-[0_30px_60px_-10px_rgba(0,0,0,0.5)]">
                    {/* PIN Dots */}
                    <div className="flex justify-center gap-6 mb-10 h-8 items-center">
                        {[0, 1, 2, 3].map((i) => (
                            <div 
                                key={i} 
                                className={`rounded-full transition-all duration-300 ${
                                    i < pin.length 
                                        ? error ? 'w-4 h-4 bg-red-400 shadow-[0_0_15px_rgba(248,113,113,0.5)]' : 'w-4 h-4 bg-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.8)]' 
                                        : 'w-3 h-3 bg-white/20'
                                }`}
                            />
                        ))}
                    </div>
                    
                    {error && (
                        <div className="absolute top-28 left-0 w-full text-center animate-shake">
                            <span className="bg-red-500/90 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg backdrop-blur-sm">
                                Access Denied
                            </span>
                        </div>
                    )}

                    {/* Numeric Keypad */}
                    <div className="grid grid-cols-3 gap-x-6 gap-y-6 px-2">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                            <button
                                key={num}
                                onClick={() => handlePinInput(num.toString())}
                                className="h-16 w-16 mx-auto rounded-full bg-white/5 hover:bg-white/15 border border-white/5 hover:border-blue-400/50 text-white font-bold text-2xl transition-all duration-200 active:scale-90 flex items-center justify-center shadow-lg hover:shadow-blue-500/20 backdrop-blur-sm"
                            >
                                {num}
                            </button>
                        ))}
                        
                        <div className="flex items-center justify-center h-16">
                            {pin.length > 0 && (
                                <button onClick={handlePinClear} className="text-xs font-bold text-blue-200 uppercase tracking-widest hover:text-white transition-colors">
                                    Reset
                                </button>
                            )}
                        </div>
                        
                        <button
                            onClick={() => handlePinInput('0')}
                            className="h-16 w-16 mx-auto rounded-full bg-white/5 hover:bg-white/15 border border-white/5 hover:border-blue-400/50 text-white font-bold text-2xl transition-all duration-200 active:scale-90 flex items-center justify-center shadow-lg hover:shadow-blue-500/20 backdrop-blur-sm"
                        >
                            0
                        </button>
                        
                        <button 
                            onClick={handlePinBackspace} 
                            className="h-16 w-16 mx-auto flex items-center justify-center text-white/40 hover:text-white transition-colors rounded-full hover:bg-white/10 active:scale-90"
                        >
                            <Delete size={24} strokeWidth={2.5} />
                        </button>
                    </div>
                </div>

                <button 
                    onClick={() => setCurrentView('portal')} 
                    className="w-full mt-8 text-blue-200/60 hover:text-white transition-colors flex items-center justify-center gap-2 text-sm font-bold tracking-wide group"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Return to Portal
                </button>
            </div>
        </div>
      );
  }

  // 4. Customer Login Screen (Polished)
  if (currentView === 'customer') {
      return (
        <div className="min-h-screen font-sans relative bg-gray-900 flex flex-col">
            {/* High Quality Background Image */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://i.imgur.com/OBhXBWo.jpeg" 
                    alt="Fine Dining" 
                    className="w-full h-full object-cover opacity-40 scale-105 animate-in fade-in duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
            </div>

            <div className="relative z-10 flex-1 flex flex-col p-6">
                <button 
                    onClick={() => setCurrentView('portal')}
                    className="self-start text-white/80 hover:text-white flex items-center gap-2 font-bold text-sm bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full transition-all hover:bg-white/20 hover:pl-4"
                >
                    <ArrowLeft size={16} /> Back
                </button>

                <div className="flex-1 flex flex-col items-center justify-center">
                    <div className="bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-2xl w-full max-w-[440px] p-10 animate-in slide-in-from-bottom-8 duration-700">
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-black text-brand-dark mb-2 tracking-tight">Welcome Back</h2>
                            <p className="text-gray-500 font-medium">Log in to book tables & view rewards</p>
                        </div>

                        <button className="w-full bg-white border border-gray-200 text-gray-700 font-bold py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm mb-8 group relative overflow-hidden">
                             <div className="absolute inset-0 bg-gray-50 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                             <div className="relative flex items-center gap-3">
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                                </svg>
                                Continue with Google
                             </div>
                        </button>

                        <div className="relative mb-8">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
                            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white/95 px-3 text-gray-400 font-bold tracking-widest">Or login with email</span></div>
                        </div>

                        <form onSubmit={handleCustomerLogin} className="space-y-5">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-brand-dark uppercase ml-1">Email Address</label>
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-4 text-gray-400 group-focus-within:text-brand-orange transition-colors" size={18} />
                                    <input 
                                        type="email" 
                                        value={customerEmail}
                                        onChange={(e) => setCustomerEmail(e.target.value)}
                                        className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all font-bold"
                                        placeholder="you@example.com"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-brand-dark uppercase ml-1">Password</label>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-4 text-gray-400 group-focus-within:text-brand-orange transition-colors" size={18} />
                                    <input 
                                        type="password" 
                                        value={customerPass}
                                        onChange={(e) => setCustomerPass(e.target.value)}
                                        className="block w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all font-bold"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                            
                            <div className="flex justify-end pt-1">
                                <a href="#" className="text-xs font-bold text-brand-orange hover:text-orange-700 transition-colors">Forgot password?</a>
                            </div>

                            <button className="w-full bg-brand-orange text-white font-bold py-4 rounded-xl shadow-[0_10px_20px_-5px_rgba(230,81,0,0.3)] hover:shadow-orange-500/40 hover:bg-orange-700 transition-all active:scale-[0.98] text-lg">
                                Log In
                            </button>
                        </form>

                        <div className="mt-8 text-center text-sm">
                            <span className="text-gray-500 font-medium">New to JomMakan? </span>
                            <a href="#" className="font-bold text-brand-dark hover:text-brand-orange transition-colors">Create an account</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      );
  }

  return null;
};

export default Login;