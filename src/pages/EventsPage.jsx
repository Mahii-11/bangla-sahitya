import  { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Calendar, MapPin, Users} from 'lucide-react';
import { getAllEvent } from '../services/api';
import { EventSkeleton } from '../loader/EventSkeleton';
import { Link } from "react-router";
import { handleImgError } from "../utils/imageFallback";




export const EventsPage = () => {
  const [eventsList, setEventsList] = useState([]);
  const [loading, setLoading] = useState(true);



   useEffect(() => {
      const loadMainEvent = async () => {
        try {
          setLoading(true);
          const data = await getAllEvent();
          setEventsList(data);
        } catch (error) {
          console.error("Error loading Main Event data:", error);
        } finally {
          setLoading(false);
        }
      };
  
      loadMainEvent();
   }, []);
  
  
  if (loading) return <EventSkeleton />
 

  return (
    <div className="min-h-screen bg-[#F8F5F0] py-12 px-6 sm:px-8 lg:px-12 font-body-bn">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Page Title */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <p className="text-[#C81E1E] text-xs font-bold uppercase tracking-widest">
            আমাদের সকল আয়োজন
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif-bn font-bold text-gray-900 leading-tight">
            ইভেন্ট সমাহার
          </h1>
          <p className="text-xs sm:text-sm text-gray-600">
            আমাদের সাহিত্য সভা, সাংস্কৃতিক উৎসব এবং সামাজিক আয়োজনের বিস্তারিত তালিকা নিচে দেখুন।
          </p>
        </div>

       
     
        {/* Events Grid */}
        {eventsList.length === 0 ? (
          <div className="text-center py-20 text-gray-500 text-sm">কোনো ইভেন্ট পাওয়া যায়নি।</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eventsList.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col group"
              >
                {/* Image Poster */}
                <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                  <img loading="lazy" decoding="async"
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      handleImgError(e);
                    }}
                  />
                  {event.badge && (
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-[#C81E1E] border border-red-100">
                      {event.badge}
                    </span>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                <div>
                    <div className="flex items-center gap-2.5 sm:col-span-2 text-xs mb-1.5">
                  <Users className="w-2 h-2 sm:w-3 sm:h-3 text-[#C81E1E]" />
                  <span>{event.attendees}</span>
                </div>
                    <h3 className="text-lg font-serif-bn font-bold text-gray-900 group-hover:text-[#064E3B] transition-colors line-clamp-1 mb-2">
                      {event.title}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed font-body-bn">
                      {event.description}
                    </p>
                  </div>

                  {/* Metadata and Details Link */}
                  <div className="space-y-3 pt-3 border-t border-gray-100">
                    <div className="flex items-center justify-between text-xs text-gray-500 font-medium">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#C81E1E]" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C81E1E]" />
                        <span className="truncate max-w-[120px]">{event.location}</span>
                      </div>
                    </div>

                    <Link to={`/event-details/${event.slug}`} className="block w-full">
                      <button className="w-full py-2 px-3 bg-[#064E3B] hover:bg-[#04382A] text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer">
                        <span>{event.button_text || "বিস্তারিত দেখুন"}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </Link>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};