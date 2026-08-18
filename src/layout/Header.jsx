import { useState } from 'react';
import { createPortal } from 'react-dom';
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




export const Header = ({ onJoinClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');

  // Icons map for the drawer items matching standard mobile navigation design
  const getNavIcon = (id, isActive) => {
    const iconClass = `w-5 h-5 flex-shrink-0 ${isActive ? 'text-[#A02D22]' : 'text-[#13211C]/70'}`;
    switch (id) {
      case 'home':
        return <Home className={iconClass} />;
      case 'about':
        return <Info className={iconClass} />;
      case 'events':
        return <Calendar className={iconClass} />;
      case 'blog':
        return <FileText className={iconClass} />;
      case 'sponsor':
        return <HeartHandshake className={iconClass} />;
      case 'volunteer':
        return <Heart className={iconClass} />;
      case 'contact':
        return <Mail className={iconClass} />;
      default:
        return <BookOpen className={iconClass} />;
    }
  };

  const primaryLinks = NAV_LINKS.slice(0, 4); // Home, About, Events, Blog
  const secondaryLinks = NAV_LINKS.slice(4); // Sponsor, Volunteer, Contact

  const renderMobileDrawer = () => {
    if (typeof document === 'undefined') return null;

    return createPortal(
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[9999] lg:hidden">
            {/* Dark Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Slide-In Drawer Panel from Left */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 h-full w-[280px] sm:w-[320px] max-w-[85vw] bg-white shadow-2xl flex flex-col justify-between overflow-y-auto z-[10000]"
            >
              {/* Top Drawer Header Section with Title & Subtext */}
              <div>
                <div className="px-5 pt-6 pb-4 border-b border-gray-100 bg-[#FAF8F5]">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-xl font-bold font-serif-bn text-[#13211C] leading-tight">
                        বাংলা সাহিত্য উৎসব
                      </h2>
                      <p className="text-xs text-[#A02D22] font-semibold font-serif-bn mt-0.5">
                        ওয়াশিংটন ডিসি • ২০২৭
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

                {/* Primary Nav List (Inbox / Outbox style rounded pills) */}
                <div className="px-3 py-3 space-y-1 font-serif-bn">
                  {primaryLinks.map((link) => {
                    const isActive = activeLink === link.id;
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        id={`drawer-link-${link.id}`}
                        onClick={() => {
                          setActiveLink(link.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`flex items-center gap-4 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                          isActive
                            ? 'bg-[#A02D22]/12 text-[#A02D22] font-bold'
                            : 'text-[#13211C] hover:bg-gray-100/80 hover:text-[#A02D22]'
                        }`}
                      >
                        {getNavIcon(link.id, isActive)}
                        <span className="flex-1">{link.label}</span>
                        {isActive && (
                          <div className="w-2 h-2 rounded-full bg-[#A02D22]" />
                        )}
                      </a>
                    );
                  })}
                </div>

                {/* Category Divider & Labels Section (Like Labels / Family / Friends in screenshot) */}
                <div className="my-1 border-t border-gray-100" />
                <div className="px-6 pt-3 pb-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 font-sans">
                    অন্যান্য কার্যক্রম
                  </span>
                </div>

                <div className="px-3 py-1 space-y-1 font-serif-bn">
                  {secondaryLinks.map((link) => {
                    const isActive = activeLink === link.id;
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        id={`drawer-link-${link.id}`}
                        onClick={() => {
                          setActiveLink(link.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`flex items-center gap-4 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                          isActive
                            ? 'bg-[#A02D22]/12 text-[#A02D22] font-bold'
                            : 'text-[#13211C] hover:bg-gray-100/80 hover:text-[#A02D22]'
                        }`}
                      >
                        {getNavIcon(link.id, isActive)}
                        <span className="flex-1">{link.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Drawer Bottom Section (Settings / Account & Main Join CTA) */}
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
                  ১৮-২০ মে, ২০২৭ • ওয়াশিংটন ডিসি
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
        
          <a
            href="#home"
            className="flex items-center group cursor-pointer"
            id="brand-logo-link"
            onClick={() => setActiveLink('home')}
          >
              <img 
                src="/images/logo.png" 
                alt="Jaipur Literature Festival Logo" 
                className="h-28 sm:h-32 w-auto object-contain drop-shadow-md" 
              />
          </a>

          {/* Center: Desktop Navigation Links matching reference */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8 text-[15px] font-medium font-serif-bn">
            {NAV_LINKS.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  id={`nav-link-${link.id}`}
                  onClick={() => setActiveLink(link.id)}
                  className={`relative py-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#C92C23] font-bold'
                      : 'text-[#13211C] hover:text-[#C92C23]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavUnderline"
                      className="absolute -bottom-1 left-0 right-0 h-[2.5px] bg-[#C92C23] rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: CTA Action Button "যোগ দিন" */}
          <div className="hidden sm:flex items-center">
            <button
              id="header-join-button"
              onClick={onJoinClick}
              className="bg-[#A02D22] hover:bg-[#8B2319] active:bg-[#741C14] text-white px-6 py-2.5 rounded-[8px] font-serif-bn font-semibold text-[15px] shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
            >
              যোগ দিন
            </button>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex lg:hidden items-center gap-2.5">
            <button
              id="mobile-join-button"
              onClick={onJoinClick}
              className="sm:hidden bg-[#A02D22] text-white text-xs px-3.5 py-1.5 rounded-[6px] font-serif-bn font-semibold shadow-xs"
            >
              যোগ দিন
            </button>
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

      {/* Render Mobile Navigation Drawer directly to document.body via Portal */}
      {renderMobileDrawer()}
    </header>
  );
};

