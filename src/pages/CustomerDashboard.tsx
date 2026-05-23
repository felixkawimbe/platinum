import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import { 
  Package, MapPin, User, History, Search, 
  ChevronRight, Box, CreditCard, Bell, 
  Settings, LogOut, Plus, Truck, CheckCircle, Clock, FileText
} from 'lucide-react';
import { Shipment, SavedAddress } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import ShipmentReceipt from '../components/ShipmentReceipt';

export default function CustomerDashboard() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showReceipt, setShowReceipt] = useState<Shipment | null>(null);

  useEffect(() => {
    fetchData();
  }, [token]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const headers = { 'Authorization': `Bearer ${token}` };
      const [shipRes, addrRes] = await Promise.all([
        fetch('/api/my-shipments', { headers }),
        fetch('/api/addresses', { headers })
      ]);

      if (shipRes.status === 401 || addrRes.status === 401) {
        logout();
        navigate('/login');
        return;
      }

      if (shipRes.ok) setShipments(await shipRes.json());
      if (addrRes.ok) setAddresses(await addrRes.json());
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const activeShipments = shipments.filter(s => s.status !== 'delivered');
  const pastShipments = shipments.filter(s => s.status === 'delivered');

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f5f7] flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="h-12 w-12 border-4 border-[#0071e3] border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-[11px] font-semibold text-[#86868b] tracking-wider">Initiating Hub...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          
          {/* Sidebar - Personal Profile */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-apple shadow-apple border border-[#d2d2d7]/20 text-center">
              <div className="relative inline-block mb-6">
                <div className="w-24 h-24 bg-[#f5f5f7] rounded-full flex items-center justify-center text-[#0071e3] border border-[#d2d2d7]/20">
                  <User size={40} />
                </div>
                <div className="absolute bottom-1 right-1 w-6 h-6 bg-[#34c759] border-4 border-white rounded-full" />
              </div>
              <h2 className="text-2xl font-semibold text-[#1d1d1f] tracking-tight">{user?.name}</h2>
              <p className="text-[#86868b] text-[12px] font-medium mt-1">{user?.email}</p>
              
              <div className="mt-10 pt-8 border-t border-[#d2d2d7]/20 space-y-2">
                {[
                  { icon: Box, label: 'My Shipments', count: shipments.length, active: true },
                  { icon: MapPin, label: 'Saved Addresses', count: addresses.length },
                  { icon: CreditCard, label: 'Billing' },
                  { icon: Bell, label: 'Messages' },
                  { icon: Settings, label: 'Settings' },
                ].map((item, i) => (
                  <button 
                    key={i}
                    className={`w-full flex items-center justify-between p-4 rounded-apple-sm transition-all ${
                      item.active ? 'bg-[#0071e3] text-white shadow-apple' : 'hover:bg-[#f5f5f7] text-[#86868b] hover:text-[#1d1d1f]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon size={18} />
                      <span className="text-[13px] font-semibold tracking-tight">{item.label}</span>
                    </div>
                    {item.count !== undefined && (
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${item.active ? 'bg-white/20 text-white' : 'bg-[#f5f5f7] text-[#86868b]'}`}>
                        {item.count}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              <button 
                onClick={() => { logout(); navigate('/login'); }}
                className="w-full mt-10 flex items-center justify-center gap-2 text-[#ff3b30] text-[13px] font-semibold hover:bg-[#ff3b30]/5 p-4 rounded-apple-sm transition-all"
              >
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-10">
            
            {/* Quick Actions & Tracking */}
            <div className="bg-white p-12 rounded-[2.5rem] shadow-apple border border-[#d2d2d7]/20 overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <Truck size={240} className="text-[#0071e3]" />
              </div>
              <div className="relative z-10">
                <h3 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] mb-2">Pulse Tracker</h3>
                <p className="text-[#86868b] text-[14px] font-medium mb-8 max-w-sm">Locate your platinum parcels across the logistics network in real-time.</p>
                
                <div className="flex flex-col sm:flex-row gap-4 bg-[#f5f5f7] p-3 rounded-apple border border-[#d2d2d7]/20">
                  <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#86868b]" size={18} />
                    <input 
                      type="text"
                      placeholder="Enter Tracking Number"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-transparent pl-12 pr-4 py-4 focus:outline-none font-semibold text-[15px] text-[#1d1d1f] placeholder:text-[#86868b]"
                    />
                  </div>
                  <button className="bg-[#0071e3] px-10 py-4 rounded-full font-semibold text-[15px] text-white hover:opacity-90 transition-all shadow-apple active:scale-95">
                    Track Now
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { label: 'New Movement', icon: Plus, link: '/pricing', color: 'bg-[#0071e3]' },
                { label: 'Tracking Center', icon: Truck, link: '/tracking', color: 'bg-[#1d1d1f]' },
                { label: 'Saved Registry', icon: MapPin, link: '/dashboard', color: 'bg-[#86868b]' },
              ].map((action, i) => (
                <Link 
                  key={i} 
                  to={action.link}
                  className={`${action.color} p-6 rounded-apple shadow-apple hover:scale-[1.02] active:scale-[0.98] transition-all group overflow-hidden relative`}
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform">
                    <action.icon size={60} />
                  </div>
                  <div className="relative z-10 text-white">
                    <div className="bg-white/20 w-10 h-10 rounded-apple-sm flex items-center justify-center mb-4">
                      <action.icon size={20} />
                    </div>
                    <p className="text-[15px] font-semibold tracking-tight">{action.label}</p>
                    <p className="text-white/60 text-[11px] font-medium mt-1">Global Logistics Dispatch</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Active Shipments */}
            <div>
              <div className="flex items-center justify-between mb-6 px-2">
                <div>
                  <h3 className="text-xl font-semibold text-[#1d1d1f] tracking-tight">Active Movements</h3>
                  <p className="text-[#86868b] text-[11px] font-bold uppercase tracking-widest mt-0.5">Parcels in transit</p>
                </div>
                <Link to="/pricing" className="bg-black text-white px-6 py-3 rounded-full text-[13px] font-semibold flex items-center gap-2 hover:opacity-90 active:scale-95 transition-all shadow-apple">
                  <Plus size={16} /> New Courier
                </Link>
              </div>

              {activeShipments.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {activeShipments.map((s, i) => (
                    <motion.div 
                      key={s.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white border border-[#d2d2d7]/20 p-8 rounded-apple shadow-apple hover:shadow-apple-hover transition-all group"
                    >
                      <div className="flex justify-between items-start mb-8">
                        <div className="bg-[#f5f5f7] border border-[#d2d2d7]/30 text-[#1d1d1f] px-4 py-1.5 rounded-apple-sm text-[11px] font-bold tracking-tight">
                          {s.tracking_number}
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-tight text-[#ff9500]">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#ff9500] animate-pulse" />
                          {s.status.replace('_', ' ')}
                        </div>
                      </div>
                      
                      <div className="space-y-6 mb-8">
                        <div className="flex gap-4 items-start pl-1">
                          <div className="flex flex-col items-center pt-1">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#d2d2d7]" />
                            <div className="w-0.5 h-12 bg-gradient-to-b from-[#d2d2d7] to-[#0071e3]/30" />
                            <div className="w-2 h-2 rounded-full bg-[#0071e3]" />
                          </div>
                          <div className="flex-1">
                            <div className="mb-6">
                              <p className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest mb-1">Origin Hub</p>
                              <p className="text-[14px] font-medium text-[#1d1d1f]">{s.origin}</p>
                            </div>
                            <div>
                              <p className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest mb-1">Destination</p>
                              <p className="text-[14px] font-semibold text-[#1d1d1f]">{s.destination}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                        <div className="flex items-center justify-between pt-6 border-t border-[#d2d2d7]/20">
                          <div>
                            <p className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest mb-1">Est. Arrival</p>
                            <p className="text-[13px] font-semibold text-[#1d1d1f]">May 15, 2026</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <button 
                              onClick={() => setShowReceipt(s)}
                              className="w-12 h-12 bg-white border border-[#d2d2d7]/30 rounded-apple-sm flex items-center justify-center text-[#86868b] hover:text-[#0071e3] hover:border-[#0071e3] transition-all shadow-sm"
                              title="Download Receipt"
                            >
                              <FileText size={18} />
                            </button>
                            <Link 
                              to={`/track/${s.tracking_number}`}
                              className="w-12 h-12 bg-[#f5f5f7] rounded-apple-sm flex items-center justify-center text-[#86868b] group-hover:bg-[#0071e3] group-hover:text-white transition-all shadow-sm"
                            >
                              <ChevronRight size={22} />
                            </Link>
                          </div>
                        </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-dashed border-[#d2d2d7]/50 rounded-[2.5rem] p-16 text-center shadow-apple">
                  <div className="w-20 h-20 bg-[#f5f5f7] rounded-full flex items-center justify-center mx-auto mb-6 text-[#86868b]">
                    <Truck size={36} />
                  </div>
                  <h4 className="text-xl font-semibold text-[#1d1d1f] tracking-tight">No Active Parcels</h4>
                  <p className="text-[#86868b] text-[14px] font-medium mt-2">Ready to send something? Check our rates and book a courier today.</p>
                </div>
              )}
            </div>

            {/* Past History */}
            <div className="bg-white rounded-apple border border-[#d2d2d7]/20 shadow-apple overflow-hidden">
              <div className="p-8 border-b border-[#d2d2d7]/20 flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-semibold text-[#1d1d1f] tracking-tight">Movement Archive</h3>
                  <p className="text-[#86868b] text-[11px] font-bold uppercase tracking-widest text-[#86868b]">Historical delivery data</p>
                </div>
                <button className="text-[13px] font-semibold text-[#0071e3] hover:underline transition-all">Export Report</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-[#f5f5f7]/50 border-b border-[#d2d2d7]/20">
                      <th className="px-8 py-5 text-[11px] font-bold text-[#86868b] uppercase tracking-widest">Tracking #</th>
                      <th className="px-8 py-5 text-[11px] font-bold text-[#86868b] uppercase tracking-widest">Route</th>
                      <th className="px-8 py-5 text-[11px] font-bold text-[#86868b] uppercase tracking-widest">Status</th>
                      <th className="px-8 py-5 text-[11px] font-bold text-[#86868b] uppercase tracking-widest">Recipient</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#d2d2d7]/10">
                    {pastShipments.map((s) => (
                      <tr key={s.id} className="hover:bg-[#f5f5f7]/50 transition-all text-[#1d1d1f] group">
                        <td className="px-8 py-6 font-bold text-[#0071e3] text-[13px]">
                          <div className="flex items-center gap-2">
                            {s.tracking_number}
                            <button 
                              onClick={() => setShowReceipt(s)}
                              className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white rounded transition-all text-[#86868b] hover:text-[#0071e3]"
                              title="Download Receipt"
                            >
                              <FileText size={14} />
                            </button>
                          </div>
                        </td>
                        <td className="px-8 py-6 font-medium text-[13px] text-[#1d1d1f]">{s.origin} <span className="text-[#86868b] mx-2">→</span> {s.destination}</td>
                        <td className="px-8 py-6">
                           <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#34c759]">
                             <CheckCircle size={14} /> Delivered
                           </div>
                        </td>
                        <td className="px-8 py-6 text-[13px] text-[#86868b]">{s.receiver_name}</td>
                      </tr>
                    ))}
                    {pastShipments.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-8 py-20 text-center text-[#86868b] font-medium italic text-[14px]">Your logistics history will appear here</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      </div>
      <AnimatePresence>
        {showReceipt && (
          <ShipmentReceipt 
            shipment={showReceipt} 
            onClose={() => setShowReceipt(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
