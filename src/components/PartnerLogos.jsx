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
        setPartner(data);
      } catch (error) {
        console.error("Error Load Prtner data", error);
      } finally {
        setLoading(false);
      }
      
    }

    loadPartner();
  }, [])


  if (loading) return <PartnerLogosSkeleton />

  return (
    <section className="py-10 bg-[#fbf9f5] w-full border-t border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-8 relative">
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1px] w-12 sm:w-24 bg-gray-300"></span>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 tracking-wide">
              আমাদের সম্মানিত সহযোগী প্রতিষ্ঠান
            </h2>
            <span className="h-[1px] w-12 sm:w-24 bg-gray-300"></span>
          </div>
          
          {/* মাঝখানের লাল ডেকোরেটিভ শেপ */}
          <div className="flex items-center justify-center mt-2">
            <div className="w-8 h-[2px] bg-red-700 relative flex items-center justify-center">
              <div className="w-2 h-2 bg-red-700 rotate-45"></div>
            </div>
          </div>
        </div>

        {/* লোগো গ্রিড (প্রতি সারিতে ৫টি করে) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5 items-center justify-center">
          {partner.map((partner, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm border border-gray-200/80 rounded-lg p-3 h-28 flex flex-col items-center justify-between shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* লোগো কনটেইনার */}
              <div className="w-full h-16 flex items-center justify-center">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-12 max-w-[85%] w-auto h-auto object-contain"
                />
              </div>

              {/* নিচে ছোট ব্র্যান্ড নেম */}
              <span className="text-[11px] font-medium text-gray-500 tracking-wide truncate max-w-full">
                {partner.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PartnerLogos;