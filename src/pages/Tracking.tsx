import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Package, MapPin, Calendar, Clock, ChevronRight, AlertCircle, CheckCircle2, Truck, Box, FileText, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { format } from 'date-fns';
import { Shipment, TrackingUpdate } from '../types';
import ShipmentReceipt from '../components/ShipmentReceipt';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

const GOOGLE_MAPS_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  '';

const hasValidMapsKey = Boolean(GOOGLE_MAPS_KEY) && GOOGLE_MAPS_KEY !== 'YOUR_API_KEY';

export default function Tracking() {
  const { trackingNumber } = useParams();
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isLive, setIsLive] = useState(true);
  const [lastUpdateId, setLastUpdateId] = useState<string | null>(null);
  const [showReceipt, setShowReceipt] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    async function fetchShipment(isInitial = false) {
      try {
        if (isInitial) setLoading(true);
        setIsUpdating(true);
        const res = await fetch(`/api/track/${trackingNumber}`);
        const data = await res.json();
        if (res.ok) {
          if (data.updates && data.updates.length > 0) {
            const latest = data.updates[0];
            if (lastUpdateId && latest.id !== lastUpdateId) {
              // New update received!
              setLastUpdateId(latest.id);
            } else if (!lastUpdateId) {
              setLastUpdateId(latest.id);
            }
          }
          setShipment(data);
          setError(null);
        } else {
          setError(data.error);
          setIsLive(false);
        }
      } catch (err) {
        if (isInitial) setError('Failed to fetch tracking information.');
      } finally {
        if (isInitial) setLoading(false);
        setIsUpdating(false);
      }
    }

    fetchShipment(true);

    // Setup polling every 5 seconds
    interval = setInterval(() => {
      if (isLive && !document.hidden) {
        fetchShipment();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [trackingNumber, isLive]);

  if (loading) return (
    <div className="min-h-screen bg-[#f5f5f7] py-16 px-6 sm:px-10">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Breadcrumb Skeleton */}
        <div className="h-4 w-32 bg-[#d2d2d7]/30 rounded-full animate-pulse" />

        {/* Header Card Skeleton */}
        <div className="bg-white rounded-[2.5rem] shadow-apple border border-[#d2d2d7]/20 overflow-hidden">
          <div className="bg-[#1d1d1f] px-10 py-12">
            <div className="space-y-6">
              <div className="h-4 w-24 bg-[#0071e3]/20 rounded-full animate-pulse" />
              <div className="h-14 w-64 bg-white/10 rounded-2xl animate-pulse" />
              <div className="flex gap-4">
                <div className="h-6 w-32 bg-white/5 rounded-full animate-pulse" />
                <div className="h-6 w-32 bg-white/5 rounded-full animate-pulse" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 divide-x divide-[#d2d2d7]/20">
            <div className="p-10 space-y-3">
              <div className="h-3 w-16 bg-[#d2d2d7]/30 rounded-full animate-pulse" />
              <div className="h-6 w-32 bg-[#d2d2d7]/50 rounded-lg animate-pulse" />
            </div>
            <div className="p-10 space-y-3">
              <div className="h-3 w-16 bg-[#d2d2d7]/30 rounded-full animate-pulse" />
              <div className="h-6 w-32 bg-[#d2d2d7]/50 rounded-lg animate-pulse" />
            </div>
          </div>
        </div>

        {/* Interactive Grid Skeleton */}
        <div className="h-[400px] bg-white rounded-[2.5rem] shadow-apple border border-[#d2d2d7]/20 relative overflow-hidden">
           <div className="absolute inset-0 bg-[#f5f5f7] animate-pulse" />
           <div className="absolute top-6 left-6 h-8 w-40 bg-white rounded-full border border-[#d2d2d7]/20" />
           <div className="absolute bottom-6 right-6 h-12 w-48 bg-[#1d1d1f] rounded-2xl" />
        </div>

        {/* History Skeleton */}
        <div className="bg-white rounded-apple border border-[#d2d2d7]/20 p-12 shadow-apple space-y-12">
           <div className="h-8 w-48 bg-[#d2d2d7]/30 rounded-lg animate-pulse mb-8" />
           {[1, 2, 3].map(i => (
             <div key={i} className="flex gap-10">
                <div className="h-14 w-14 bg-[#f5f5f7] rounded-apple-sm animate-pulse shrink-0" />
                <div className="flex-1 space-y-4">
                   <div className="flex justify-between">
                      <div className="h-5 w-32 bg-[#f5f5f7] rounded-md animate-pulse" />
                      <div className="h-4 w-24 bg-[#f5f5f7] rounded-md animate-pulse" />
                   </div>
                   <div className="h-4 w-full bg-[#f5f5f7] rounded-md animate-pulse" />
                   <div className="h-4 w-2/3 bg-[#f5f5f7] rounded-md animate-pulse" />
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );

  if (error || !shipment) return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#f5f5f7]">
      <div className="bg-white p-12 rounded-apple shadow-apple border border-[#d2d2d7]/20 text-center max-w-md w-full">
        <AlertCircle className="h-20 w-20 text-[#ff3b30] mx-auto mb-6" />
        <h2 className="text-3xl font-semibold text-[#1d1d1f] tracking-tight mb-2">Tracking Not Found</h2>
        <p className="text-[#86868b] mb-8 font-medium">We couldn't find any shipment matching tracking number: <span className="font-semibold text-[#1d1d1f]">{trackingNumber}</span></p>
        <Link 
          to="/" 
          className="inline-block bg-[#0071e3] text-white px-8 py-4 rounded-full font-semibold hover:opacity-90 transition-all shadow-apple active:scale-95"
        >
          Try Another Number
        </Link>
      </div>
    </div>
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle2 className="text-[#34c759] h-6 w-6" />;
      case 'in_transit': return <Truck className="text-[#0071e3] h-6 w-6" />;
      case 'picked_up': return <Box className="text-[#ff9500] h-6 w-6" />;
      default: return <Clock className="text-[#86868b] h-6 w-6" />;
    }
  };

  const parseProofImages = (data: string | null): string[] => {
    if (!data) return [];
    try {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) return parsed;
      return [data];
    } catch {
      return [data];
    }
  };

  const proofImages = parseProofImages(shipment.delivery_proof_image);

  return (
    <div className="bg-[#f5f5f7] min-h-screen py-16 px-6 sm:px-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center space-x-2 text-[11px] text-[#86868b] mb-10 font-bold uppercase tracking-widest">
          <Link to="/" className="hover:text-[#0071e3] transition-colors">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-[#1d1d1f]">Tracking Detail</span>
        </div>

        {/* Header Dashboard Card */}
        <div className="bg-white rounded-[2.5rem] shadow-apple border border-[#d2d2d7]/20 overflow-hidden mb-10">
          <div className="bg-[#1d1d1f] text-white px-10 py-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#0071e3]/20 blur-[100px] rounded-full" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-[#0071e3] text-[12px] font-bold uppercase tracking-widest block">Parcel Identifier</span>
                  {isLive && (
                    <div className="flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                      <span className="relative flex h-2 w-2">
                        <span className={`absolute inline-flex h-full w-full rounded-full bg-[#34c759] opacity-75 ${isUpdating ? 'animate-ping' : ''}`}></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34c759]"></span>
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#34c759]">
                        {isUpdating ? 'Synchronizing...' : 'Live Pulse'}
                      </span>
                    </div>
                  )}
                </div>
                <h1 className="text-5xl font-semibold tracking-tight">{shipment.tracking_number}</h1>
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <div className="flex items-center space-x-2.5">
                    <MapPin className="h-4 w-4 text-[#86868b]" />
                    <span className="text-[15px] font-medium text-[#d2d2d7]">{shipment.destination}</span>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <Calendar className="h-4 w-4 text-[#86868b]" />
                    <span className="text-[15px] font-medium text-[#d2d2d7]">Est. {shipment.estimated_delivery || 'Calculating...'}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <div className="bg-[#0071e3] px-10 py-4 rounded-full text-center shadow-apple active:scale-95 transition-all">
                  <span className="text-[10px] font-bold uppercase tracking-widest block mb-1.5 opacity-60">Live Status</span>
                  <span className="text-xl font-semibold uppercase tracking-tight">{shipment.status.replace('_', ' ')}</span>
                </div>
                <button 
                  onClick={() => setShowReceipt(true)}
                  className="bg-white/10 backdrop-blur-md border border-white/20 px-10 py-3 rounded-full text-center shadow-sm hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                >
                  <FileText size={16} />
                  <span className="text-[12px] font-bold uppercase tracking-widest">Download Receipt</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#d2d2d7]/20">
            <div className="p-10">
              <h3 className="text-[11px] font-bold text-[#86868b] uppercase tracking-widest mb-4">Origin Hub</h3>
              <p className="text-xl font-semibold text-[#1d1d1f] mb-1">{shipment.sender_name}</p>
              <p className="text-[15px] text-[#86868b] font-medium">{shipment.origin}</p>
            </div>
            <div className="p-10">
              <h3 className="text-[11px] font-bold text-[#86868b] uppercase tracking-widest mb-4">Final Destination</h3>
              <p className="text-xl font-semibold text-[#1d1d1f] mb-1">{shipment.receiver_name}</p>
              <p className="text-[15px] text-[#86868b] font-medium">{shipment.destination}</p>
            </div>
          </div>
        </div>

        {/* Live Journey Map */}
        {hasValidMapsKey && (
          <div className="bg-white rounded-[2.5rem] shadow-apple border border-[#d2d2d7]/20 overflow-hidden mb-10 h-[400px] relative">
            <div className="absolute top-6 left-6 z-10 flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-sm">
                <Globe size={14} className="text-[#0071e3]" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1d1d1f]">Interactive Logistics Grid</span>
            </div>
            
            <APIProvider apiKey={GOOGLE_MAPS_KEY}>
              <Map
                defaultCenter={{ lat: -15.3875, lng: 28.3228 }}
                defaultZoom={11}
                mapId="SHIPMENT_TRACKER_MAP"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                disableDefaultUI={true}
              >
                {/* Simplified Tracking Visualization */}
                <AdvancedMarker 
                  position={{ lat: -15.3875, lng: 28.3228 }}
                >
                  <Pin background="#0071e3" scale={1.2}>
                    <Package size={10} className="text-white" />
                  </Pin>
                </AdvancedMarker>
              </Map>
            </APIProvider>

            <div className="absolute bottom-6 right-6 bg-[#1d1d1f] text-white px-5 py-3 rounded-[1.5rem] shadow-apple flex items-center gap-4">
              <div className="flex flex-col">
                <span className="text-[9px] font-bold uppercase tracking-widest text-white/50">Current Sector</span>
                <span className="text-[13px] font-bold">{shipment.updates?.[0]?.location || 'In Transit'}</span>
              </div>
              <div className="w-px h-6 bg-white/20" />
              <div className="w-8 h-8 bg-[#0071e3] rounded-full flex items-center justify-center animate-pulse">
                <Truck size={14} />
              </div>
            </div>
          </div>
        )}

        {/* Proof of Delivery Section */}
        {shipment.status === 'delivered' && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[2.5rem] shadow-apple border border-[#d2d2d7]/20 overflow-hidden mb-10"
          >
            <div className="bg-[#34c759]/5 px-10 py-10 border-b border-[#34c759]/10 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-[#1d1d1f] tracking-tight">Proof of Delivery</h2>
                <p className="text-[#86868b] font-medium text-[14px] mt-1">Confirmed shipment hand-over</p>
              </div>
              <CheckCircle2 size={32} className="text-[#34c759]" />
            </div>

            <div className="p-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Images */}
                <div className="space-y-4">
                  <h4 className="text-[11px] font-bold text-[#86868b] uppercase tracking-widest flex items-center">
                    <Box size={14} className="mr-2" /> Delivery Photos
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {proofImages.length > 0 ? proofImages.map((img, idx) => (
                      <div key={idx} className="aspect-square rounded-apple overflow-hidden border border-[#d2d2d7]/30 group cursor-zoom-in">
                        <img src={img} alt="Delivery Proof" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                      </div>
                    )) : (
                      <div className="col-span-2 py-10 bg-[#f5f5f7] rounded-apple flex items-center justify-center border border-dashed border-[#d2d2d7]">
                         <p className="text-[12px] font-medium text-[#86868b]">No photos provided</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Signature */}
                <div className="space-y-4">
                  <h4 className="text-[11px] font-bold text-[#86868b] uppercase tracking-widest flex items-center">
                    <FileText size={14} className="mr-2" /> Digital Signature
                  </h4>
                  <div className="aspect-video relative rounded-apple border border-[#d2d2d7]/30 bg-[#f5f5f7] flex items-center justify-center p-6">
                    {shipment.delivery_proof_signature ? (
                      <img src={shipment.delivery_proof_signature} alt="Recipient Signature" className="max-h-full max-w-full object-contain mix-blend-multiply" />
                    ) : (
                      <p className="text-[12px] font-medium text-[#86868b]">No signature captured</p>
                    )}
                  </div>
                  <div className="flex items-center justify-center pt-2">
                    <p className="text-[12px] font-bold text-[#1d1d1f] uppercase tracking-widest">Signee: Verified Recipient</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <div className="bg-white rounded-apple border border-[#d2d2d7]/20 p-8 sm:p-12 shadow-apple">
          <div className="mb-14">
            <h2 className="text-3xl font-semibold text-[#1d1d1f] tracking-tight">
              Journey History
            </h2>
          </div>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:md:ml-7 before:w-px before:bg-[#d2d2d7]">
            {shipment.updates?.map((update, index) => (
              <motion.div 
                key={update.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ 
                  opacity: 1, 
                  x: 0,
                  backgroundColor: update.id === lastUpdateId ? ['rgba(0, 113, 227, 0.05)', 'rgba(0, 113, 227, 0)'] : 'rgba(255, 255, 255, 0)'
                }}
                transition={{ 
                  delay: index * 0.1,
                  backgroundColor: { duration: 2, repeat: update.id === lastUpdateId ? 2 : 0 }
                }}
                className={`relative flex gap-6 md:gap-10 p-5 -m-5 rounded-apple transition-colors ${update.id === lastUpdateId ? 'bg-[#0071e3]/5' : ''}`}
              >
                <div className={`relative z-10 flex h-11 w-11 md:h-14 md:w-14 items-center justify-center rounded-apple-sm shadow-sm border ${index === 0 ? 'bg-black border-black text-white' : 'bg-white border-[#d2d2d7]/30 text-[#86868b]'}`}>
                  {getStatusIcon(update.status)}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                    <h4 className={`text-[17px] font-semibold tracking-tight uppercase ${index === 0 ? 'text-[#1d1d1f]' : 'text-[#86868b]'}`}>
                      {update.status.replace('_', ' ')}
                    </h4>
                    <span className="text-[12px] font-medium text-[#86868b] tracking-wider">
                      {format(new Date(update.timestamp), 'MMM dd | HH:mm')}
                    </span>
                  </div>
                  <p className="text-[#1d1d1f] font-semibold text-[15px] mb-1 flex items-center">
                    <MapPin className="h-3.5 w-3.5 mr-1.5 text-[#0071e3]" /> {update.location}
                  </p>
                  <p className="text-[#424245] text-[15px] leading-relaxed font-medium">
                    {update.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <AnimatePresence>
        {showReceipt && shipment && (
          <ShipmentReceipt 
            shipment={shipment} 
            onClose={() => setShowReceipt(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
