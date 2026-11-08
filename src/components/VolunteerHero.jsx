import { useEffect, useState } from 'react';
import { getVolunteerHero } from '../services/api';
import HeroSkeleton from '../loader/HeroSkeleton';

export default function VolunteerHero({ onJoinClick }) {
  const [hero, setHero] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHero = async () => {
      try {
        setLoading(true);
        const data = await getVolunteerHero();
        setHero(data?.data || data);
      } catch (error) {
        console.error("Error loading Volunteer Hero data", error);
      } finally {
        setLoading(false);
      }
    };

    loadHero();
  }, []);

  if (loading) return <HeroSkeleton />;
  if (!hero) return null;

  // Title split logic
  // "স্বেচ্ছাসেবক হন, পরিবর্তনের অংশ হন" -> 
  // line1: "স্বেচ্ছাসেবক হন,"
  // highlightedWord: "পরিবর্তনের"
  // line2Rest: "অংশ হন"
  const words = hero.title ? hero.title.trim().split(' ') : [];
  const line1 = words.slice(0, 2).join(' '); 
  const highlightedWord = words[2] || ''; 
  const line2Rest = words.slice(3).join(' '); 

  return (
    <section className="relative w-full bg-[#FFFDF6] overflow-hidden py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left Content Column */}
          <div className="lg:col-span-5 flex flex-col items-start z-10 space-y-6">

            {/* Main Heading */}
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold leading-normal flex flex-col gap-2">
              {line1 && (
                <span className="text-[#0d4722]">
                  {line1}
                </span>
              )}
              <span className="text-[#0d4722]">
                {highlightedWord && (
                  <span className="text-[#c81e1e] mr-1">{highlightedWord}</span>
                )}
                {line2Rest}
              </span>
            </h1>

            {/* Paragraph Text */}
            <p className="text-gray-700 text-xs sm:text-base leading-relaxed text-justify max-w-xl">
              {hero.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onJoinClick}
                type="button"
                className="cursor-pointer inline-flex items-center text-sm gap-2 bg-[#c81e1e] hover:bg-[#a61717] text-white font-medium px-6 py-3 rounded-lg shadow-sm transition-colors duration-200"
              >
                <span>{hero.buttonText || hero.button_text || "এখনই আবেদন করুন ➔"}</span>
              </button>
            </div>

          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end items-center relative">
            <div className="w-full max-w-2xl relative">
              <img fetchPriority="high" decoding="async"
                src={hero.image} 
                alt={hero.title}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}