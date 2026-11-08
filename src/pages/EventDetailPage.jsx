import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { Calendar, MapPin, Users, ArrowLeft, Ticket, Loader2 } from "lucide-react";
import { getEventDetails } from "../services/api"; // তোমার api.js ফাইলের সঠিক পাঠ বা পাথ বসাবে

export default function EventDetailPage() {
  const { slug } = useParams(); // URL থেকে slug রিড করার জন্য
  const [eventData, setEventData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        // URL-এ slug না থাকলে ডিফল্ট একটা slug (যেমন: 'uttsb-2027-1') নিবে
        const currentSlug = slug || "uttsb-2027-1"; 
        const data = await getEventDetails(currentSlug);
        setEventData(data);
      } catch (err) {
        console.error("Error fetching event details:", err);
        setError("ইভেন্ট লোড করতে ব্যর্থ হয়েছে।");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [slug]);

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-[#fcfaf7] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#0d5240]" />
      </div>
    );
  }

  // Error State
  if (error || !eventData) {
    return (
      <div className="min-h-screen bg-[#fcfaf7] flex flex-col items-center justify-center p-4">
        <p className="text-red-600 mb-4 font-medium">{error || "কোনো তথ্য পাওয়া যায়নি।"}</p>
        <Link to="/events" className="text-sm font-medium text-[#0d5240] hover:underline flex items-center">
          <ArrowLeft className="w-4 h-4 mr-1" /> সব ইভেন্টে ফিরে যান
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcfaf7] text-gray-800 font-sans antialiased">
      
      {/* Top Bar / Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <Link to="/events">
          <button className="cursor-pointer inline-flex items-center text-sm font-medium text-gray-600 hover:text-[#0d5240] transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            সব ইভেন্টে ফিরে যান
          </button>
        </Link>
      </div>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Sticky Card (Width 5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden p-3 transition-all">
              
              {/* Image Container with Overlay Card */}
              <div className="relative h-64 sm:h-72 w-full rounded-xl overflow-hidden">
                <img fetchPriority="high" decoding="async" 
                  src={eventData.image || "https://images.unsplash.com/photo-1522083165195-3424ed129620?q=80&w=1000&auto=format&fit=crop"} 
                  alt={eventData.title} 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Card Bottom Details */}
              <div className="p-4 pt-5">
                {eventData.badge && (
                  <span className="text-xs font-bold text-[#c82319] tracking-wider uppercase">
                    {eventData.badge}
                  </span>
                )}
                
                <h1 className="text-2xl font-bold text-gray-900 mt-1 mb-2">
                  {eventData.title}
                </h1>
                
                <p className="text-sm font-semibold text-gray-700 mb-3">
                  {eventData.full_location || eventData.location}
                </p>
                
                <p className="text-xs text-gray-600 leading-relaxed mb-5">
                  {eventData.description}
                </p>

                {/* Metadata Icons */}
                <div className="space-y-2.5 text-xs text-gray-700 border-t border-gray-100 pt-4 mb-6">
                  {eventData.date && (
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 text-[#c82319] mr-2.5 shrink-0" />
                      <span>{eventData.date}</span>
                    </div>
                  )}
                  {eventData.location && (
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 text-[#c82319] mr-2.5 shrink-0" />
                      <span>{eventData.location}</span>
                    </div>
                  )}
                  {eventData.attendees && (
                    <div className="flex items-center">
                      <Users className="w-4 h-4 text-[#c82319] mr-2.5 shrink-0" />
                      <span>{eventData.attendees} জন অংশগ্রহণকারী</span>
                    </div>
                  )}
                </div>

                {/* Action Button */}
                <button className="w-full py-3 px-4 bg-[#0d5240] hover:bg-[#093a2d] text-white font-medium rounded-lg text-sm flex items-center justify-center space-x-2 shadow-md transition-all">
                  <Ticket className="w-4 h-4" />
                  <span>{eventData.button_text || "ইভেন্টের টিকিট সামঞ্জস্য করুন"}</span>
                </button>
              </div>

            </div>
          </div>

          {/* RIGHT COLUMN: Detailed Content (Width 7 cols) */}
          <div className="lg:col-span-7 space-y-10 pt-2">
            
            {/* Overview Section */}
            <section className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
                উৎসব পরিচিতি
              </h2>
              <div className="prose prose-slate text-sm leading-relaxed text-gray-600 space-y-4">
                <p>{eventData.description}</p>
                {eventData.paragraph && <p>{eventData.paragraph}</p>}
              </div>
            </section>

            {/* Schedule Section */}
            {eventData.schedules && eventData.schedules.length > 0 && (
              <section className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-100">
                  ইভেন্ট সময়সূচী
                </h2>
                
                <div className="space-y-6">
                  {eventData.schedules.map((schedule, index) => {
                    // বিভিন্ন শেডের কালার দেয়ার জন্য
                    const colors = ["bg-[#c82319]", "bg-[#0d5240]", "bg-gray-400"];
                    const colorClass = colors[index % colors.length];

                    return (
                      <div className="flex" key={schedule.id || index}>
                        <div className="flex flex-col items-center mr-4">
                          <div className={`w-3 h-3 ${colorClass} rounded-full mt-1.5`} />
                          {index !== eventData.schedules.length - 1 && (
                            <div className="w-0.5 h-full bg-gray-200 my-1" />
                          )}
                        </div>
                        <div>
                          <span className={`text-xs font-semibold uppercase tracking-wider ${index === 0 ? "text-[#c82319]" : index === 1 ? "text-[#0d5240]" : "text-gray-500"}`}>
                            দিন {index + 1} — {schedule.event_date}
                          </span>
                          <h3 className="text-base font-bold text-gray-800 mt-0.5">{schedule.event_title}</h3>
                          <p className="text-xs text-gray-500 mt-1">{schedule.event_time}</p>
                          <p className="text-xs text-gray-600 mt-2">{schedule.event_description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

          </div>

        </div>
      </main>
    </div>
  );
}