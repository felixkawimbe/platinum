import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import { Package, Truck, CheckCircle2, Clock, MapPin, ChevronRight, Search, Book, Plus, Trash2, Home, User, Mail, Globe, Loader2, ArrowRight, AlertCircle, Edit3, Weight, FileText, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Shipment, SavedAddress } from '../types';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { z } from 'zod';
import { generateInvoice } from '../utils/invoice';

const addressSchema = z.object({
  label: z.string().min(2, 'Label must be at least 2 characters').max(20, 'Label too long'),
  full_name: z.string().min(3, 'Full name must be at least 3 characters'),
  address_line: z.string().min(5, 'Address must be at least 5 characters'),
  city: z.string().min(2, 'City is required'),
  country: z.string().min(2, 'Country is required'),
});

type AddressErrors = {
  [K in keyof z.infer<typeof addressSchema>]?: string;
};

export default function Dashboard() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'shipments' | 'addresses'>('shipments');
  const [shipmentView, setShipmentView] = useState<'active' | 'history'>('active');
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [loading, setLoading] = useState(true);
  const [shipmentFilter, setShipmentFilter] = useState('');
  
  // New Address Form State
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [addressLoading, setAddressLoading] = useState(false);
  const [addressErrors, setAddressErrors] = useState<AddressErrors>({});
  const [newAddress, setNewAddress] = useState({
    label: '',
    full_name: '',
    address_line: '',
    city: '',
    country: ''
  });

  const fetchData = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const [shipRes, addrRes] = await Promise.all([
        fetch('/api/my-shipments', { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch('/api/addresses', { headers: { 'Authorization': `Bearer ${token}` } })
      ]);
      
      if (shipRes.status === 401 || addrRes.status === 401) {
        logout();
        navigate('/login');
        return;
      }

      if (shipRes.ok) setShipments(await shipRes.json());
      if (addrRes.ok) setAddresses(await addrRes.json());
    } catch (err) {
      console.error('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddressErrors({});
    
    const result = addressSchema.safeParse(newAddress);
    if (!result.success) {
      const formattedErrors: AddressErrors = {};
      result.error.issues.forEach((issue) => {
        const path = issue.path[0] as keyof AddressErrors;
        formattedErrors[path] = issue.message;
      });
      setAddressErrors(formattedErrors);
      return;
    }

    setAddressLoading(true);
    try {
      const url = editingId ? `/api/addresses/${editingId}` : '/api/addresses';
      const method = editingId ? 'PUT' : 'POST';
      
      const res = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(newAddress),
      });
      if (res.ok) {
        setIsAddingAddress(false);
        setEditingId(null);
        setNewAddress({ label: '', full_name: '', address_line: '', city: '', country: '' });
        fetchData();
      }
    } catch (err) {
      console.error('Failed to save address');
    } finally {
      setAddressLoading(false);
    }
  };

  const handleEditAddress = (addr: SavedAddress) => {
    setNewAddress({
      label: addr.label,
      full_name: addr.full_name,
      address_line: addr.address_line,
      city: addr.city,
      country: addr.country
    });
    setEditingId(addr.id);
    setIsAddingAddress(true);
  };

  const handleCancelEdit = () => {
    setIsAddingAddress(false);
    setEditingId(null);
    setNewAddress({ label: '', full_name: '', address_line: '', city: '', country: '' });
    setAddressErrors({});
  };

  const handleDeleteAddress = async (id: string) => {
    if (!confirm('Are you sure you want to delete this address?')) return;
    try {
      const res = await fetch(`/api/addresses/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) fetchData();
    } catch (err) {
      console.error('Failed to delete address');
    }
  };

  const [expandedShipment, setExpandedShipment] = useState<string | null>(null);

  const filteredShipments = shipments.filter(s => {
    const matchesSearch = s.tracking_number.toLowerCase().includes(shipmentFilter.toLowerCase()) ||
                         s.receiver_name.toLowerCase().includes(shipmentFilter.toLowerCase());
    const matchesView = shipmentView === 'active' ? s.status !== 'delivered' : s.status === 'delivered';
    return matchesSearch && matchesView;
  });

  if (loading && shipments.length === 0) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Loader2 className="animate-spin h-8 w-8 text-platinum-blue" />
    </div>
  );

  return (
    <div className="bg-[#f5f5f7] min-h-screen p-6 sm:p-10 pt-32">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-semibold text-[#1d1d1f] tracking-tight">Control Center</h1>
            <p className="text-[#86868b] font-medium mt-2 text-[14px] flex items-center">
              <User className="h-4 w-4 mr-2 text-[#0071e3]" /> {user?.name} <span className="mx-2 opacity-30">•</span> Premium Member
            </p>
          </div>
          
          <div className="flex bg-[#d2d2d7]/20 p-1.5 rounded-full border border-[#d2d2d7]/30">
            <button 
              onClick={() => setActiveTab('shipments')}
              className={`px-8 py-2.5 rounded-full text-[13px] font-semibold transition-all ${activeTab === 'shipments' ? 'bg-white text-[#1d1d1f] shadow-apple' : 'text-[#86868b] hover:text-[#1d1d1f]'}`}
            >
              My Parcels
            </button>
            <button 
              onClick={() => setActiveTab('addresses')}
              className={`px-8 py-2.5 rounded-full text-[13px] font-semibold transition-all ${activeTab === 'addresses' ? 'bg-white text-[#1d1d1f] shadow-apple' : 'text-[#86868b] hover:text-[#1d1d1f]'}`}
            >
              Hubs Registry
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <StatCard title="Active Shipments" value={shipments.filter(s => s.status !== 'delivered').length} icon={<Package />} />
          <StatCard title="Total Delivered" value={shipments.filter(s => s.status === 'delivered').length} icon={<CheckCircle2 />} />
          <StatCard title="Saved Hubs" value={addresses.length} icon={<MapPin />} />
          <div className="bg-[#0071e3] p-8 rounded-[2rem] shadow-apple group cursor-pointer overflow-hidden relative">
            <div className="relative z-10 text-white">
              <p className="text-[11px] font-bold text-white/60 uppercase tracking-widest mb-2">Account Status</p>
              <div className="flex items-end justify-between">
                <p className="text-2xl font-semibold">PREMIUM</p>
                <div className="bg-white/20 px-2 py-1 rounded text-[10px] font-bold">PRO</div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
          </div>
        </div>

        {/* SHIPMENTS TAB */}
        <AnimatePresence mode="wait">
          {activeTab === 'shipments' && (
            <motion.div
              key="shipments"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-4">
                <div className="flex flex-col gap-4">
                  <h2 className="text-2xl font-semibold text-[#1d1d1f] tracking-tight flex items-center">
                    <Package className="mr-3 h-6 w-6 text-[#0071e3]" />
                    {shipmentView === 'active' ? 'Active Shipments' : 'Logistics History'}
                  </h2>
                  <div className="flex bg-[#d2d2d7]/20 p-1 rounded-full w-fit">
                    <button 
                      onClick={() => setShipmentView('active')}
                      className={`px-6 py-1.5 rounded-full text-[12px] font-semibold transition-all ${shipmentView === 'active' ? 'bg-white text-[#1d1d1f] shadow-sm' : 'text-[#86868b] hover:text-[#1d1d1f]'}`}
                    >
                      Active
                    </button>
                    <button 
                      onClick={() => setShipmentView('history')}
                      className={`px-6 py-1.5 rounded-full text-[12px] font-semibold transition-all ${shipmentView === 'history' ? 'bg-white text-[#1d1d1f] shadow-sm' : 'text-[#86868b] hover:text-[#1d1d1f]'}`}
                    >
                      History
                    </button>
                  </div>
                </div>
                <div className="relative max-w-sm w-full">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#86868b]" />
                  <input 
                    type="text" 
                    placeholder="Search tracking ID..."
                    value={shipmentFilter}
                    onChange={(e) => setShipmentFilter(e.target.value)}
                    className="w-full pl-12 pr-6 py-4 bg-white border border-[#d2d2d7]/30 rounded-apple-sm focus:outline-none focus:ring-4 focus:ring-[#0071e3]/5 text-[15px] font-medium transition-all"
                  />
                </div>
              </div>

              {filteredShipments.length === 0 ? (
                <div className="bg-white rounded-[2.5rem] p-24 text-center border border-[#d2d2d7]/30">
                  <Truck className="h-14 w-14 text-[#d2d2d7] mx-auto mb-6" />
                  <h3 className="text-xl font-semibold text-[#1d1d1f] mb-2 font-sans">
                    {shipmentView === 'active' ? 'No Active Shipments' : 'History Empty'}
                  </h3>
                  <p className="text-[#86868b] font-medium text-[15px] max-w-sm mx-auto">
                    {shipmentView === 'active' 
                      ? "You don't have any parcels in transit right now. Use the pricing calculator to get started."
                      : "You haven't completed any shipments yet. Once delivered, your parcels will archive here."}
                  </p>
                  {shipmentView === 'active' && (
                    <Link to="/" className="mt-10 inline-flex items-center text-[#0071e3] font-semibold text-[15px] hover:underline">
                      Calculate Rates <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredShipments.map((shipment) => (
                    <div 
                      key={shipment.id}
                      className="group bg-white rounded-[2.5rem] border border-[#d2d2d7]/30 hover:border-[#0071e3]/20 hover:shadow-apple transition-all flex flex-col overflow-hidden"
                    >
                      <div className="p-8 pb-4">
                        <div className="flex justify-between items-start mb-8">
                          <div className="bg-[#f5f5f7] p-4 rounded-apple-sm text-[#1d1d1f]">
                            <Package className="h-6 w-6" />
                          </div>
                          <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                            shipment.status === 'delivered' ? 'bg-[#34c759] text-white' : 
                            shipment.status === 'in_transit' ? 'bg-[#0071e3] text-white' : 'bg-[#ff9500] text-white'
                          }`}>
                            {shipment.status.replace('_', ' ')}
                          </span>
                        </div>
                        
                        <h3 className="text-2xl font-semibold text-[#1d1d1f] tracking-tight mb-6">
                          {shipment.tracking_number}
                        </h3>

                        {shipment.status === 'delivered' && (
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              generateInvoice(shipment);
                            }}
                            className="w-full mb-6 flex items-center justify-center space-x-2 py-3.5 bg-[#f5f5f7] hover:bg-[#eaeaec] text-[#1d1d1f] rounded-apple-sm transition-all"
                          >
                            <FileText className="h-4 w-4" />
                            <span className="text-[12px] font-semibold">Download Invoice</span>
                          </button>
                        )}
                        
                        <div className="space-y-4">
                          <div className="bg-[#f5f5f7] p-5 rounded-apple-sm">
                            <p className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest mb-2 flex items-center">
                              <MapPin className="h-3 w-3 mr-1.5" /> Destination
                            </p>
                            <p className="font-semibold text-[#1d1d1f] truncate">{shipment.destination}</p>
                          </div>
                        </div>

                        {/* Collapsible Section */}
                        <AnimatePresence>
                          {expandedShipment === shipment.id && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="pt-8 mt-8 border-t border-[#d2d2d7]/20 space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                  <div>
                                    <p className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest mb-1.5">Sender</p>
                                    <p className="text-[14px] font-semibold text-[#1d1d1f]">{shipment.sender_name}</p>
                                  </div>
                                  <div>
                                    <p className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest mb-1.5">Recipient</p>
                                    <p className="text-[14px] font-semibold text-[#1d1d1f]">{shipment.receiver_name}</p>
                                  </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                  <div>
                                    <p className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest mb-1.5">Origin Hub</p>
                                    <p className="text-[14px] font-semibold text-[#1d1d1f]">{shipment.origin}</p>
                                  </div>
                                  <div>
                                    <p className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest mb-1.5">Weight</p>
                                    <p className="text-[14px] font-semibold text-[#1d1d1f]">{shipment.weight} kg</p>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                      
                      <div className="mt-auto px-8 py-6 bg-[#f5f5f7]/50 border-t border-[#d2d2d7]/30 flex items-center justify-between">
                        <button 
                          onClick={() => setExpandedShipment(expandedShipment === shipment.id ? null : shipment.id)}
                          className="text-[12px] font-semibold text-[#0071e3] hover:underline"
                        >
                          {expandedShipment === shipment.id ? 'Hide Details' : 'View Details'}
                        </button>
                        <Link 
                          to={`/track/${shipment.tracking_number}`}
                          className="flex items-center text-[12px] font-semibold text-[#1d1d1f] hover:text-[#0071e3] transition-colors"
                        >
                          Track Live <ChevronRight className="h-4 w-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'addresses' && (
            <motion.div
              key="addresses"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-4">
                <h2 className="text-2xl font-semibold text-[#1d1d1f] tracking-tight flex items-center">
                  <Book className="mr-3 h-6 w-6 text-[#0071e3]" />
                  Address Book
                </h2>
                <button 
                  onClick={() => setIsAddingAddress(true)}
                  className="bg-[#1d1d1f] hover:bg-[#1d1d1f]/90 text-white text-[13px] font-semibold px-8 py-3.5 rounded-full transition-all shadow-apple flex items-center active:scale-95"
                >
                  <Plus className="h-4 w-4 mr-2" /> Add New Hub
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {isAddingAddress && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-[#1d1d1f] text-white rounded-[2.5rem] p-10 shadow-apple relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -mr-24 -mt-24" />
                    <div className="flex justify-between items-center mb-10">
                      <h3 className="font-semibold text-[15px]">
                        {editingId ? 'Modify Hub' : 'Register Hub'}
                      </h3>
                      <button onClick={handleCancelEdit} className="text-white/40 hover:text-white transition-colors p-2">
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <form onSubmit={handleAddAddress} className="space-y-5">
                      <div className="space-y-1">
                        <input 
                          placeholder="Label (e.g. Lusaka Office)"
                          value={newAddress.label}
                          onChange={e => setNewAddress({...newAddress, label: e.target.value})}
                          className={`w-full bg-white/10 border border-white/10 rounded-apple-sm px-6 py-4 text-[14px] focus:ring-4 focus:ring-white/5 focus:outline-none placeholder:text-white/30 font-medium transition-all ${addressErrors.label ? 'border-red-500' : ''}`}
                        />
                        {addressErrors.label && <p className="text-[10px] text-red-300 font-semibold px-2 flex items-center mt-1"><AlertCircle className="h-3 w-3 mr-1" /> {addressErrors.label}</p>}
                      </div>

                      <div className="space-y-1">
                        <input 
                          placeholder="Recipient Full Name"
                          value={newAddress.full_name}
                          onChange={e => setNewAddress({...newAddress, full_name: e.target.value})}
                          className={`w-full bg-white/10 border border-white/10 rounded-apple-sm px-6 py-4 text-[14px] focus:ring-4 focus:ring-white/5 focus:outline-none placeholder:text-white/30 font-medium transition-all ${addressErrors.full_name ? 'border-red-500' : ''}`}
                        />
                        {addressErrors.full_name && <p className="text-[10px] text-red-300 font-semibold px-2 flex items-center mt-1"><AlertCircle className="h-3 w-3 mr-1" /> {addressErrors.full_name}</p>}
                      </div>

                      <div className="space-y-1">
                        <input 
                          placeholder="Street Address"
                          value={newAddress.address_line}
                          onChange={e => setNewAddress({...newAddress, address_line: e.target.value})}
                          className={`w-full bg-white/10 border border-white/10 rounded-apple-sm px-6 py-4 text-[14px] focus:ring-4 focus:ring-white/5 focus:outline-none placeholder:text-white/30 font-medium transition-all ${addressErrors.address_line ? 'border-red-500' : ''}`}
                        />
                        {addressErrors.address_line && <p className="text-[10px] text-red-300 font-semibold px-2 flex items-center mt-1"><AlertCircle className="h-3 w-3 mr-1" /> {addressErrors.address_line}</p>}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <input 
                            placeholder="City"
                            value={newAddress.city}
                            onChange={e => setNewAddress({...newAddress, city: e.target.value})}
                            className={`w-full bg-white/10 border border-white/10 rounded-apple-sm px-6 py-4 text-[14px] focus:ring-4 focus:ring-white/5 focus:outline-none placeholder:text-white/30 font-medium transition-all ${addressErrors.city ? 'border-red-500' : ''}`}
                          />
                        </div>
                        <div className="space-y-1">
                          <input 
                            placeholder="Country"
                            value={newAddress.country}
                            onChange={e => setNewAddress({...newAddress, country: e.target.value})}
                            className={`w-full bg-white/10 border border-white/10 rounded-apple-sm px-6 py-4 text-[14px] focus:ring-4 focus:ring-white/5 focus:outline-none placeholder:text-white/30 font-medium transition-all ${addressErrors.country ? 'border-red-500' : ''}`}
                          />
                        </div>
                      </div>
                      <button 
                        disabled={addressLoading}
                        className="w-full bg-white text-[#1d1d1f] py-4 rounded-full font-semibold text-[14px] transition-all flex justify-center items-center mt-8 active:scale-95 disabled:opacity-50"
                      >
                        {addressLoading ? <Loader2 className="animate-spin h-5 w-5" /> : editingId ? 'Update Hub' : 'Register Hub'}
                      </button>
                    </form>
                  </motion.div>
                )}

                {addresses.map((addr) => (
                  <div key={addr.id} className="bg-white rounded-[2.5rem] p-10 border border-[#d2d2d7]/30 shadow-sm relative group hover:border-[#0071e3]/20 hover:shadow-apple transition-all flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center space-x-3">
                        <div className="bg-[#f5f5f7] p-3 rounded-apple-sm">
                          <Home className="h-5 w-5 text-[#1d1d1f]" />
                        </div>
                        <span className="text-[11px] font-bold uppercase tracking-widest text-[#86868b]">{addr.label}</span>
                      </div>
                      <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-all">
                        <button 
                          onClick={() => handleEditAddress(addr)}
                          className="text-[#86868b] hover:text-[#0071e3] p-2 transition-colors"
                        >
                          <Edit3 className="h-5 w-5" />
                        </button>
                        <button 
                          onClick={() => handleDeleteAddress(addr.id)}
                          className="text-[#86868b] hover:text-[#ff3b30] p-2 transition-colors"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                    
                    <p className="text-2xl font-semibold text-[#1d1d1f] mb-2 leading-tight tracking-tight">{addr.full_name}</p>
                    <p className="text-[#86868b] font-medium leading-relaxed mb-1">{addr.address_line}</p>
                    <p className="text-[#86868b] text-[11px] font-bold uppercase tracking-widest">{addr.city}, {addr.country}</p>
                    
                    <div className="mt-10 pt-8 border-t border-[#d2d2d7]/20 flex items-center justify-between">
                      <div className="flex items-center text-[10px] font-bold uppercase tracking-widest text-[#34c759]">
                        <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" /> Verified Hub
                      </div>
                      <button className="text-[12px] font-semibold text-[#0071e3] hover:underline">Pick Hub</button>
                    </div>
                  </div>
                ))}
                
                {addresses.length === 0 && !isAddingAddress && (
                  <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-white rounded-[2.5rem] p-24 text-center border border-[#d2d2d7]/30">
                    <Book className="h-14 w-14 text-[#d2d2d7] mx-auto mb-6" />
                    <h3 className="text-xl font-semibold text-[#1d1d1f] mb-2">Registry Empty</h3>
                    <p className="text-[#86868b] font-medium text-[15px] mb-10 max-w-sm mx-auto">Save your high-priority hubs and shipping end-points for rapid dispatching.</p>
                    <button 
                      onClick={() => setIsAddingAddress(true)}
                      className="bg-[#1d1d1f] text-white px-10 py-4 rounded-full text-[14px] font-semibold hover:opacity-90 transition-all shadow-apple active:scale-95"
                    >
                      Initialize Registry
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string, value: number, icon: React.ReactNode }) {
  return (
    <div className="bg-white border border-[#d2d2d7]/30 p-8 rounded-[2rem] shadow-sm hover:shadow-apple transition-all">
      <p className="text-[11px] font-bold text-[#86868b] uppercase tracking-widest mb-4">{title}</p>
      <div className="flex items-end justify-between">
        <p className="text-4xl font-semibold text-[#1d1d1f]">{value}</p>
        <div className="text-[#0071e3] mb-1 [&>svg]:h-6 [&>svg]:w-6">
          {icon}
        </div>
      </div>
    </div>
  );
}
