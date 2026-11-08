import { useEffect, useState } from 'react';
import { 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaPhoneAlt, 
  FaGlobe,
  FaPaperPlane,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTwitter
} from 'react-icons/fa';

import { getSettings, getSocials } from '../services/api';
import FooterSkeleton from '../loader/FooterSkeleton';

const socialIconMap = {
  facebook: {
    icon: FaFacebookF,
    bgClass: "bg-[#3b5998]",
  },
  instagram: {
    icon: FaInstagram,
    bgClass: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]",
  },
  youtube: {
    icon: FaYoutube,
    bgClass: "bg-[#FF0000]",
  },
  twitter: {
    icon: FaTwitter,
    bgClass: "bg-[#1DA1F2]",
  }
};

const Footer = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [socials, setSocials] = useState([]);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true);
        const [data, res] = await Promise.all([
          getSettings().catch(() => null),
          getSocials().catch(() => [])
        ]);
        
        console.log("API Data received:", { data, res });
        setSettings(data);
        setSocials(Array.isArray(res) ? res : []); // নিশ্চিত করা হলো যেন socials সবসময় অ্যারে হয়
      } catch (error) {
        console.error("Error loading Settings Data", error);
      } finally {
        setLoading(false);
      }
    };
    loadSettings();
  }, []);

  if (loading) return <FooterSkeleton />;

  return (
    <footer className="bg-[#072415] text-gray-200 text-sm font-sans pt-12 pb-6 px-4 md:px-8 lg:px-12 relative overflow-hidden">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto">
        
        {/* Main Grid Section (5 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-0 items-start mb-10">
          
          {/* Column 1: Logo, Description & Social Links */}
          <div className="flex flex-col space-y-4 lg:pr-6">
            <div className="h-16 w-auto flex items-center">
              <img loading="lazy" decoding="async" 
                src={settings?.logo || ""} 
                alt="Logo" 
                className="h-full object-contain max-w-[200px]" 
              />
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              {settings?.supporting_text || "বাংলা সাহিত্য একটি ঐতিহ্যমণ্ডিত সাংস্কৃতিক সংগঠন, যার লক্ষ্য বাংলা ভাষা, সাহিত্য ও সংস্কৃতির প্রসার ও বিকাশ।"}
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
                {Array.isArray(socials) && socials.map((item) => {
                    const iconKey = item?.icon?.toLowerCase();
                    const iconConfig = socialIconMap[iconKey];
                    
                    if (!iconConfig) return null;

                    const IconComponent = iconConfig.icon;

                    return (
                      <a
                        key={item.id || item.link}
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.icon}
                        className={`w-9 h-9 rounded-full ${iconConfig.bgClass} text-white flex items-center justify-center shadow-xs hover:opacity-90 transition-opacity`}
                      >
                        <IconComponent className="w-4 h-4" />
                      </a>
                    );
                  })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:border-l lg:border-emerald-900/60 lg:pl-8 lg:pr-6">
            <h4 className="font-semibold text-white mb-5 text-base tracking-wide">দ্রুত লিংক</h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">হোম</a></li>
              <li><a href="#" className="hover:text-white transition-colors">আমাদের সম্পর্কে</a></li>
              <li><a href="#" className="hover:text-white transition-colors">ইভেন্টসমূহ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">ব্লগ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">স্বেচ্ছাসেবক হন</a></li>
              <li><a href="#" className="hover:text-white transition-colors">স্পন্সর হন</a></li>
              <li><a href="#" className="hover:text-white transition-colors">যোগাযোগ করুন</a></li>
            </ul>
          </div>

          {/* Column 3: Events */}
          <div className="lg:border-l lg:border-emerald-900/60 lg:pl-8 lg:pr-6">
            <h4 className="font-semibold text-white mb-5 text-base tracking-wide">ইভেন্টসমূহ</h4>
            <ul className="space-y-2.5 text-xs text-gray-300 mb-6">
              <li><a href="#" className="hover:text-white transition-colors">সাহিত্য উৎসব ২০২৪</a></li>
              <li><a href="#" className="hover:text-white transition-colors">কবিতা আবৃত্তি</a></li>
              <li><a href="#" className="hover:text-white transition-colors">বই প্রকাশনা</a></li>
              <li><a href="#" className="hover:text-white transition-colors">লেখক আড্ডা</a></li>
              <li><a href="#" className="hover:text-white transition-colors">সাংস্কৃতিক অনুষ্ঠান</a></li>
              <li><a href="#" className="hover:text-white transition-colors">অনলাইন কার্যক্রম</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="lg:border-l lg:border-emerald-900/60 lg:pl-8 flex flex-col justify-between">
             <h4 className="font-semibold text-white mb-3 text-base tracking-wide pt-2">যোগাযোগ</h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li className="flex items-center gap-2.5">
                <FaMapMarkerAlt className="text-gray-400 shrink-0" /> <span>{settings?.address || ""}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FaEnvelope className="text-gray-400 shrink-0" /> <span>{settings?.email || ""}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FaPhoneAlt className="text-gray-400 shrink-0" /> <span>{settings?.phone || ""}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FaGlobe className="text-gray-400 shrink-0" /> <span>{settings?.website || ""}</span>
              </li>
            </ul>
          </div>

          {/* Column 5: Newsletter */}
          <div className="lg:border-l lg:border-emerald-900/60 lg:pl-8 flex flex-col justify-between">
            <div>
              <h4 className="font-semibold text-white mb-4 text-base tracking-wide">নিউজলেটার</h4>
              <p className="text-xs text-gray-300 leading-relaxed mb-6">
                নতুন লেখা ও আয়োজনের খবর পেতে আমাদের নিউজলেটারে সাবস্ক্রাইব করুন।
              </p>
              
              {/* Input & Subscribe Button */}
              <div className="relative flex items-center w-full">
                <input
                  type="email"
                  placeholder="আপনার ইমেইল দিন"
                  className="w-full bg-[#051a0f] border border-emerald-800/80 rounded-md py-2.5 pl-3 pr-12 text-xs text-white placeholder-gray-400 outline-none focus:border-emerald-600 transition-colors"
                />
                <button 
                  type="button" 
                  aria-label="Subscribe"
                  className="absolute right-1 top-1 bottom-1 bg-[#b30000] hover:bg-red-700 text-white px-3.5 rounded flex items-center justify-center transition-colors"
                >
                  <FaPaperPlane className="text-xs" />
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Divider & Text */}
        <div className="border-t border-emerald-900/40 pt-6 mt-4 text-center text-xs text-gray-400">
          {settings?.copyright || "© ২০২৪ বাংলা সাহিত্য। সর্বস্বত্ব সংরক্ষিত।"}
        </div>

      </div>
    </footer>
  );
};

export default Footer;