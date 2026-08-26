import { useEffect, useState } from 'react';
import { 
  FaFacebookF, 
  FaInstagram, 
  FaYoutube, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaPhoneAlt, 
  FaGlobe, 
  FaLock 
} from 'react-icons/fa';
import { getSettings } from '../services/api';
import FooterSkeleton from '../loader/FooterSkeleton';

const Footer = () => {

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
        setLoading(false)
      }
    }
    loadSettings()

  }, [])


 if(loading) return <FooterSkeleton />








  return (
    <footer className="bg-[#0b331e] text-gray-200 text-sm font-sans pt-10 pb-4 px-4 md:px-12 relative overflow-hidden">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto">
        
        {/* Top Section: Newsletter Subscribe */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-10">
          <div className="flex w-full md:w-auto max-w-xl">
            <input
              type="email"
              placeholder="আপনার ইমেইল ঠিকানা লিখুন"
              className="px-4 py-2.5 w-full md:w-96 text-gray-800 bg-white rounded-l-md outline-none text-sm placeholder-gray-400"
            />
            <button className="bg-[#cc0000] hover:bg-red-700 text-white font-medium px-6 py-2.5 rounded-r-md transition-colors whitespace-nowrap">
              সাবস্ক্রাইব করুন
            </button>
          </div>
        </div>
        
        {/* Privacy Note */}
        <div className="flex items-center justify-center text-xs text-gray-300 gap-1.5 -mt-6 mb-10">
          <FaLock className="text-gray-400 text-xs" />
          <span>আমরা আপনার তথ্যের গোপনীয়তা রক্ষা করি। যেকোনো সময় সাবস্ক্রিপশন বাতিল করতে পারবেন।</span>
        </div>

        {/* Divider */}
        <div className="border-t border-emerald-800/60 mb-8"></div>

        {/* Middle Section: 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-10 items-start">
          
          {/* Column 1: Left Logo & About */}
          <div className="flex flex-col items-start space-y-4">
            <div className="w-20 h-20">
              <img 
                src={settings.logo}
                alt="Left Logo" 
                className="w-full h-full object-contain" 
              />
            </div>
            <h3 className="font-semibold text-lg text-white">সংযুক্ত থাকুন</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              {settings.supporting_text}
            </p>
            {/* Social Icons */}
            <div className="flex space-x-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-[#3b5998] flex items-center justify-center text-white hover:opacity-90">
                <FaFacebookF size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 flex items-center justify-center text-white hover:opacity-90">
                <FaInstagram size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#ff0000] flex items-center justify-center text-white hover:opacity-90">
                <FaYoutube size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-500 flex items-center justify-center text-white hover:opacity-90">
                <FaEnvelope size={14} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-semibold text-yellow-500 mb-4 text-base">দ্রুত লিংক</h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li><a href="#" className="hover:text-white">হোম</a></li>
              <li><a href="#" className="hover:text-white">আমাদের সম্পর্কে</a></li>
              <li><a href="#" className="hover:text-white">ইভেন্টস সমূহ</a></li>
              <li><a href="#" className="hover:text-white">ব্লগ</a></li>
              <li><a href="#" className="hover:text-white">হোস্ট স্পন্সর</a></li>
              <li><a href="#" className="hover:text-white">স্বেচ্ছাসেবী হন</a></li>
              <li><a href="#" className="hover:text-white">যোগাযোগ করুন</a></li>
            </ul>
          </div>

          {/* Column 3: Events & Contact */}
          <div>
            <h4 className="font-semibold text-yellow-500 mb-4 text-base">ইভেন্টসসমূহ</h4>
            <ul className="space-y-2 text-xs text-gray-300 mb-6">
              <li><a href="#" className="hover:text-white">{settings.logo_title}</a></li>
              <li><a href="#" className="hover:text-white">কর্মশালা ও সেশন</a></li>
              <li><a href="#" className="hover:text-white">সাংস্কৃতিক অনুষ্ঠান</a></li>
              <li><a href="#" className="hover:text-white">বইমেলা</a></li>
              <li><a href="#" className="hover:text-white">কবিতা পাঠ</a></li>
            </ul>
          </div>
          <div>
             <h4 className="font-semibold text-yellow-500 mb-3 text-base">যোগাযোগ করুন</h4>
              <ul className="space-y-2 text-xs text-gray-300">
              <li className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-gray-400" /> {settings.address}
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-gray-400" /> {settings.email}
              </li>
              <li className="flex items-center gap-2">
                <FaPhoneAlt className="text-gray-400" /> {settings.phone}
              </li>
              <li className="flex items-center gap-2">
                <FaGlobe className="text-gray-400" /> {settings.website}
              </li>
            </ul>
          </div>
          
          <div className="flex flex-col items-start space-y-4">
            <div className="w-36 h-auto">
              <img src={settings.logo} alt="Festival Logo" className="w-full h-auto object-contain" />
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              {settings.tagline}
            </p>
          </div>
        </div>

        {/* Bottom Copyright Section */}
        <div className="border-t border-emerald-800/40 pt-4 text-center text-xs text-gray-400">
          {settings.copyright}
        </div>
      </div>
    </footer>
  );
};

export default Footer;