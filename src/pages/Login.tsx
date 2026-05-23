import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { motion } from 'motion/react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        login(data.token, data.user);
        navigate(data.user.role === 'admin' ? '/admin' : '/dashboard');
      } else {
        setError(data.error || 'Login failed');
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
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80')] opacity-40 bg-cover bg-center mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-black/80" />
        
        <div className="relative z-10">
          <Link to="/" className="text-2xl font-bold tracking-tight text-white italic">
            Logi<span className="text-[#0071e3]">Flow</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-md">
          <h2 className="text-5xl font-semibold text-white tracking-tight leading-[1.1] mb-6">
            The standard of Zambian logistics.
          </h2>
          <p className="text-white/60 font-medium text-lg leading-relaxed">
            Real-time tracking, secure handling, and nationwide coverage for every parcel.
          </p>
        </div>

        <div className="relative z-10 flex items-center space-x-6">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="w-9 h-9 rounded-full border-2 border-white/20 bg-gray-800 overflow-hidden">
                <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
          <p className="text-white/40 text-[11px] font-semibold uppercase tracking-widest">+ 5,000 Verified Users</p>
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
            <h1 className="text-3xl font-semibold text-[#1d1d1f] mb-1 tracking-tight">Sign in to proceed</h1>
            <p className="text-[#86868b] font-medium text-[17px]">Please authenticate to continue.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-[#ff3b30]/5 rounded-apple-sm text-[#ff3b30] text-[15px] font-medium flex items-center"
              >
                <div className="bg-[#ff3b30] text-white rounded-full p-1 mr-3 flex-shrink-0">
                  <Lock className="h-3 w-3" />
                </div>
                {error}
              </motion.div>
            )}
            
            <div className="space-y-5">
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
                    placeholder="name@company.zm"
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
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between py-2">
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="w-5 h-5 rounded-md border-gray-200 text-[#0071e3] focus:ring-[#0071e3]/10" />
                <span className="ml-3 text-[14px] font-medium text-[#424245]">Remember me</span>
              </label>
              <button type="button" className="text-[14px] font-semibold text-[#0066cc] hover:underline">Forgot password?</button>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-[#0071e3] hover:bg-[#0071e3]/90 text-white font-semibold py-4 rounded-full transition-all shadow-apple active:scale-98 flex items-center justify-center text-[17px] group"
            >
              {isLoading ? <Loader2 className="animate-spin h-5 w-5" /> : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
                </>
              )}
            </button>
          </form>
          
          <div className="mt-12 text-center pt-8 border-t border-[#d2d2d7]/30">
            <p className="text-[#86868b] font-medium">
              New to the Network? <Link to="/register" className="text-[#0066cc] font-semibold ml-2 hover:underline">Create an account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
