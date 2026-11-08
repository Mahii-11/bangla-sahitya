import { useEffect, useState } from "react";
import { getPartnerLogo } from "../services/api";
import PartnerLogosSkeleton from "../loader/PartnerLogosSkeleton";

const PartnerLogos = () => {
  const [partner, setPartner] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPartner = async () => {
      try {
        setLoading(true);
        const data = await getPartnerLogo();
        setPartner(data || []);
      } catch (error) {
        console.error("Error Load Partner data", error);
      } finally {
        setLoading(false);
      }
    };

    loadPartner();
  }, []);

  if (loading) return <PartnerLogosSkeleton />;

  // ইনফিনিট স্ক্রলের জন্য লিস্ট দ্বিগুণ করা হয়েছে
  const duplicatedPartners = [...partner, ...partner];

  return (
    <section className="py-10 bg-[#fbf9f5] w-full border-t border-b border-gray-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-8 relative">
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1px] w-12 sm:w-24 bg-gray-300"></span>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 tracking-wide font-serif-bn">
              আমাদের সম্মানিত সহযোগী প্রতিষ্ঠান
            </h2>
            <span className="h-[1px] w-12 sm:w-24 bg-gray-300"></span>
          </div>
          
          <div className="flex items-center justify-center mt-2">
            <div className="w-8 h-[2px] bg-red-700 relative flex items-center justify-center">
              <div className="w-2 h-2 bg-red-700 rotate-45"></div>
            </div>
          </div>
        </div>

        {/* Smooth Infinite Marquee Slider */}
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee flex gap-5 items-center py-2">
            {duplicatedPartners.map((item, index) => (
              <div
                key={index}
                className="w-44 sm:w-52 shrink-0 bg-white/80 backdrop-blur-sm border border-gray-200/80 rounded-lg p-3 h-28 flex flex-col items-center justify-between shadow-xs hover:shadow-md transition-all duration-300 group cursor-pointer"
              >
                {/* Logo Container */}
                <div className="w-full h-16 flex items-center justify-center">
                  <img loading="lazy" decoding="async"
                    src={item.logo}
                    alt={item.name}
                    className="max-h-12 max-w-[85%] w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Brand Name */}
                <span className="text-[11.5px] font-medium text-gray-600 tracking-wide truncate max-w-full font-body-bn">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default PartnerLogos;