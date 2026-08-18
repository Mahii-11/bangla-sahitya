import { motion } from 'motion/react';
import { Calendar, MapPin, Users } from 'lucide-react';

export const MainEventSection = ({
  onSaveDateClick,
  onEventDetailsClick,
}) => {
  return (
    <section id="events" className="py-10 sm:py-14 bg-[#F8F5F0]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center border border-gray-100">
          
          {/* Left Column: Event Poster with Frosted Glass Inset Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }}
            className="relative rounded-xl overflow-hidden aspect-[16/11] sm:aspect-[16/10] shadow-inner group"
          >
            {/* Background Image */}
            <img 
              src="/images/Washington DC Jefferson Memorial with Cherry Blossoms.jpg" 
              alt="Washington DC Jefferson Memorial with Cherry Blossoms"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            
            {/* Frosted Glass Inset Card */}
            <div className="absolute top-1/2 left-6 sm:left-8 -translate-y-1/2 bg-white/70 backdrop-blur-md p-5 sm:p-6 rounded-2xl shadow-xl w-[220px] sm:w-[250px] flex flex-col items-center text-center border border-white/60">
              {/* Red Calendar Icon Badge */}
              <div className="w-11 h-11 bg-red-100/80 backdrop-blur-sm rounded-full flex items-center justify-center mb-3 border border-red-200/60 shadow-xs">
                <Calendar className="w-5 h-5 text-[#C81E1E]" />
              </div>
              
              {/* Event Title */}
              <h3 className="text-xl sm:text-2xl font-serif-bn font-bold text-gray-900 leading-tight mb-2">
                বাংলা সাহিত্য উৎসব ২০২৭
              </h3>
              
              {/* Location */}
              <p className="text-xs sm:text-sm font-medium text-gray-700 mb-1">
                ওয়াশিংটন ডিসি
              </p>
              
              {/* Dates */}
              <p className="text-xs sm:text-sm font-bold text-gray-900 mb-4">
                ১৮, ১৯, ২০ মে ২০২৭
              </p>

              {/* Save Date Button */}
              <button
                onClick={onSaveDateClick}
                className="bg-[#C81E1E] hover:bg-[#A71919] active:scale-[0.98] text-white w-full py-2.5 sm:py-3 text-xs sm:text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                তারিখটি সংরক্ষণ করুন
              </button>
            </div>
          </motion.div>

          {/* Right Column: Detailed Event Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center text-left md:pr-6 lg:pr-10"
          >
            {/* Eyebrow Label */}
            <p className="text-[#C81E1E] text-xs font-bold uppercase tracking-wider mb-2">
              আসছে আমাদের প্রধান ইভেন্ট
            </p>

            {/* Main Event Title */}
            <h2 className="text-3xl sm:text-4xl font-serif-bn font-bold text-gray-900 leading-tight mb-2">
              বাংলা সাহিত্য উৎসব ২০২৭
            </h2>
            
            {/* Location */}
            <p className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">
              ওয়াশিংটন ডিসি, যুক্তরাষ্ট্র
            </p>

            {/* Description */}
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-body-bn mb-6 max-w-lg">
              তিন দিনব্যাপী সাহিত্য, সংস্কৃতি ও সম্প্রদায়ের মিলনমেলা—শব্দে, সুরে, গল্পে আমাদের ঐক্য ও ভালোবাসার উদযাপন।
            </p>

            {/* Metadata (Icons + Text) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 mb-8 text-xs sm:text-sm text-gray-700 font-medium">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#C81E1E]" />
                <span>১৮, ১৯, ২০ মে ২০২৭</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#C81E1E]" />
                <span>ওয়াশিংটন ডিসি, যুক্তরাষ্ট্র</span>
              </div>
              <div className="flex items-center gap-2.5 sm:col-span-2">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#C81E1E]" />
                <span>লেখক, কবি, শিল্পী ও কমিউনিটি</span>
              </div>
            </div>

            {/* Dark Action Button */}
            <div>
              <button
                onClick={onEventDetailsClick}
                className="bg-[#064E3B] hover:bg-[#065F46] active:scale-[0.98] text-white inline-flex items-center gap-2 px-6 sm:px-7 py-3 text-xs sm:text-sm font-semibold rounded-xl shadow-md transition-all cursor-pointer"
              >
                ইভেন্টের বিস্তারিত দেখুন <span>→</span>
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};