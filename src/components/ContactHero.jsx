import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getContactHero } from '../services/api';
import HeroSkeleton from '../loader/HeroSkeleton';

export default function ContactHero({onEnterestContact}) {
  const [hero, setHero] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHero = async () => {
      try {
        setLoading(true);
        const data = await getContactHero();
        // API response Structure: { success: true, data: { ... } }
        setHero(data?.data || data); 
      } catch (error) {
        console.error("Error loading About Hero data", error);
      } finally {
        setLoading(false);
      }
    };

    loadHero();
  }, []);

  if (loading) return <HeroSkeleton />;
  if (!hero) return null;

  // Title split logic
  const titleWords = hero.title ? hero.title.trim().split(' ') : [];
  const firstWord = titleWords[0] || '';
  const remainingWords = titleWords.slice(1).join(' ');

  return (
    <section className="relative w-full bg-[#FFFDF6] overflow-hidden py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left Content Column */}
          <div className="lg:col-span-5 flex flex-col items-start z-10 space-y-6 md:-mt-16">

            {/* Main Heading */}
            <h1 className="text-xl sm:text-2xl md:text-5xl font-['Anek_Bangla'] font-bold leading-tight">
              <span className="text-[#0d4722] block mb-2">
                {firstWord} {remainingWords && <span className="text-[#c81e1e]">{remainingWords},</span>}
              </span>
            </h1>

            {/* Paragraph Text */}
            <p className="text-gray-700 text-xs sm:text-base leading-relaxed text-justify max-w-xl">
              {hero.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {/* Primary Button */}
              <button
                onClick={onEnterestContact}
                type="button"
                className="cursor-pointer inline-flex items-center text-sm gap-2 bg-[#c81e1e] hover:bg-[#a61717] text-white font-medium px-6 py-3 rounded-lg shadow-sm transition-colors duration-200"
              >
                <span>{hero.button_text || "বার্তা পাঠান"}</span>
                <ChevronDown className="w-4 h-4" />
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