import { ChevronDown } from 'lucide-react';
export default function ContactHero() {
  return (
    <section className="relative w-full bg-[#FFFDF6] overflow-hidden py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left Content Column */}
          <div className="lg:col-span-5 flex flex-col items-start z-10 space-y-6 md:-mt-16">

            {/* Main Heading */}
            <h1 className="text-xl sm:text-2xl md:text-5xl font-['Anek_Bangla'] font-bold leading-tight">
              <span className="text-[#0d4722] block mb-2">
                যোগাযোগ  <span className="text-[#c81e1e]">করুন,</span>
              </span>
             
            </h1>

            {/* Paragraph Text */}
            <p className="text-gray-700 text-xs sm:text-base leading-relaxed text-justify max-w-xl">
              আমাদের সঙ্গে যোগাযোগ করতে নিচের তথ্য বা ফরমটি ব্যবহার করুন। আপনার মতামত, পরামর্শ বা সহযোগিতার জন্য আমরা সবসময় আপনার পাশে আছি।
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {/* Primary Button */}
              <button
                type="button"
                className="inline-flex items-center text-sm gap-2 bg-[#c81e1e] hover:bg-[#a61717] text-white font-medium px-6 py-3 rounded-lg shadow-sm transition-colors duration-200"
              >
                <span>আপনার বার্তা পাঠান </span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end items-center relative">
            <div className="w-full max-w-2xl relative">
              <img
                src="/images/hero.jpg" 
                alt="বাংলা ভাষা ও সাহিত্য উদযাপন"
                className="w-full h-auto  object-cover mix-blend-multiply"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

