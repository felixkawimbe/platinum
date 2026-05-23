import React, { useState, useEffect } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow } from '@vis.gl/react-google-maps';
import { useAuth } from '../AuthContext';
import { Shield, MapPin, Truck, Brain, Info, Layers, Crosshair } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const GOOGLE_MAPS_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  '';

const hasValidMapsKey = Boolean(GOOGLE_MAPS_KEY) && GOOGLE_MAPS_KEY !== 'YOUR_API_KEY';

export default function NetworkMap() {
  const { token } = useAuth();
  const [branches, setBranches] = useState<any[]>([]);
  const [shipments, setShipments] = useState<any[]>([]);
  const [selectedItem, setSelectedItem] = useState<{ type: 'branch' | 'shipment'; data: any } | null>(null);
  const [mapType, setMapType] = useState<'roadmap' | 'satellite' | 'terrain' | 'hybrid'>('roadmap');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bRes, sRes] = await Promise.all([
          fetch('/api/admin/branches', { headers: { 'Authorization': `Bearer ${token}` } }),
          fetch('/api/admin/shipments', { headers: { 'Authorization': `Bearer ${token}` } })
        ]);
        
        if (bRes.ok) setBranches(await bRes.json());
        if (sRes.ok) setShipments(await sRes.json());
      } catch (err) {
        console.error('Failed to fetch map data', err);
      }
    };
    fetchData();
  }, [token]);

  if (!hasValidMapsKey) {
    return (
      <div className="min-h-screen bg-[#f5f5f7] pt-24 px-6 flex items-center justify-center">
        <div className="max-w-md w-full text-center space-y-6 bg-white p-12 rounded-[2.5rem] shadow-apple">
          <div className="w-16 h-16 bg-[#ff9500]/10 text-[#ff9500] rounded-full flex items-center justify-center mx-auto">
             <Shield size={32} />
          </div>
          <h2 className="text-2xl font-bold">Maps API Required</h2>
          <p className="text-[#86868b]">Please configure GOOGLE_MAPS_PLATFORM_KEY to view the live logistics network.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <APIProvider apiKey={GOOGLE_MAPS_KEY}>
        <div className="h-screen w-full relative flex flex-col pt-20">
          
          {/* Header Controls */}
          <div className="absolute top-24 left-6 right-6 z-10 flex flex-wrap justify-between items-center gap-4">
             <div className="bg-white/90 backdrop-blur-xl border border-white/20 p-2 rounded-2xl shadow-apple flex items-center gap-1">
                <button 
                  onClick={() => setMapType('roadmap')}
                  className={`px-4 py-2 rounded-xl text-[11px] font-bold uppercase transition-all ${mapType === 'roadmap' ? 'bg-black text-white' : 'text-[#86868b] hover:bg-black/5'}`}
                >
                  Standard
                </button>
                <button 
                  onClick={() => setMapType('satellite')}
                  className={`px-4 py-2 rounded-xl text-[11px] font-bold uppercase transition-all ${mapType === 'satellite' ? 'bg-black text-white' : 'text-[#86868b] hover:bg-black/5'}`}
                >
                  Satellite
                </button>
                <button 
                  onClick={() => setMapType('hybrid')}
                  className={`px-4 py-2 rounded-xl text-[11px] font-bold uppercase transition-all ${mapType === 'hybrid' ? 'bg-black text-white' : 'text-[#86868b] hover:bg-black/5'}`}
                >
                  Hybrid
                </button>
             </div>

             <div className="bg-[#1d1d1f] text-white p-6 rounded-[2rem] shadow-apple flex items-center gap-6">
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-[#0071e3] shadow-[0_0_10px_rgba(0,113,227,0.8)]" />
                   <span className="text-[10px] font-bold uppercase tracking-widest">{branches.length} Logistics Hubs</span>
                </div>
                <div className="w-px h-4 bg-white/20" />
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-[#34c759] shadow-[0_0_10px_rgba(52,199,89,0.8)]" />
                   <span className="text-[10px] font-bold uppercase tracking-widest">{shipments.length} Active Shipments</span>
                </div>
             </div>
          </div>

          {/* Sidebar Info */}
          <AnimatePresence>
            {selectedItem && (
               <motion.div 
                 initial={{ x: -100, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 exit={{ x: -100, opacity: 0 }}
                 className="absolute left-6 top-44 bottom-24 w-[320px] bg-white/95 backdrop-blur-2xl border border-white/20 rounded-[2.5rem] shadow-apple z-10 overflow-hidden flex flex-col"
               >
                  <div className="p-8">
                     <div className="flex justify-between items-start mb-6">
                        <div className={`p-3 rounded-2xl ${selectedItem.type === 'branch' ? 'bg-[#0071e3]/10 text-[#0071e3]' : 'bg-[#34c759]/10 text-[#34c759]'}`}>
                           {selectedItem.type === 'branch' ? <MapPin size={24} /> : <Truck size={24} />}
                        </div>
                        <button onClick={() => setSelectedItem(null)} className="text-[#86868b] hover:text-[#1d1d1f]">
                           <Layers size={20} />
                        </button>
                     </div>

                     <h3 className="text-2xl font-bold tracking-tight mb-2">
                        {selectedItem.type === 'branch' ? selectedItem.data.name : selectedItem.data.tracking_number}
                     </h3>
                     <p className="text-[13px] font-semibold text-[#86868b] uppercase tracking-wider mb-6">
                        {selectedItem.type === 'branch' ? selectedItem.data.location : `Heading to ${selectedItem.data.destination}`}
                     </p>

                     <div className="space-y-4">
                        <div className="p-4 bg-[#f5f5f7] rounded-apple-sm">
                           <p className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest mb-1">Live Status</p>
                           <p className="text-[14px] font-bold text-[#1d1d1f]">
                              {selectedItem.type === 'branch' ? 'Hub Active & Online' : selectedItem.data.status.replace('_', ' ')}
                           </p>
                        </div>
                        {selectedItem.type === 'shipment' && (
                           <div className="p-4 bg-[#f5f5f7] rounded-apple-sm">
                              <p className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest mb-1">Description</p>
                              <p className="text-[13px] font-medium italic">"{selectedItem.data.product_description || 'No description provided'}"</p>
                           </div>
                        )}
                     </div>
                  </div>

                  <div className="mt-auto p-8 border-t border-[#d2d2d7]/20">
                     <button className="w-full bg-[#1d1d1f] text-white py-4 rounded-full font-bold text-[14px] shadow-apple active:scale-95 transition-all">
                        Full Analytics Detail
                     </button>
                  </div>
               </motion.div>
            )}
          </AnimatePresence>

          <div className="flex-grow">
            <Map
              defaultCenter={{ lat: -13.1339, lng: 27.8493 }} // Zambia Center
              defaultZoom={6}
              mapId="PLATINUM_NETWORK_VIEW"
              mapTypeId={mapType}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              disableDefaultUI={true}
            >
              {/* Branch Markers */}
              {branches.map(b => (
                <AdvancedMarker 
                  key={b.id} 
                  position={{ lat: -15.3875 + (Math.random() * 4 - 2), lng: 28.3228 + (Math.random() * 4 - 2) }} // Random positioning around Lusaka for demo if no specific lat/lng exists
                  onClick={() => setSelectedItem({ type: 'branch', data: b })}
                >
                  <Pin background="#0071e3" glyphColor="#fff" scale={1.2}>
                    <MapPin size={10} className="text-white" />
                  </Pin>
                </AdvancedMarker>
              ))}

              {/* Shipment Markers (Simulated Live) */}
              {shipments.filter(s => s.status !== 'delivered').map(s => (
                 <AdvancedMarker 
                  key={s.id} 
                  position={{ lat: -15.3875 + (Math.random() * 6 - 3), lng: 28.3228 + (Math.random() * 6 - 3) }}
                  onClick={() => setSelectedItem({ type: 'shipment', data: s })}
                >
                  <Pin background="#34c759" borderColor="#fff" scale={1}>
                    <Truck size={8} className="text-white" />
                  </Pin>
                </AdvancedMarker>
              ))}
            </Map>
          </div>
        </div>
      </APIProvider>
    </div>
  );
}
