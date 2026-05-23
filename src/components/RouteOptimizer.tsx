import React, { useState, useEffect } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { APIProvider, Map, AdvancedMarker, Pin, useMap, useMapsLibrary } from '@vis.gl/react-google-maps';
import { Shipment } from '../types';
import { X, MapPin, Truck, Brain, Navigation, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// API Key Setup as per google-maps-platform skill
const GOOGLE_MAPS_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  '';

const hasValidMapsKey = Boolean(GOOGLE_MAPS_KEY) && GOOGLE_MAPS_KEY !== 'YOUR_API_KEY';

interface RouteOptimizerProps {
  shipments: Shipment[];
  onClose: () => void;
  onApplyRoute: (optimizedShipments: Shipment[]) => void;
}

export default function RouteOptimizer({ shipments, onClose, onApplyRoute }: RouteOptimizerProps) {
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [optimizedList, setOptimizedList] = useState<Shipment[]>([]);
  const [error, setError] = useState<string | null>(null);

  const runAiOptimization = async () => {
    setIsOptimizing(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `
        You are a high-level logistics dispatcher for Platinum Courier Services in Zambia.
        Given the following shipments for today's delivery run, suggest the most efficient sequence.
        
        Consider:
        1. Proximity of towns/provinces.
        2. Typical road conditions in Zambia (e.g., T4 Great East Road, T2 North-South corridor).
        3. Grouping deliveries within the same town/province to minimize backtracking.
        
        Shipments:
        ${shipments.map(s => `- ID: ${s.id}, Destination: ${s.destination}, Province: ${s.province}, Town: ${s.town}, Tracking: ${s.tracking_number}`).join('\n')}
        
        Return your response in JSON format:
        {
          "optimizedSequence": ["id1", "id2", ...],
          "reasoning": "A paragraph explaining the operational plan and logic."
        }
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              optimizedSequence: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              reasoning: { type: Type.STRING }
            },
            required: ["optimizedSequence", "reasoning"]
          }
        }
      });

      const data = JSON.parse(response.text);
      const sequence = data.optimizedSequence as string[];
      
      // Map the IDs back to shipment objects in order
      const sorted = sequence
        .map(id => shipments.find(s => s.id === id))
        .filter((s): s is Shipment => !!s);
      
      // Add any missing shipments at the end if the AI missed them
      const missing = shipments.filter(s => !sequence.includes(s.id));
      const finalResult = [...sorted, ...missing];

      setOptimizedList(finalResult);
      setAiAnalysis(data.reasoning);
    } catch (err) {
      console.error('AI Optimization Error:', err);
      setError("AI was unable to calculate the perfect route at this moment. Our fallback algorithm has been engaged.");
      // Fallback: simple town sorting
      const fallback = [...shipments].sort((a, b) => (a.town || '').localeCompare(b.town || ''));
      setOptimizedList(fallback);
    } finally {
      setIsOptimizing(false);
    }
  };

  useEffect(() => {
    if (shipments.length > 1) {
      runAiOptimization();
    } else {
      setOptimizedList(shipments);
    }
  }, [shipments]);

  if (!hasValidMapsKey) {
    return (
      <div className="fixed inset-0 z-[200] bg-white flex items-center justify-center p-8">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="w-16 h-16 bg-[#ff9500]/10 text-[#ff9500] rounded-full flex items-center justify-center mx-auto">
            <AlertCircle size={32} />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Google Maps API Required</h2>
          <p className="text-[#86868b] leading-relaxed">
            AI-powered route visualization requires a Google Maps Platform API key. 
            The system cannot render the satellite data or traffic layers without it.
          </p>
          <div className="bg-[#f5f5f7] p-6 rounded-2xl text-left space-y-4">
            <p className="text-sm font-semibold">To enable route mapping:</p>
            <ol className="text-sm space-y-3 text-[#1d1d1f] list-decimal ml-4">
              <li>Open <strong>Settings</strong> (⚙️ gear icon)</li>
              <li>Select <strong>Secrets</strong></li>
              <li>Add <code>GOOGLE_MAPS_PLATFORM_KEY</code> with your key</li>
            </ol>
          </div>
          <button 
            onClick={onClose}
            className="w-full bg-[#1d1d1f] text-white py-4 rounded-full font-bold transition-all active:scale-95"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={GOOGLE_MAPS_KEY} version="weekly">
      <div className="fixed inset-0 z-[200] bg-[#f5f5f7] flex flex-col sm:flex-row">
        {/* Left Side: Map & AI View */}
        <div className="flex-grow relative h-[40vh] sm:h-full">
          <Map
            defaultCenter={{ lat: -15.3875, lng: 28.3228 }} // Lusaka Center
            defaultZoom={7}
            mapId="COURIER_MAP_OPTIMIZER"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            style={{ width: '100%', height: '100%' }}
            disableDefaultUI={true}
          >
            {optimizedList.map((s, i) => (
              <AdvancedMarker 
                key={s.id} 
                position={{ lat: -15.3875 + (i * 0.1), lng: 28.3228 + (i * 0.1) }} // Placeholder positioning if no real lat/lng
              >
                <div className="relative">
                  <Pin background={i === 0 ? "#34c759" : "#0071e3"} glyphColor="#fff" scale={1.2}>
                    <div className="font-bold text-[10px] text-white">{i + 1}</div>
                  </Pin>
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded shadow-sm border whitespace-nowrap text-[8px] font-bold">
                    {s.tracking_number}
                  </div>
                </div>
              </AdvancedMarker>
            ))}
            <RouteLayers shipments={optimizedList} />
          </Map>

          {/* Close Button Mobile */}
          <button 
            onClick={onClose}
            className="absolute top-6 left-6 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center shadow-lg sm:hidden"
          >
            <X size={18} />
          </button>

          {/* AI Reasoning Overlay */}
          <AnimatePresence>
            {aiAnalysis && (
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-6 left-6 right-6 sm:left-6 sm:bottom-6 sm:max-w-md bg-white/90 backdrop-blur-xl p-6 rounded-[2rem] shadow-apple border border-white/20"
              >
                <div className="flex items-center gap-2 mb-3 text-[#0071e3]">
                  <Brain size={18} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">AI Logistics Insight</span>
                </div>
                <p className="text-[13px] leading-relaxed text-[#1d1d1f] font-medium italic">
                  "{aiAnalysis}"
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Execution Plan */}
        <div className="w-full sm:w-[400px] bg-white border-l border-[#d2d2d7]/20 flex flex-col h-[60vh] sm:h-full">
          <div className="p-8 pb-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold tracking-tight">Optimized Fleet Route</h2>
              <button onClick={onClose} className="hidden sm:flex w-10 h-10 bg-[#f5f5f7] rounded-full items-center justify-center text-[#86868b]">
                <X size={18} />
              </button>
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-[#f5f5f7] rounded-apple-sm mb-6">
              <div className="w-12 h-12 bg-black text-white rounded-apple-sm flex items-center justify-center">
                <Navigation size={24} />
              </div>
              <div>
                <p className="text-[13px] font-bold">{optimizedList.length} Stops</p>
                <p className="text-[11px] text-[#86868b] font-medium">Calculated for maximum uptime</p>
              </div>
            </div>
          </div>

          <div className="flex-grow overflow-y-auto px-8 space-y-2">
            {isOptimizing ? (
              <div className="py-20 text-center space-y-4">
                <Truck className="mx-auto text-[#0071e3] animate-bounce" size={48} />
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#86868b]">Gemini AI is analyzing current fleet data...</p>
              </div>
            ) : (
              optimizedList.map((stop, idx) => (
                <div key={stop.id} className="relative pl-8 pb-8">
                  {/* Timeline Line */}
                  {idx !== optimizedList.length - 1 && (
                    <div className="absolute left-[11px] top-6 bottom-0 w-[2px] bg-[#d2d2d7]/30" />
                  )}
                  
                  {/* Timeline Dot */}
                  <div className={`absolute left-0 top-1.5 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    idx === 0 ? 'bg-[#34c759] text-white shadow-lg' : 'bg-white border-2 border-[#0071e3] text-[#0071e3]'
                  }`}>
                    {idx + 1}
                  </div>

                  <div className={`p-4 rounded-2xl border transition-all ${
                    idx === 0 ? 'bg-white shadow-apple border-[#d2d2d7]/10' : 'bg-[#f5f5f7] border-transparent'
                  }`}>
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-[13px] font-bold text-[#1d1d1f] truncate mr-2">{stop.receiver_name}</p>
                      <span className="text-[9px] font-bold text-[#86868b] uppercase">{stop.tracking_number}</span>
                    </div>
                    <div className="flex items-start gap-2 text-[#86868b]">
                       <MapPin size={12} className="mt-0.5 shrink-0" />
                       <p className="text-[11px] leading-tight font-medium">{stop.destination}</p>
                    </div>
                    {idx === 0 && (
                      <div className="mt-3 flex items-center gap-2 text-[10px] font-bold uppercase text-[#34c759]">
                        <Clock size={12} />
                        <span>Recommended Start: Now</span>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-8 border-t border-[#d2d2d7]/20 bg-white">
            <button 
              onClick={() => onApplyRoute(optimizedList)}
              disabled={isOptimizing || optimizedList.length === 0}
              className="w-full bg-[#0071e3] text-white py-5 rounded-full font-bold text-lg shadow-apple active:scale-95 transition-all disabled:opacity-50"
            >
              Set Active Mission Route
            </button>
            <p className="text-center text-[10px] text-[#86868b] mt-4 font-medium uppercase tracking-widest">
              Secured by Platinum Core AI
            </p>
          </div>
        </div>
      </div>
    </APIProvider>
  );
}

function RouteLayers({ shipments }: { shipments: Shipment[] }) {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');
  const [polylines, setPolylines] = React.useState<google.maps.Polyline[]>([]);

  React.useEffect(() => {
    if (!map || !routesLib || shipments.length < 2) return;

    // Clear previous
    polylines.forEach(p => p.setMap(null));

    // For better experience in Zambia where exact addresses might be fuzzy,
    // we calculate between the town centers.
    // In a real app we'd use specific lat/lng.
    
    const calculateRoute = async () => {
      try {
        // Just show a route from first to last for demo if locations are fuzzy
        // The Routes API requires at least origin/destination
        const result = await routesLib.Route.computeRoutes({
          origin: shipments[0].destination,
          destination: shipments[shipments.length - 1].destination,
          travelMode: 'DRIVING',
          fields: ['path', 'viewport'],
          // In a complex app we could add intermediates
        });

        if (result.routes?.[0]) {
          const newPolylines = result.routes[0].createPolylines();
          newPolylines.forEach(p => {
             p.setOptions({ strokeColor: '#0071e3', strokeWeight: 5, strokeOpacity: 0.8 });
             p.setMap(map);
          });
          setPolylines(newPolylines);
          if (result.routes[0].viewport) map.fitBounds(result.routes[0].viewport);
        }
      } catch (e) {
        console.error('Route calculation failed', e);
      }
    };

    calculateRoute();

    return () => polylines.forEach(p => p.setMap(null));
  }, [map, routesLib, shipments]);

  return null;
}
