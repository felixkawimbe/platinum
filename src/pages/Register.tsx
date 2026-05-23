import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Loader2, ArrowRight } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        navigate('/login');
      } else {
        setError(data.error || 'Registration failed');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Column: Visual Side */}
      <div className="hidden lg:flex w-1/2 bg-black relative overflow-hidden flex-col justify-between p-16">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1590602847861-f357a9332bbc?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80')] opacity-40 bg-cover bg-center mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-black/80" />
        
        <div className="relative z-10">
          <Link to="/" className="text-2xl font-bold tracking-tight text-white italic">
            Logi<span className="text-[#0071e3]">Flow</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-md">
          <h2 className="text-5xl font-semibold text-white tracking-tight leading-[1.1] mb-6">
            Scale your supply chain today.
          </h2>
          <p className="text-white/60 font-medium text-lg leading-relaxed">
            Join the elite network of Zambian businesses leveraging Platinum Courier Services for optimized dispatching and tracking.
          </p>
        </div>

        <div className="relative z-10 flex items-center space-x-6">
           <div className="flex bg-white/5 backdrop-blur-xl p-4 rounded-apple-sm border border-white/10">
             <div className="flex -space-x-2 mr-4">
               {[5, 6, 7].map(i => (
                 <div key={i} className="w-8 h-8 rounded-full border-2 border-white/20 bg-gray-800 overflow-hidden">
                   <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                 </div>
               ))}
             </div>
             <p className="text-white/80 font-medium text-[11px] leading-snug">Trusted by top<br/>local exporters</p>
           </div>
        </div>
      </div>

      {/* Right Column: Auth Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white relative">
        <div className="max-w-md w-full">
          <div className="lg:hidden text-center mb-12">
            <h1 className="text-2xl font-bold tracking-tight text-black italic">
              Logi<span className="text-[#0071e3]">Flow</span>
            </h1>
          </div>

          <div className="mb-10 text-center lg:text-left">
            <h1 className="text-3xl font-semibold text-[#1d1d1f] mb-1 tracking-tight">Create your account</h1>
            <p className="text-[#86868b] font-medium text-[17px]">Join the logistics network.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-4 bg-[#ff3b30]/5 rounded-apple-sm text-[#ff3b30] text-[15px] font-medium flex items-center">
                <Lock className="h-4 w-4 mr-3" />
                {error}
              </div>
            )}
            
            <div className="space-y-5">
              <div className="group">
                <label className="block text-[12px] font-semibold text-[#86868b] mb-1.5 ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#86868b] group-focus-within:text-black transition-colors" />
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-[#f5f5f7] border-2 border-transparent focus:border-[#0071e3]/20 focus:bg-white rounded-apple-sm focus:outline-none font-medium transition-all text-[#1d1d1f] placeholder:text-[#86868b]/50"
                    placeholder="Mwansa Kapwepwe"
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-[12px] font-semibold text-[#86868b] mb-1.5 ml-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#86868b] group-focus-within:text-black transition-colors" />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-[#f5f5f7] border-2 border-transparent focus:border-[#0071e3]/20 focus:bg-white rounded-apple-sm focus:outline-none font-medium transition-all text-[#1d1d1f] placeholder:text-[#86868b]/50"
                    placeholder="name@business.zm"
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-[12px] font-semibold text-[#86868b] mb-1.5 ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#86868b] group-focus-within:text-black transition-colors" />
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-[#f5f5f7] border-2 border-transparent focus:border-[#0071e3]/20 focus:bg-white rounded-apple-sm focus:outline-none font-medium transition-all text-[#1d1d1f] placeholder:text-[#86868b]/50"
                    placeholder="Min. 8 characters"
                  />
                </div>
              </div>
            </div>

            <div className="py-2">
              <label className="flex items-start cursor-pointer">
                <input type="checkbox" required className="mt-1 w-5 h-5 rounded-md border-gray-200 text-[#0071e3] focus:ring-[#0071e3]/10" />
                <span className="ml-3 text-[13px] font-medium text-[#86868b] leading-relaxed">
                  I agree to the <span className="text-[#0066cc] hover:underline cursor-pointer">Terms of Service</span> and <span className="text-[#0066cc] hover:underline cursor-pointer">Data Protection Policy</span>.
                </span>
              </label>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-[#0071e3] hover:bg-[#0071e3]/90 text-white font-semibold py-4 rounded-full transition-all shadow-apple active:scale-98 flex items-center justify-center text-[17px] group"
            >
              {isLoading ? <Loader2 className="animate-spin h-5 w-5" /> : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
                </>
              )}
            </button>
          </form>
          
          <div className="mt-10 text-center pt-8 border-t border-[#d2d2d7]/30">
            <p className="text-[#86868b] font-medium">
              Already in the Network? <Link to="/login" className="text-[#0066cc] font-semibold ml-2 hover:underline">Sign in instead</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
