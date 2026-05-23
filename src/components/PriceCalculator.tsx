import React, { useState, useEffect } from 'react';
import { Calculator, Package, MapPin, AlertCircle, Info, ArrowRight, CheckCircle2, MessageCircle, ChevronRight, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PricingLocation {
  province: string;
  town: string;
}

interface CalculationResult {
  price: number;
  basePrice: number;
  fragileExtra: number;
  eta: string;
  province: string;
  town: string;
}

export default function PriceCalculator() {
  const [locations, setLocations] = useState<PricingLocation[]>([]);
  const [selectedTown, setSelectedTown] = useState('');
  const [size, setSize] = useState<'small' | 'medium' | 'large'>('small');
  const [isFragile, setIsFragile] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CalculationResult | null>(null);

  useEffect(() => {
    fetch('/api/pricing/locations')
      .then(res => res.json())
      .then(data => setLocations(data));
  }, []);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTown) return;

    setLoading(true);
    try {
      const res = await fetch('/api/pricing/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ town: selectedTown, size, isFragile })
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const provinces = Array.from(new Set(locations.map(l => l.province)));

  return (
    <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-apple transition-all hover:shadow-apple-hover border border-[#d2d2d7]/20">
      <div className="p-8 md:p-14">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] mb-3">Price Calculator</h2>
          <p className="text-[17px] font-medium text-[#86868b] max-w-sm mx-auto">Get an instant, transparent estimate for your next shipment.</p>
        </div>

        <form onSubmit={handleCalculate} className="space-y-10 max-w-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <label className="text-[14px] font-semibold text-[#1d1d1f] ml-1">Destination Hub</label>
              <div className="relative">
                <select
                  value={selectedTown}
                  onChange={(e) => setSelectedTown(e.target.value)}
                  className="w-full bg-[#f5f5f7] border border-transparent rounded-apple-sm px-5 py-4 font-medium text-[#1d1d1f] focus:bg-white focus:border-[#0071e3]/30 focus:outline-none transition-all appearance-none cursor-pointer text-[15px]"
                >
                  <option value="">Select Town...</option>
                  {provinces.map(prov => (
                    <optgroup key={prov} label={prov}>
                      {locations.filter(l => l.province === prov).map(loc => (
                        <option key={loc.town} value={loc.town}>{loc.town}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-[#86868b]">
                  <MapPin size={18} />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[14px] font-semibold text-[#1d1d1f] ml-1">Parcel Scale</label>
              <div className="grid grid-cols-3 gap-2 bg-[#f5f5f7] p-1.5 rounded-apple-sm">
                {(['small', 'medium', 'large'] as const).map(s => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`py-2.5 rounded-apple-sm text-[13px] font-semibold transition-all ${
                      size === s 
                        ? 'bg-white text-[#1d1d1f] shadow-sm' 
                        : 'text-[#86868b] hover:text-[#1d1d1f]'
                    }`}
                  >
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between p-6 bg-[#f5f5f7] rounded-apple-sm">
            <div className="space-y-1">
              <span className="block text-[15px] font-semibold text-[#1d1d1f] flex items-center">
                <Shield className="h-4 w-4 mr-2 text-[#0071e3]" />
                Fragile Handling
              </span>
              <span className="block text-[13px] font-medium text-[#86868b]">Priority protection and secure isolation</span>
            </div>
            <button
               type="button"
               onClick={() => setIsFragile(!isFragile)}
               className={`w-12 h-7 rounded-full transition-all relative ${isFragile ? 'bg-[#34c759]' : 'bg-[#d2d2d7]'}`}
            >
              <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-all shadow-sm ${isFragile ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="flex flex-col items-center gap-6">
            <button
              type="submit"
              disabled={loading || !selectedTown}
              className="bg-[#0071e3] hover:bg-[#0077ed] disabled:opacity-50 text-white px-12 py-4 rounded-full text-[17px] font-semibold transition-all active:scale-95 flex items-center justify-center min-w-[240px] shadow-apple"
            >
              {loading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="h-5 w-5 border-2 border-white border-t-transparent rounded-full"
                />
              ) : (
                'Calculate Quote'
              )}
            </button>
            <p className="text-[12px] font-medium text-[#86868b]">Calculated based on real-time fleet availability</p>
          </div>
        </form>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-16 overflow-hidden"
            >
              <div className="bg-[#f5f5f7] rounded-[2rem] p-10 text-center space-y-10">
                <div className="space-y-2">
                  <p className="text-[14px] font-bold text-[#86868b] uppercase tracking-widest">Estimated Investment</p>
                  <div className="flex items-center justify-center space-x-2">
                    <span className="text-2xl font-semibold text-[#86868b] mt-2">K</span>
                    <span className="text-7xl font-semibold tracking-tighter text-[#1d1d1f]">{result.price.toFixed(0)}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-8 max-w-sm mx-auto">
                  <div className="text-center space-y-1">
                    <p className="text-[12px] font-bold text-[#86868b] uppercase tracking-widest">Hub</p>
                    <p className="text-[17px] font-semibold text-[#1d1d1f]">{result.town}</p>
                  </div>
                  <div className="text-center space-y-1">
                    <p className="text-[12px] font-bold text-[#86868b] uppercase tracking-widest">Lead Time</p>
                    <p className="text-[17px] font-semibold text-[#34c759]">{result.eta}</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#d2d2d7]/50">
                  <a 
                    href={`https://wa.me/260970000000?text=Hello Platinum Courier, I want to book a ${size} parcel delivery to ${result.town}. Quote: K${result.price}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-3 bg-white text-[#1d1d1f] px-8 py-4 rounded-full font-semibold hover:shadow-apple transition-all active:scale-95"
                  >
                    <MessageCircle className="h-5 w-5 text-[#0071e3]" />
                    <span>Book via WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
