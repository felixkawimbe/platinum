import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, Clock, MapPin, Search, AlertCircle, Phone, Info, ChevronRight, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface PricingEntry {
  id: string;
  province: string;
  town: string;
  small_price: number;
  medium_price: number;
  large_price: number;
  fragile_extra: number;
  estimated_days: string;
}

export default function Pricing() {
  const [pricing, setPricing] = useState<PricingEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetch('/api/pricing')
      .then(res => res.json())
      .then(data => {
        setPricing(data);
        setLoading(false);
      });
  }, []);

  const filteredPricing = pricing.filter(p => 
    p.town.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.province.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const provinces = Array.from(new Set(pricing.map(p => p.province)));

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-[80px] font-semibold tracking-tight text-[#1d1d1f] mb-8 leading-[1.1]">
              Logistics Rates
            </h1>
            <p className="text-xl md:text-2xl text-[#86868b] max-w-2xl mx-auto font-medium leading-relaxed">
              Transparent, standard parcel delivery pricing across Zambia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Search bar */}
          <div className="flex justify-center mb-24">
            <div className="relative w-full max-w-2xl group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-[#86868b] group-focus-within:text-[#0071e3] transition-colors" />
              <input 
                type="text" 
                placeholder="Search town or province..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#f5f5f7] border border-transparent rounded-full py-5 pl-16 pr-8 font-medium text-[#1d1d1f] focus:bg-white focus:ring-4 focus:ring-[#0071e3]/5 focus:border-[#d2d2d7]/50 focus:outline-none transition-all shadow-sm"
              />
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-32">
              <Loader2 className="animate-spin h-10 w-10 text-[#0071e3]" />
            </div>
          ) : (
            <div className="space-y-32">
              {provinces.map(prov => {
                const items = filteredPricing.filter(p => p.province === prov);
                if (items.length === 0) return null;
                return (
                  <div key={prov} className="space-y-10">
                    <div className="flex items-center justify-between border-b border-[#d2d2d7]/30 pb-6">
                      <h2 className="text-3xl font-semibold text-[#1d1d1f]">{prov}</h2>
                      <span className="text-[13px] font-bold text-[#86868b] uppercase tracking-widest">{items.length} Destinations</span>
                    </div>
                    
                    <div className="overflow-hidden rounded-[2rem] border border-[#d2d2d7]/30 bg-white shadow-sm">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-[#f5f5f7]">
                              <th className="px-8 py-5 text-[14px] font-bold text-[#1d1d1f] uppercase tracking-widest">Destination Hub</th>
                              <th className="px-8 py-5 text-[14px] font-bold text-[#1d1d1f] uppercase tracking-widest text-center">Small</th>
                              <th className="px-8 py-5 text-[14px] font-bold text-[#1d1d1f] uppercase tracking-widest text-center">Medium</th>
                              <th className="px-8 py-5 text-[14px] font-bold text-[#1d1d1f] uppercase tracking-widest text-center">Large</th>
                              <th className="px-8 py-5 text-[14px] font-bold text-[#1d1d1f] uppercase tracking-widest text-right">Duration</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#d2d2d7]/20">
                            {items.map(item => (
                              <tr key={item.id} className="hover:bg-[#f5f5f7]/50 transition-colors group">
                                <td className="px-8 py-6">
                                  <div className="flex items-center">
                                    <MapPin className="h-4 w-4 mr-3 text-[#0071e3] opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <span className="text-[17px] font-semibold text-[#1d1d1f]">{item.town}</span>
                                  </div>
                                </td>
                                <td className="px-8 py-6 text-center">
                                  <span className="text-[15px] font-medium text-[#424245] bg-[#f5f5f7] px-3 py-1 rounded-full">K{item.small_price}</span>
                                </td>
                                <td className="px-8 py-6 text-center">
                                  <span className="text-[15px] font-medium text-[#424245] bg-[#f5f5f7] px-3 py-1 rounded-full">K{item.medium_price}</span>
                                </td>
                                <td className="px-8 py-6 text-center">
                                  <span className="text-[17px] font-bold text-[#1d1d1f] bg-[#0071e3]/5 px-4 py-1.5 rounded-full ring-1 ring-[#0071e3]/10">K{item.large_price}</span>
                                </td>
                                <td className="px-8 py-6 text-right">
                                  <div className="flex items-center justify-end text-[15px] font-bold text-[#34c759]">
                                    <Clock className="h-4 w-4 mr-2" />
                                    {item.estimated_days}
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Footer Info */}
      <section className="py-40 px-6 bg-[#f5f5f7]">
        <div className="max-w-6xl mx-auto rounded-[3rem] bg-white p-12 md:p-20 shadow-apple flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f]">Need a custom <br /> business quote?</h2>
            <p className="text-xl text-[#86868b] font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
              For bulk shipments or enterprise logistics, contact our business desk for specialized rates and service level agreements.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 pt-4 justify-center lg:justify-start">
              <a 
                href="https://wa.me/260970000000"
                className="bg-[#1d1d1f] text-white px-10 py-4 rounded-full font-semibold transition-all active:scale-95 text-center shadow-lg hover:bg-black"
              >
                Contact Sales
              </a>
              <Link to="/register" className="text-[#0071e3] font-semibold text-lg hover:underline inline-flex items-center justify-center">
                Create business account &rarr;
              </Link>
            </div>
          </div>
          
          <div className="bg-[#f5f5f7] p-10 rounded-[2rem] lg:w-1/3 space-y-6">
            <h3 className="text-xl font-bold text-[#1d1d1f] uppercase tracking-widest">Pricing Notes</h3>
            <ul className="space-y-4">
              <PricingNote text="Large parcels (15kg+) quoted on volume." />
              <PricingNote text="Fragile fee applies to electronics." />
              <PricingNote text="Times exclude public holidays." />
              <PricingNote text="Insurance included up to K1,000." />
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

function PricingNote({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-4 text-[15px] font-medium text-[#86868b]">
      <div className="w-1.5 h-1.5 bg-[#0071e3] rounded-full mt-2 shrink-0" />
      <span>{text}</span>
    </li>
  );
}
