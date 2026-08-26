import { useState } from 'react';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { NAV_LINKS } from '../data/content';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  return (
    <header className="sticky top-0 z-50 bg-[#c81e1e] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-[75px]">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center relative h-full">
            <a href="#" className="absolute top-2 left-0 z-10 transition-transform hover:scale-105">
              <img 
                src="/images/logo.png" 
                alt="Jaipur Literature Festival Logo" 
                className="h-28 sm:h-32 w-auto object-contain drop-shadow-md" 
              />
            </a>
            <div className="w-20 sm:w-28"></div>
          </div>

          {/* Center Navigation - sm:flex ব্যবহার করা হয়েছে যাতে 640px থেকেই মেনু দেখায় */}
          <nav className="hidden sm:flex items-center space-x-2 md:space-x-4 lg:space-x-7 text-[13px] md:text-[15px] font-medium text-white/90">
            {NAV_LINKS.map((item) => (
              <div
                key={item.label}
                className="relative group py-6"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => item.hasDropdown && setActiveDropdown(null)}
              >
                <a
                  href={item.href}
                  className="flex items-center space-x-1 hover:text-pink-300 transition-colors whitespace-nowrap"
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <ChevronDown className="w-4 h-4 opacity-80 group-hover:rotate-180 transition-transform duration-200" />
                  )}
                </a>

                {/* Dropdown Menu */}
                {item.hasDropdown && activeDropdown === item.label && item.children && (
                  <div className="absolute left-0 top-full -mt-2 w-52 rounded-md shadow-xl bg-white text-gray-900 border border-gray-100 z-50 overflow-hidden">
                    <div className="py-2">
                      {item.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm font-medium hover:bg-purple-50 hover:text-[#2D0A4E] transition-colors"
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Action Button */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <a
              href="#register"
              className="inline-flex items-center space-x-1 sm:space-x-2 px-3 sm:px-6 py-2 sm:py-2.5 rounded-lg bg-[#FDF9F0] hover:bg-slate-100 text-red-600 font-serif font-bold text-xs sm:text-sm tracking-wide shadow-md transition-all transform hover:scale-105 whitespace-nowrap"
            >
              <span>নিবন্ধন করুন</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </a>

            {/* Mobile menu toggle - sm:hidden দেওয়া হয়েছে */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden p-2 rounded-md text-white hover:text-pink-300 focus:outline-none"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#240741] border-t border-purple-900 px-4 pt-4 pb-6 space-y-3">
          {NAV_LINKS.map((item) => (
            <div key={item.label}>
              <a
                href={item.href}
                className="block py-2 text-base font-medium text-white hover:text-pink-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
              {item.children && (
                <div className="pl-4 space-y-1 border-l-2 border-purple-800 my-1">
                  {item.children.map((child) => (
                    <a
                      key={child.label}
                      href={child.href}
                      className="block py-1.5 text-sm text-purple-200 hover:text-white"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
};