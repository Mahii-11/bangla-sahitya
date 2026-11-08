import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  X,
  Home,
  BookOpen,
  Calendar,
  FileText,
  HeartHandshake,
  Heart,
  Mail,
  Sparkles,
  Info
} from 'lucide-react';
import { NAV_LINKS } from '../data/content';
import { getSettings } from '../services/api';
import HeaderSkeleton from '../loader/HeaderSkeleton';

export const Header = ({ onJoinClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settings, setSettings] = useState(null);
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      const loadSettings = async () => {
        try {
          setLoading(true);
          const data = await getSettings();
          setSettings(data);
        } catch (error) {
          console.error("Error loading Settings Data", error);
        } finally {
          setLoading(false);
        }
      };
      loadSettings();
    }, []);


   if (loading) return <HeaderSkeleton />





  const getNavIcon = (to, isActive) => {
    const iconClass = `w-5 h-5 flex-shrink-0 ${isActive ? 'text-[#A02D22]' : 'text-[#13211C]/70'}`;
    switch (to) {
      case '/':
      case '/home':
        return <Home className={iconClass} />;
      case '/about':
        return <Info className={iconClass} />;
      case '/events':
        return <Calendar className={iconClass} />;
      case '/blogs':
      case '/blog':
        return <FileText className={iconClass} />;
      case '/lifestyle':
        return <Sparkles className={iconClass} />;
      case '/#sponsor':
      case '/sponsor':
        return <HeartHandshake className={iconClass} />;
      case '/#volunteer':
      case '/volunteer':
        return <Heart className={iconClass} />;
      case '/#contact':
      case '/contact':
        return <Mail className={iconClass} />;
      default:
        return <BookOpen className={iconClass} />;
    }
  };

  const primaryLinks = NAV_LINKS.slice(0, 4); 
  const secondaryLinks = NAV_LINKS.slice(4); 

  const renderMobileDrawer = () => {
    if (typeof document === 'undefined') return null;

    return createPortal(
      <AnimatePresence>
        {mobileMenuOpen && (
          /* UPDATE 1: lg:hidden -> md:hidden */
          <div className="fixed inset-0 z-[9999] md:hidden">
            {/* Dark Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Slide-In Drawer Panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 h-full w-[280px] sm:w-[320px] max-w-[85vw] bg-white shadow-2xl flex flex-col justify-between overflow-y-auto z-[10000]"
            >
              {/* Top Drawer Header Section */}
              <div>
                <div className="px-5 pt-6 pb-4 border-b border-gray-100 bg-[#FAF8F5]">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-xl font-bold font-serif-bn text-[#13211C] leading-tight">
                        বাংলা সাহিত্য উৎসব
                      </h2>
                      <p className="text-xs text-[#A02D22] font-semibold font-serif-bn mt-0.5">
                        ওয়াশিংটন ডিসি • ২০২৭
                      </p>
                    </div>
                    <button
                      id="drawer-close-btn"
                      onClick={() => setMobileMenuOpen(false)}
                      className="p-1.5 -mr-1.5 text-gray-500 hover:text-[#13211C] hover:bg-gray-200/60 rounded-full transition-colors cursor-pointer"
                      aria-label="বন্ধ করুন"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-gray-500 font-body-bn mt-2">
                    <span>মননে</span>
                    <span className="text-[#A02D22]">•</span>
                    <span>কলমে</span>
                    <span className="text-[#A02D22]">•</span>
                    <span>কলমে</span>
                    <span className="text-[#A02D22]">•</span>
                    <span>কর্মে</span>
                  </div>
                </div>

                {/* Primary Nav List */}
                <div className="px-3 py-3 space-y-1 font-serif-bn">
                  {primaryLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-4 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                          isActive
                            ? 'bg-[#A02D22]/12 text-[#A02D22] font-bold'
                            : 'text-[#13211C] hover:bg-gray-100/80 hover:text-[#A02D22]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {getNavIcon(link.to, isActive)}
                          <span className="flex-1">{link.label}</span>
                          {isActive && (
                            <div className="w-2 h-2 rounded-full bg-[#A02D22]" />
                          )}
                        </>
                      )}
                    </NavLink>
                  ))}
                </div>

                {/* Category Divider & Labels Section */}
                <div className="my-1 border-t border-gray-100" />
                <div className="px-6 pt-3 pb-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 font-sans">
                    অন্যান্য কার্যক্রম
                  </span>
                </div>

                <div className="px-3 py-1 space-y-1 font-serif-bn">
                  {secondaryLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-4 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                          isActive
                            ? 'bg-[#A02D22]/12 text-[#A02D22] font-bold'
                            : 'text-[#13211C] hover:bg-gray-100/80 hover:text-[#A02D22]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {getNavIcon(link.to, isActive)}
                          <span className="flex-1">{link.label}</span>
                        </>
                      )}
                    </NavLink>
                  ))}
                </div>
              </div>

              {/* Drawer Bottom Section */}
              <div className="p-4 border-t border-gray-100 bg-[#FAF8F5]/80 space-y-3">
                <button
                  id="drawer-bottom-join-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onJoinClick();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#A02D22] hover:bg-[#8B2319] active:bg-[#741C14] text-white py-2.5 rounded-lg font-serif-bn font-semibold text-sm shadow-xs transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>উৎসবে যোগ দিন</span>
                </button>
                <p className="text-center text-[10.5px] text-gray-400 font-body-bn">
                  ১৮-২০ মে, ২০২৭ • ওয়াশিংটন ডিসি
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>,
      document.body
    );
  };

  
   return (
    <header className="sticky top-0 z-40 bg-[#FDF9F0] backdrop-blur-md border-b border-[#13211C]/5 shadow-xs">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-2">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center group cursor-pointer flex-shrink-0" id="brand-logo-link">
            <img 
              src={settings?.logo} 
              alt="Jaipur Literature Festival Logo" 
              className="h-20 md:h-24 lg:h-32 w-auto object-contain drop-shadow-md" 
            />
          </Link>

          {/* Center: Desktop/Tablet Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1.5 md:space-x-3.5 lg:space-x-6 xl:space-x-8 text-[12px] md:text-[13px] lg:text-[15px] font-medium font-serif-bn flex-shrink min-w-0">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative py-2 transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-[#C92C23] font-bold'
                      : 'text-[#13211C] hover:text-[#C92C23]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavUnderline"
                        className="absolute -bottom-1 left-0 right-0 h-[2.5px] bg-[#C92C23] rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: CTA Action Button */}
          <div className="hidden sm:flex items-center flex-shrink-0 ml-1">
             <Link to="/sponsor">
                 <button
              id="header-join-button"
              onClick={onJoinClick}
              className="bg-[#A02D22] hover:bg-[#8B2319] active:bg-[#741C14] text-white px-2.5 md:px-3 lg:px-4 py-2 rounded-[8px] font-serif-bn font-semibold text-[11px] md:text-[12px] shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              যোগ দিন
            </button>
             </Link>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex md:hidden items-center gap-2.5">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-[#13211C] hover:bg-[#13211C]/5 rounded-md focus:outline-none cursor-pointer"
              aria-label="মেনু খুলুন"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {renderMobileDrawer()}
    </header>
  
  );
};