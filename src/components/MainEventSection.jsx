import { motion } from 'motion/react';
import { Calendar, MapPin, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getMainEvent } from '../services/api';
import MainEventSkeleton from '../loader/MainEventSkeleton';
import { Link } from 'react-router';
import { handleImgError } from '../utils/imageFallback';

export const MainEventSection = ({
  onSaveDateClick,
}) => {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMainEvent = async () => {
      try {
        setLoading(true);
        const data = await getMainEvent();
        setEvent(data);
      } catch (error) {
        console.error("Error loading Main Event data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadMainEvent();
  }, []);

  if (loading) return <MainEventSkeleton />;

  return (
    <section id="event" className="py-10 sm:py-14 bg-[#F8F5F0]">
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
            <img decoding="async"
              src={event.image}
              alt={event.title || "Main Event"}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              onError={handleImgError}
            />

            {/* Note sticker: bottom-center, compact, so the image stays visible */}
            <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] max-w-md bg-white/85 backdrop-blur-md px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl shadow-lg flex items-center gap-3 border border-white/60">
              <div className="w-9 h-9 shrink-0 bg-red-100/80 rounded-full flex items-center justify-center border border-red-200/60">
                <Calendar className="w-4 h-4 text-[#C81E1E]" />
              </div>

              <div className="min-w-0 flex-1 text-left">
                <h3 className="text-sm sm:text-base font-serif-bn font-bold text-gray-900 leading-tight truncate">
                  {event.title}
                </h3>
                <p className="text-[11px] sm:text-xs font-medium text-gray-700 truncate">
                  {event.location} · <span className="font-bold text-gray-900">{event.date}</span>
                </p>
              </div>

              {event.save_date_text && (
                <button
                  onClick={() => onSaveDateClick && onSaveDateClick(event)}
                  className="shrink-0 bg-[#C81E1E] hover:bg-[#A71919] active:scale-[0.98] text-white px-3 py-2 text-[11px] sm:text-xs font-bold rounded-lg shadow-md transition-all duration-200 cursor-pointer"
                >
                  {event.save_date_text}
                </button>
              )}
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
            {/* Eyebrow Label / Badge */}
            {event.badge && (
              <p className="text-[#C81E1E] text-xs font-bold uppercase tracking-wider mb-2">
                {event.badge}
              </p>
            )}

            {/* Main Event Title */}
            <h2 className="text-3xl sm:text-4xl font-serif-bn font-bold text-gray-900 leading-tight mb-2">
              {event.title}
            </h2>
            
            {/* Full Location */}
            <p className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">
              {event.full_location || event.location}
            </p>

            {/* Description */}
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-body-bn mb-6 max-w-lg">
              {event.description}
            </p>

            {/* Metadata (Icons + Text) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 mb-8 text-xs sm:text-sm text-gray-700 font-medium">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#C81E1E]" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#C81E1E]" />
                <span>{event.full_location || event.location}</span>
              </div>
              {event.attendees && (
                <div className="flex items-center gap-2.5 sm:col-span-2">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#C81E1E]" />
                  <span>{event.attendees}</span>
                </div>
              )}
            </div>
{/* Main Action Button */}
{event.button_text && (
  <Link to={`/event-details/${event.slug}`}>
    <div>
      <button
        className="bg-[#064E3B] hover:bg-[#065F46] active:scale-[0.98] text-white inline-flex items-center gap-2 px-6 sm:px-7 py-3 text-xs sm:text-sm font-semibold rounded-xl shadow-md transition-all cursor-pointer"
      >
        {event.button_text}
      </button>
    </div>
  </Link>
)}
          </motion.div>

        </div>
      </div>
    </section>
  );
};