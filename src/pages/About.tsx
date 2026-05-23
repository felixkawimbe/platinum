import React from 'react';
import { Shield, FastForward, Users, Globe } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="bg-white min-h-screen">
      <section className="pt-32 pb-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-[#1d1d1f] mb-8">
              Moving the world, <br />one hub at a time.
            </h1>
            <p className="text-xl md:text-2xl text-[#86868b] max-w-3xl mx-auto font-medium leading-relaxed">
              Platinum Courier Services was founded in 2026 to bridge the gap between physical cargo and digital intelligence. We're building the operating system for modern commerce.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-semibold text-[#1d1d1f] tracking-tight">Our Mission</h2>
            <p className="text-[#86868b] text-lg leading-relaxed font-medium">
              We don't just deliver parcels; we deliver possibilities. Our mission is to democratize sophisticated logistics technology, making the same tools used by fortune 500 companies available to everyone, from small entrepreneurs to major manufacturers.
            </p>
            <div className="grid grid-cols-2 gap-12 pt-4">
              <div className="space-y-2">
                <p className="text-5xl font-semibold text-[#1d1d1f]">24h</p>
                <p className="text-[11px] font-bold text-[#86868b] uppercase tracking-widest">Max Dispatch Cycle</p>
              </div>
              <div className="space-y-2">
                <p className="text-5xl font-semibold text-[#0071e3]">0%</p>
                <p className="text-[11px] font-bold text-[#86868b] uppercase tracking-widest">Emission Goal 2030</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <AboutFeature icon={<Shield className="h-6 w-6" />} text="Secure Handling" />
            <AboutFeature icon={<FastForward className="h-6 w-6" />} text="Rapid Transit" />
            <AboutFeature icon={<Users className="h-6 w-6" />} text="Human Approach" />
            <AboutFeature icon={<Globe className="h-6 w-6" />} text="Global Network" />
          </div>
        </div>
      </section>
    </div>
  );
}

function AboutFeature({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <div className="bg-[#f5f5f7] p-10 rounded-apple flex flex-col items-center text-center transition-all hover:bg-white hover:shadow-apple border border-transparent hover:border-[#d2d2d7]/30">
      <div className="text-[#1d1d1f] mb-6">{icon}</div>
      <p className="font-semibold text-[15px] text-[#1d1d1f]">{text}</p>
    </div>
  );
}
