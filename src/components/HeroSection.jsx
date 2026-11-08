import { Calendar, Info } from 'lucide-react'; 
import { useEffect, useState } from 'react';
import { getHomeHero } from '../services/api';
import HeroSkeleton from '../loader/HeroSkeleton';
import { Link } from "react-router";


export default function HeroSection({onEventsClick}) {
  const [hero, setHero] = useState(null);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const loadHero = async () => {
      try {
        setLoading(true);
        const data = await getHomeHero();
        setHero(data);
        console.log(data);
      } catch (error) {
        console.error("Error loading Home Hero data", error);
      } finally {
        setLoading(false)
      }
    }

    loadHero();
  }, [])


  
  if (loading) return (
    <HeroSkeleton />
  )







  return (
    <section className="relative w-full bg-[#FDF9F0] overflow-hidden py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left Content Column */}
          <div className="lg:col-span-5 flex flex-col items-start z-10 space-y-6">

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[42px] font-bold leading-tight">
              <span className="text-[#0d4722] block mb-2">
                {hero.primary_title}
              </span>
              <span className="text-[#c81e1e] block">
               {hero.secondary_title}
              </span>
            </h1>

            {/* Paragraph Text */}
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed text-justify max-w-xl">
              {hero.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {/* Primary Button */}
              <Link to="/events">
                  <button
                type="button"
                className="inline-flex items-center gap-2 bg-[#c81e1e] hover:bg-[#a61717] text-white font-medium px-6 py-3 rounded-lg shadow-sm transition-colors duration-200 cursor-pointer"
              >
                <span>ইভেন্টসসমূহ দেখুন</span>
                <Calendar className="w-5 h-5" />
              </button>
                 
              </Link>

              {/* Secondary Button */}
              <button
                type="button"
                onClick={onEventsClick}
                className="cursor-pointer inline-flex items-center gap-2 bg-transparent border-2 border-[#c81e1e] text-[#c81e1e] hover:bg-red-50 font-medium px-6 py-3 rounded-lg transition-colors duration-200"
              >
                <span>আরও জানুন</span>
                <Info className="w-5 h-5" />
              </button>
            </div>

          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end items-center relative">
            <div className="w-full max-w-2xl relative">
              <img fetchPriority="high" decoding="async"
                src={hero.image} 
                alt="বাংলা ভাষা ও সাহিত্য উদযাপন"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

