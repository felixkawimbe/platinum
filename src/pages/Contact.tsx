import React from 'react';
import { Mail, Phone, MapPin, Globe, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-white min-h-screen">
      <section className="pt-32 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-[#1d1d1f] mb-8">Get in touch.</h1>
          <p className="text-xl text-[#86868b] max-w-2xl mx-auto font-medium leading-relaxed">
            Whether you're moving a single parcel or managing a global fleet, we're here to help.
          </p>
        </div>
      </section>

      <section className="py-20 max-w-6xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-12">
            <h2 className="text-3xl font-semibold text-[#1d1d1f] tracking-tight">Main Hub</h2>
            <div className="space-y-8">
              <ContactItem icon={<MapPin className="h-5 w-5" />} title="Address" value="Platinum Courier Hub, 12 Tech Blvd, Lusaka, ZM" />
              <ContactItem icon={<Phone className="h-5 w-5" />} title="Phone" value="+260 97 000 0000" />
              <ContactItem icon={<Mail className="h-5 w-5" />} title="Email" value="hello@platinumcourier.com" />
            </div>
          </div>

          <div className="bg-[#f5f5f7] p-8 sm:p-12 rounded-[2.5rem] border border-[#d2d2d7]/30 shadow-apple flex flex-col">
            <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-10">Direct Message</h3>
            <form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input placeholder="Name" className="bg-white border border-[#d2d2d7]/30 focus:border-[#0071e3] p-4 rounded-apple-sm w-full font-medium focus:outline-none transition-all" />
                <input placeholder="Email" className="bg-white border border-[#d2d2d7]/30 focus:border-[#0071e3] p-4 rounded-apple-sm w-full font-medium focus:outline-none transition-all" />
              </div>
              <input placeholder="Subject" className="bg-white border border-[#d2d2d7]/30 focus:border-[#0071e3] p-4 rounded-apple-sm w-full font-medium focus:outline-none transition-all" />
              <textarea placeholder="How can we help?" rows={4} className="bg-white border border-[#d2d2d7]/30 focus:border-[#0071e3] p-4 rounded-apple-sm w-full font-medium focus:outline-none transition-all"></textarea>
              <button type="button" className="w-full bg-[#0071e3] text-white font-semibold py-4 rounded-full transition-all active:scale-95 shadow-apple mt-4">Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactItem({ icon, title, value }: { icon: React.ReactNode, title: string, value: string }) {
  return (
    <div className="flex items-start space-x-5">
      <div className="p-4 bg-[#f5f5f7] rounded-apple-sm text-[#1d1d1f] shadow-sm">{icon}</div>
      <div>
        <p className="text-[11px] font-bold text-[#86868b] uppercase tracking-widest mb-1">{title}</p>
        <p className="text-[17px] font-semibold text-[#1d1d1f]">{value}</p>
      </div>
    </div>
  );
}
