import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, Shield, Truck, Clock, Globe, ArrowRight, Package, Calculator, MapPin, CheckCircle2, ChevronRight, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import PriceCalculator from '../components/PriceCalculator';
import { useLanguage } from '../contexts/LanguageContext';

export default function Home() {
  const { t } = useLanguage();
  const [trackingNumber, setTrackingNumber] = useState('');
  const navigate = useNavigate();

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) navigate(`/track/${trackingNumber.trim()}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-white">
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-6xl md:text-[88px] font-semibold tracking-tight text-[#1d1d1f] mb-8 leading-[1.05]">
              {t('hero.title')}
            </h1>
            
            <p className="text-xl md:text-2xl text-[#86868b] font-medium max-w-2xl mx-auto mb-12">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20">
              <Link to="/register" className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-10 py-4 rounded-full text-lg font-semibold transition-all active:scale-95 shadow-apple">
                {t('nav.join')}
              </Link>
              <Link to="/services" className="text-[#0071e3] hover:underline text-lg font-semibold inline-flex items-center group">
                {t('hero.secondary')} <ChevronRight className="h-5 w-5 ml-1 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="max-w-xl mx-auto">
              <p className="text-[14px] font-bold text-[#86868b] uppercase tracking-widest mb-4">Enter Tracking Number</p>
              <form onSubmit={handleTrack} className="flex p-1.5 bg-[#f5f5f7] rounded-full group transition-all duration-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-[#0071e3]/10 border border-transparent focus-within:border-[#d2d2d7]/50">
                <input 
                  type="text" 
                  placeholder={t('track.placeholder')}
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="flex-1 py-4 px-8 bg-transparent text-[#1d1d1f] text-[17px] font-medium focus:outline-none placeholder:text-[#86868b]"
                />
                <button 
                  type="submit" 
                  className="bg-[#1d1d1f] hover:bg-[#0071e3] text-white p-4 rounded-full transition-all active:scale-95 shadow-lg"
                >
                  <ArrowRight className="h-6 w-6" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Calculator Visual */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto px-6 mt-32"
        >
          <PriceCalculator />
        </motion.div>
      </section>

      {/* Benefits Section */}
      <section className="py-32 bg-[#f5f5f7]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <motion.div 
              whileHover={{ y: -5 }}
              className="space-y-6 group"
            >
              <div className="h-16 w-16 bg-white rounded-3xl flex items-center justify-center shadow-sm group-hover:shadow-apple transition-all duration-300">
                <Globe className="h-8 w-8 text-[#0071e3]" />
              </div>
              <h3 className="text-2xl font-semibold text-[#1d1d1f]">Nationwide Reach</h3>
              <p className="text-[17px] text-[#86868b] font-medium leading-relaxed">From Lusaka to Nakonde, we cover every corner with dedicated local routes.</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="space-y-6 group"
            >
              <div className="h-16 w-16 bg-white rounded-3xl flex items-center justify-center shadow-sm group-hover:shadow-apple transition-all duration-300">
                <Shield className="h-8 w-8 text-[#0071e3]" />
              </div>
              <h3 className="text-2xl font-semibold text-[#1d1d1f]">Secured Cargo</h3>
              <p className="text-[17px] text-[#86868b] font-medium leading-relaxed">Advanced tracking and comprehensive insurance for peace of mind.</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="space-y-6 group"
            >
              <div className="h-16 w-16 bg-white rounded-3xl flex items-center justify-center shadow-sm group-hover:shadow-apple transition-all duration-300">
                <Clock className="h-8 w-8 text-[#0071e3]" />
              </div>
              <h3 className="text-2xl font-semibold text-[#1d1d1f]">Express Speed</h3>
              <p className="text-[17px] text-[#86868b] font-medium leading-relaxed">Overnight deliveries between major capitals ensuring you never stop.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-40 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-[64px] font-semibold tracking-tight text-[#1d1d1f] mb-12 leading-[1.1]">
            Move with precision.
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="https://wa.me/260970000000" 
              target="_blank"
              rel="noreferrer"
              className="bg-[#1d1d1f] text-white px-12 py-5 rounded-full text-lg font-semibold transition-all active:scale-95 shadow-xl hover:bg-[#0071e3]"
            >
              Book via WhatsApp
            </a>
            <Link 
              to="/register" 
              className="text-[#0071e3] hover:underline text-lg font-semibold inline-flex items-center group"
            >
              Register account <ChevronRight className="h-5 w-5 ml-1 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
