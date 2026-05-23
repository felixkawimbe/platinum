import React from 'react';
import { Truck, Ship, Plane, Warehouse, ShieldAlert, BadgeCheck, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-[80px] font-semibold tracking-tight text-[#1d1d1f] mb-8 leading-[1.1]">
            Global logistics <br className="hidden md:block" /> for a local economy.
          </h1>
          <p className="text-xl md:text-2xl text-[#86868b] max-w-3xl mx-auto font-medium leading-relaxed">
            From overnight documents to industrial heavy-lifting, Platinum Courier Services provides the operational backbone for Southern Africa.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 px-6 bg-[#f5f5f7]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              icon={<Truck className="h-8 w-8 text-[#0071e3]" />}
              title="Road Freight"
              description="Our specialized fleet handles regional and cross-border transport with zero-delay precision."
              features={['Inter-city overnight', 'Bulk transport', 'Temperature control']}
            />
            <ServiceCard 
              icon={<Plane className="h-8 w-8 text-[#0071e3]" />}
              title="Air Express"
              description="Global air connectivity for time-sensitive cargo, reaching major hubs in record time."
              features={['Next-flight-out', 'Customs clearance', 'Global tracking']}
            />
            <ServiceCard 
              icon={<ShieldAlert className="h-8 w-8 text-[#0071e3]" />}
              title="Secured Transit"
              description="High-value and sensitive cargo protected by specialized surveillance and armored transport."
              features={['24/7 Monitoring', 'Armed escort', 'Full insurance']}
            />
            <ServiceCard 
              icon={<Warehouse className="h-8 w-8 text-[#0071e3]" />}
              title="Smart Warehousing"
              description="Strategic storage hubs equipped with automated inventory management and fulfillment."
              features={['Inventory sync', 'Cold storage', 'Distribution']}
            />
            <ServiceCard 
              icon={<BadgeCheck className="h-8 w-8 text-[#0071e3]" />}
              title="Trade Advisory"
              description="Expert navigational support for regulatory compliance and international shipping laws."
              features={['ZRA Documentation', 'Import/Export', 'Audit logs']}
            />
            <ServiceCard 
              icon={<Globe className="h-8 w-8 text-[#0071e3]" />}
              title="Port Logistics"
              description="Seamless corridor mapping for sea-to-road transitions through regional gateways."
              features={['Container handling', 'Bulk breaking', 'Final mile']}
            />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-40 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f]">Ready to move?</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/register" className="bg-[#0071e3] text-white px-10 py-4 rounded-full text-lg font-semibold shadow-apple hover:bg-[#0077ed] transition-all active:scale-95">
              Open Account
            </Link>
            <a href="https://wa.me/260970000000" className="text-[#0071e3] font-semibold text-lg hover:underline">
              Speak to an expert &rarr;
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon, title, description, features }: { icon: React.ReactNode, title: string, description: string, features: string[] }) {
  return (
    <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-[#d2d2d7]/30 hover:shadow-apple transition-all group">
      <div className="w-16 h-16 bg-[#f5f5f7] rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-4">{title}</h3>
      <p className="text-[17px] text-[#86868b] font-medium leading-relaxed mb-8">{description}</p>
      <ul className="space-y-3">
        {features.map((f, i) => (
          <li key={i} className="flex items-center text-[14px] font-semibold text-[#1d1d1f]">
            <div className="w-1 h-1 bg-[#0071e3] rounded-full mr-3" />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
