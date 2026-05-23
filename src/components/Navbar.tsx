import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Package, User, LogOut, Menu, X, Shield, Truck, Globe, Languages, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { lang, setLang, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { name: t('nav.services'), path: '/services' },
    { name: t('nav.pricing'), path: '/pricing' }
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-xl sticky top-0 z-50 border-b border-[#d2d2d7]/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between h-14">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group active:scale-95 transition-transform">
              <Logo size="md" />
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-2">
            <div className="flex items-center space-x-1 px-4">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link 
                    key={link.path}
                    to={link.path} 
                    className="relative px-4 py-2 group overflow-hidden rounded-full"
                  >
                    <motion.span 
                      className={`relative z-10 text-[12px] font-semibold transition-colors duration-300 ${
                        isActive ? 'text-[#0071e3]' : 'text-[#1d1d1f] group-hover:text-[#0071e3]'
                      }`}
                    >
                      {link.name}
                    </motion.span>
                    {isActive && (
                      <motion.div 
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-[#0071e3]/5 rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {isActive && (
                      <motion.div 
                        layoutId="nav-underline"
                        className="absolute bottom-1 left-4 right-4 h-0.5 bg-[#0071e3] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <motion.div 
                      className="absolute inset-0 bg-[#0071e3]/0 group-hover:bg-[#0071e3]/5 transition-colors"
                      initial={false}
                    />
                  </Link>
                );
              })}
              
              {user && (user.role === 'admin' || user.role === 'manager' || user.role === 'branch_manager' || user.role === 'driver') && (
                <Link 
                  to="/network-map" 
                  className="relative px-4 py-2 group rounded-full"
                >
                  <motion.div className={`relative z-10 flex items-center gap-1.5 text-[12px] font-semibold transition-colors duration-300 ${
                    location.pathname === '/network-map' ? 'text-[#0071e3]' : 'text-[#1d1d1f] group-hover:text-[#0071e3]'
                  }`}>
                    <Globe size={13} className={location.pathname === '/network-map' ? 'animate-pulse' : ''} />
                    Live Map
                  </motion.div>
                  {location.pathname === '/network-map' && (
                    <motion.div 
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-[#0071e3]/5 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {location.pathname === '/network-map' && (
                    <motion.div 
                      layoutId="nav-underline"
                      className="absolute bottom-1 left-4 right-4 h-0.5 bg-[#0071e3] rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <motion.div 
                    className="absolute inset-0 bg-[#0071e3]/0 group-hover:bg-[#0071e3]/5 transition-colors"
                    initial={false}
                  />
                </Link>
              )}

              {user && (user.role === 'admin' || user.role === 'manager' || user.role === 'branch_manager') && (
                <Link 
                  to="/admin/fleet" 
                  className="relative px-4 py-2 group rounded-full"
                >
                  <motion.div className={`relative z-10 flex items-center gap-1.5 text-[12px] font-semibold transition-colors duration-300 ${
                    location.pathname === '/admin/fleet' ? 'text-[#0071e3]' : 'text-[#1d1d1f] group-hover:text-[#0071e3]'
                  }`}>
                    <Truck size={13} />
                    Fleet
                  </motion.div>
                  {location.pathname === '/admin/fleet' && (
                    <motion.div 
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-[#0071e3]/5 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {location.pathname === '/admin/fleet' && (
                    <motion.div 
                      layoutId="nav-underline"
                      className="absolute bottom-1 left-4 right-4 h-0.5 bg-[#0071e3] rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <motion.div 
                    className="absolute inset-0 bg-[#0071e3]/0 group-hover:bg-[#0071e3]/5 transition-colors"
                    initial={false}
                  />
                </Link>
              )}
            </div>
            
            {user ? (
              <div className="flex items-center space-x-4 border-l border-[#d2d2d7]/50 pl-8 ml-2">
                <Link 
                  to={user.role === 'admin' ? '/admin' : '/dashboard'} 
                  className="text-[12px] font-semibold text-[#1d1d1f] hover:text-[#0071e3] transition-colors flex items-center gap-2 group active:scale-95"
                >
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className="w-7 h-7 rounded-full bg-[#f5f5f7] flex items-center justify-center text-[11px] font-bold group-hover:bg-[#0071e3] group-hover:text-white transition-all shadow-sm"
                  >
                    {user.name.charAt(0)}
                  </motion.div>
                  <span className="hidden lg:inline">{user.name.split(' ')[0]}</span>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="p-2.5 text-[#86868b] hover:text-[#ff3b30] hover:bg-[#ff3b30]/10 rounded-full transition-all active:scale-90"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="relative px-5 py-2 group rounded-full overflow-hidden"
              >
                <span className={`relative z-10 text-[12px] font-semibold transition-colors duration-300 ${
                  location.pathname === '/login' ? 'text-[#0071e3]' : 'text-[#1d1d1f] group-hover:text-[#0071e3]'
                }`}>
                  {t('nav.signin')}
                </span>
                {location.pathname === '/login' && (
                  <motion.div 
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-[#0071e3]/5 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {location.pathname === '/login' && (
                  <motion.div 
                    layoutId="nav-underline"
                    className="absolute bottom-1 left-4 right-4 h-0.5 bg-[#0071e3] rounded-full"
                  />
                )}
                <motion.div 
                  className="absolute inset-0 bg-[#0071e3]/0 group-hover:bg-[#0071e3]/5 transition-colors"
                />
              </Link>
            )}
            
            <div className="relative group ml-2">
              <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#f5f5f7] text-[10px] font-bold text-[#1d1d1f] hover:bg-[#e8e8ed] transition-all uppercase tracking-widest active:scale-95">
                <Languages size={13} />
                {lang}
              </button>
              <div className="absolute top-full right-0 mt-2 w-36 bg-white rounded-apple-sm opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all transform origin-top-right scale-95 group-hover:scale-100 py-2 shadow-apple border border-[#d2d2d7]/30">
                {(['en', 'bemba', 'nyanja'] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`w-full text-left px-4 py-2 text-[12px] font-medium transition-colors ${lang === l ? 'text-[#0071e3] bg-[#f5f5f7]' : 'text-[#1d1d1f] hover:bg-[#f5f5f7]'}`}
                  >
                    {l === 'en' ? 'English' : l === 'bemba' ? 'Bemba' : 'Nyanja'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#1d1d1f] p-2 hover:bg-[#f5f5f7] rounded-full transition-all active:scale-95">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 top-14 bg-white z-40"
          >
            <div className="flex flex-col p-8 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link 
                    to={link.path} 
                    onClick={() => setIsOpen(false)} 
                    className="flex justify-between items-center py-6 border-b border-[#d2d2d7]/20 group"
                  >
                    <span className="text-[32px] font-semibold text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors">{link.name}</span>
                    <ChevronRight className="text-[#d2d2d7] group-hover:text-[#0071e3] transition-all" />
                  </Link>
                </motion.div>
              ))}

              {user && (user.role === 'admin' || user.role === 'manager' || user.role === 'branch_manager') && (
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <Link 
                    to="/admin/fleet" 
                    onClick={() => setIsOpen(false)} 
                    className="flex justify-between items-center py-6 border-b border-[#d2d2d7]/20 group"
                  >
                    <div className="flex items-center gap-4">
                      <Truck size={24} className="text-[#86868b] group-hover:text-[#0071e3] transition-colors" />
                      <span className="text-[32px] font-semibold text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors">Fleet</span>
                    </div>
                    <ChevronRight className="text-[#d2d2d7] group-hover:text-[#0071e3] transition-all" />
                  </Link>
                </motion.div>
              )}

              <div className="pt-10 flex flex-col space-y-8">
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center justify-between"
                >
                  <span className="text-[12px] font-bold text-[#86868b] uppercase tracking-widest">Language</span>
                  <div className="flex gap-4">
                    {(['en', 'bemba', 'nyanja'] as const).map((l) => (
                      <button 
                        key={l} 
                        onClick={() => setLang(l)}
                        className={`text-[14px] font-bold px-3 py-1 rounded-full transition-all ${
                          lang === l ? 'bg-[#0071e3] text-white shadow-sm' : 'text-[#86868b]'
                        }`}
                      >
                        {l.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </motion.div>

                {user ? (
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-col space-y-4"
                  >
                    <Link 
                      to={user.role === 'admin' ? '/admin' : '/dashboard'} 
                      onClick={() => setIsOpen(false)}
                      className="w-full py-5 rounded-[1.5rem] bg-[#1d1d1f] text-white font-bold text-center text-[17px] active:scale-95 shadow-xl transition-all"
                    >
                      {t('nav.dashboard')}
                    </Link>
                    <button 
                      onClick={() => { handleLogout(); setIsOpen(false); }} 
                      className="w-full py-4 text-[#ff3b30] font-bold text-[15px] hover:bg-[#ff3b30]/5 rounded-xl transition-all"
                    >
                      Sign Out
                    </button>
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="grid grid-cols-1 gap-4"
                  >
                    <Link to="/register" onClick={() => setIsOpen(false)} className="py-5 rounded-[1.5rem] bg-[#0071e3] font-bold text-[17px] text-white text-center shadow-apple active:scale-95 transition-all">{t('nav.join')}</Link>
                    <Link to="/login" onClick={() => setIsOpen(false)} className="py-4 font-bold text-[15px] text-[#1d1d1f] text-center active:scale-95 transition-all">{t('nav.signin')}</Link>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

