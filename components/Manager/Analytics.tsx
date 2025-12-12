import React, { useState } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Download, AlertTriangle, TrendingUp, Users, DollarSign, Package, FileText, LayoutDashboard, CheckCircle, Loader2 } from 'lucide-react';

const COLORS = ['#E65100', '#004D40', '#F9A825', '#C62828'];

const PIE_DATA = [
  { name: 'Fusion Specials', value: 400 },
  { name: 'Local Favorites', value: 300 },
  { name: 'Drinks', value: 300 },
  { name: 'Appetizers', value: 200 },
];

const Analytics: React.FC = () => {
  const { revenue, salesData } = useRestaurant();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'inventory' | 'staff' | 'reports'>('dashboard');
  const [isExporting, setIsExporting] = useState(false);
  const [isDownloadingCSV, setIsDownloadingCSV] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const handleExportPDF = () => {
    setIsExporting(true);
    setTimeout(() => {
        setIsExporting(false);
        setToast(`${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Report exported successfully`);
        setTimeout(() => setToast(null), 3000);
    }, 2000);
  };

  const handleDownloadCSV = () => {
    setIsDownloadingCSV(true);
    setTimeout(() => {
        setIsDownloadingCSV(false);
        setToast("CSV Report downloaded successfully");
        setTimeout(() => setToast(null), 3000);
    }, 2000);
  };

  return (
    <div className="h-full bg-brand-background flex font-sans relative overflow-hidden">
      
      {toast && (
        <div className="absolute top-6 right-6 bg-brand-dark text-white px-5 py-3 rounded-full shadow-2xl animate-in fade-in slide-in-from-top-4 z-50 flex items-center gap-3 pointer-events-none">
            <div className="bg-brand-green rounded-full p-1"><CheckCircle size={14} className="text-white" /></div>
            <span className="font-bold text-sm">{toast}</span>
        </div>
      )}

      {/* Sidebar Nav */}
      <div className="w-72 bg-white border-r border-gray-200 flex flex-col p-6 shadow-xl z-10 shrink-0">
        <h2 className="text-2xl font-black mb-10 flex items-center gap-2 tracking-tight text-brand-dark px-2">
            Admin Portal
        </h2>
        <nav className="space-y-2">
          {['dashboard', 'inventory', 'staff', 'reports'].map((tab) => (
             <button 
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl font-bold cursor-pointer transition-all ${
                    activeTab === tab 
                    ? 'bg-brand-orange text-white shadow-md shadow-orange-200' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-brand-dark'
                }`}
              >
                {tab === 'dashboard' && <LayoutDashboard size={20} />}
                {tab === 'inventory' && <Package size={20} />}
                {tab === 'staff' && <Users size={20} />}
                {tab === 'reports' && <FileText size={20} />}
                <span className="capitalize">{tab}</span>
              </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 lg:p-10 overflow-y-auto bg-brand-background">
         <div className="flex justify-between items-center mb-10">
           <div>
                <h1 className="text-4xl font-black text-brand-dark capitalize tracking-tight mb-1">{activeTab}</h1>
                <p className="text-gray-500 font-medium">Overview of restaurant performance</p>
           </div>
           <button 
             onClick={handleExportPDF}
             disabled={isExporting}
             className="flex items-center gap-2 bg-white border border-gray-200 px-5 py-3 rounded-xl text-brand-dark font-bold hover:bg-gray-50 hover:border-brand-orange hover:text-brand-orange shadow-sm transition-all disabled:opacity-70 disabled:cursor-wait active:scale-95 text-sm"
           >
             {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
             {isExporting ? 'Exporting...' : 'Export PDF'}
           </button>
         </div>

         {/* DASHBOARD CONTENT */}
         {activeTab === 'dashboard' && (
             <div className="animate-in fade-in duration-500 space-y-8">
                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mr-5 border border-green-100">
                            <DollarSign className="text-brand-green w-8 h-8" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Total Revenue</p>
                            <p className="text-3xl font-black text-brand-dark">RM {revenue.toLocaleString()}</p>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mr-5 border border-orange-100">
                            <TrendingUp className="text-brand-orange w-8 h-8" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Total Orders</p>
                            <p className="text-3xl font-black text-brand-dark">142</p>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mr-5 border border-blue-100">
                            <Users className="text-blue-600 w-8 h-8" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Top Waiter</p>
                            <p className="text-3xl font-black text-brand-dark">Ali M.</p>
                        </div>
                    </div>
                </div>

                {/* Charts Row 1 */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Sales Chart */}
                    <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-xl text-brand-dark mb-6">Sales Trends (7 Days)</h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={salesData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12, fontWeight: 600}} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12, fontWeight: 600}} />
                            <Tooltip 
                                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px' }} 
                                cursor={{ stroke: '#E65100', strokeWidth: 2, strokeDasharray: '4 4' }}
                            />
                            <Line type="monotone" dataKey="sales" stroke="#E65100" strokeWidth={4} dot={{r: 6, fill: '#E65100', strokeWidth: 4, stroke: '#fff'}} activeDot={{r: 8, fill: '#E65100'}} />
                        </LineChart>
                        </ResponsiveContainer>
                    </div>
                    </div>

                    {/* Inventory Alert Widget */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col">
                        <h3 className="font-bold text-xl text-brand-dark mb-6">Inventory Alerts</h3>
                        <div className="flex-1 bg-red-50 rounded-2xl p-6 border border-red-100 flex flex-col gap-4 mb-4">
                            <div className="flex items-start gap-4">
                                <div className="bg-white p-2 rounded-xl shadow-sm text-brand-red">
                                    <AlertTriangle className="w-6 h-6" />
                                </div>
                                <div>
                                <p className="font-black text-brand-red text-lg">Low Stock</p>
                                <p className="text-sm text-red-800 font-medium mt-1 leading-relaxed">Sambal Paste is critically low (1.2kg left).</p>
                                </div>
                            </div>
                        </div>
                        <button 
                            onClick={() => setActiveTab('inventory')}
                            className="mt-auto w-full bg-white border-2 border-red-100 text-brand-red py-3 rounded-xl font-black text-sm hover:bg-red-50 hover:border-red-200 transition-all uppercase tracking-wide"
                        >
                            Resolve Alert
                        </button>
                    </div>
                </div>

                {/* Charts Row 2 */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-xl text-brand-dark mb-6">Sales by Category</h3>
                    <div className="h-64 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                            data={PIE_DATA}
                            cx="50%"
                            cy="50%"
                            innerRadius={70}
                            outerRadius={90}
                            paddingAngle={5}
                            dataKey="value"
                            >
                            {PIE_DATA.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                            ))}
                            </Pie>
                            <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                        </PieChart>
                        </ResponsiveContainer>
                        <div className="flex flex-col gap-3 ml-8 min-w-[150px]">
                            {PIE_DATA.map((entry, index) => (
                            <div key={index} className="flex items-center text-sm font-bold text-gray-600">
                                <div className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                                {entry.name}
                            </div>
                            ))}
                        </div>
                    </div>
                    </div>
                </div>
             </div>
         )}

         {/* INVENTORY CONTENT */}
         {activeTab === 'inventory' && (
             <div className="animate-in fade-in duration-500">
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 border-b border-gray-100 font-black uppercase text-xs text-gray-400 tracking-wider">
                            <tr>
                                <th className="p-6">Item Name</th>
                                <th className="p-6">Category</th>
                                <th className="p-6">Stock Level</th>
                                <th className="p-6">Status</th>
                                <th className="p-6 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {[
                                {name: 'Sambal Paste', cat: 'Ingredients', stock: '1.2kg', status: 'Low Stock', statusCol: 'red'},
                                {name: 'Chicken Thighs', cat: 'Meat', stock: '15.0kg', status: 'OK', statusCol: 'green'},
                                {name: 'Basmati Rice', cat: 'Grains', stock: '40.0kg', status: 'OK', statusCol: 'green'},
                                {name: 'Eggs (Grade A)', cat: 'Ingredients', stock: '240 units', status: 'OK', statusCol: 'green'},
                            ].map((item, i) => (
                                <tr key={i} className="hover:bg-gray-50/80 transition-colors group">
                                    <td className="p-6 font-bold text-brand-dark text-base">{item.name}</td>
                                    <td className="p-6 font-medium">{item.cat}</td>
                                    <td className="p-6 font-mono font-bold text-brand-dark">{item.stock}</td>
                                    <td className="p-6">
                                        <span className={`font-bold px-3 py-1.5 rounded-lg text-xs border ${
                                            item.statusCol === 'red' ? 'bg-red-50 text-brand-red border-red-100' : 'bg-green-50 text-brand-green border-green-100'
                                        }`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="p-6 text-right">
                                        <button className="text-gray-400 font-bold hover:text-brand-orange transition-colors">Edit</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
             </div>
         )}

         {/* STAFF CONTENT */}
         {activeTab === 'staff' && (
             <div className="animate-in fade-in duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Add Staff Card */}
                    <button className="h-40 border-2 border-dashed border-gray-300 rounded-3xl p-6 flex flex-col items-center justify-center text-gray-400 hover:border-brand-teal hover:text-brand-teal hover:bg-teal-50 transition-all group">
                         <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3 group-hover:bg-white transition-colors">
                            <Users size={24} />
                         </div>
                         <span className="font-bold">Add New Staff</span>
                    </button>

                    {/* Staff List */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5 hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center font-black text-xl border border-blue-100">A</div>
                        <div>
                             <p className="font-bold text-brand-dark text-lg">Ali M.</p>
                             <p className="text-sm text-gray-500 font-medium">Senior Waiter</p>
                             <div className="mt-2 flex items-center gap-2 text-xs">
                                <span className="bg-green-50 text-brand-green px-2 py-0.5 rounded-md font-bold border border-green-100">On Shift</span>
                                <span className="text-gray-400 font-bold">• 5h 30m</span>
                             </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5 hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center font-black text-xl border border-purple-100">S</div>
                        <div>
                             <p className="font-bold text-brand-dark text-lg">Sarah K.</p>
                             <p className="text-sm text-gray-500 font-medium">Head Chef</p>
                             <div className="mt-2 flex items-center gap-2 text-xs">
                                <span className="bg-green-50 text-brand-green px-2 py-0.5 rounded-md font-bold border border-green-100">On Shift</span>
                                <span className="text-gray-400 font-bold">• 7h 15m</span>
                             </div>
                        </div>
                    </div>
                </div>
             </div>
         )}

         {/* REPORTS CONTENT */}
         {activeTab === 'reports' && (
             <div className="animate-in fade-in duration-500">
                 <div className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 text-center max-w-2xl mx-auto mt-10">
                    <div className="w-24 h-24 bg-teal-50 text-brand-teal rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                        <FileText size={48} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-3xl font-black text-brand-dark mb-4 tracking-tight">Generate Report</h3>
                    <p className="text-gray-500 mb-10 max-w-md mx-auto font-medium text-lg">Select parameters to generate comprehensive performance analytics.</p>
                    
                    <div className="grid grid-cols-2 gap-6 mb-10 text-left bg-gray-50 p-8 rounded-3xl border border-gray-100">
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase mb-2 block tracking-wider">Report Type</label>
                            <select className="w-full bg-white border border-gray-200 rounded-xl p-3.5 text-sm font-bold text-brand-dark focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none">
                                <option>Sales Summary</option>
                                <option>Inventory Usage</option>
                                <option>Staff Hours</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase mb-2 block tracking-wider">Date Range</label>
                            <select className="w-full bg-white border border-gray-200 rounded-xl p-3.5 text-sm font-bold text-brand-dark focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none">
                                <option>Last 7 Days</option>
                                <option>This Month</option>
                                <option>Last Month</option>
                                <option>Year to Date</option>
                            </select>
                        </div>
                    </div>

                    <button 
                        onClick={handleDownloadCSV}
                        disabled={isDownloadingCSV}
                        className="w-full py-4 bg-brand-orange text-white rounded-2xl text-lg font-black shadow-lg hover:bg-orange-700 hover:shadow-xl transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-wait active:scale-[0.98]"
                    >
                        {isDownloadingCSV ? (
                            <Loader2 size={20} className="animate-spin" />
                        ) : (
                            <Download size={20} />
                        )}
                        {isDownloadingCSV ? 'Generating CSV...' : 'Download Report'}
                    </button>
                 </div>
             </div>
         )}
      </div>
    </div>
  );
};

export default Analytics;