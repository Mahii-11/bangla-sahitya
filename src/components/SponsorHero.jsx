import { Calendar } from 'lucide-react'; 
import { useEffect, useState } from 'react';
import { getSponsorHero } from '../services/api';
import HeroSkeleton from '../loader/HeroSkeleton';

export default function SponsorHero({ onEnterestSponsor }) {
  const [hero, setHero] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHero = async () => {
      try {
        setLoading(true);
        const data = await getSponsorHero();
        setHero(data?.data || data);
      } catch (error) {
        console.error("Error loading Sponsor Hero data", error);
      } finally {
        setLoading(false);
      }
    };

    loadHero();
  }, []);

  if (loading) return <HeroSkeleton />;
  if (!hero) return null;

  // Title split logic
  const words = hero.title ? hero.title.trim().split(' ') : [];
  const greenPart = words.slice(0, 3).join(' '); // "বাংলা সাহিত্য ও"
  
  // লাল অংশটিকে আরও দুটি আলাদা লাইনে ভাগ করা হচ্ছে যেন কোনোভাবে ওভারল্যাপ না হয়
  const redPart1 = words.slice(3, 5).join(' '); // "সং সংস্কৃতির পথচলায়"
  const redPart2 = words.slice(5).join(' ');    // "অংশীদার হোন"

  return (
    <section className="relative w-full bg-[#FDF9F0] overflow-hidden py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left Content Column */}
          <div className="lg:col-span-5 flex flex-col items-start z-10 space-y-6">

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[42px] font-bold leading-normal tracking-normal flex flex-col gap-2">
              {greenPart && (
                <span className="text-[#0d4722]">
                  {greenPart}
                </span>
              )}
              
              {/* লাল লেখা দুটি ব্লকে আলাদা করে দেওয়ার ফলে কখনোই একটার সাথে আরেকটা লাগবে না */}
              <span className="text-[#c81e1e] flex flex-col gap-1 leading-normal">
                {redPart1 && <span>{redPart1}</span>}
                {redPart2 && <span>{redPart2}</span>}
              </span>
            </h1>

            {/* Paragraph Text */}
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed text-justify max-w-xl">
              {hero.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onEnterestSponsor}
                type="button"
                className="cursor-pointer inline-flex items-center gap-2 bg-[#c81e1e] hover:bg-[#a61717] text-white font-medium px-6 py-3 rounded-lg shadow-sm transition-colors duration-200 mb-3"
              >
                <span>{hero.buttonText || hero.button_text || "স্পন্সর হতে আগ্রহী ➔"}</span>
                <Calendar className="w-5 h-5" />
              </button>
            </div>

          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end items-center relative">
            <div className="w-full max-w-2xl relative">
              <img fetchPriority="high" decoding="async"
                src={hero.image} 
                alt={hero.title}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}