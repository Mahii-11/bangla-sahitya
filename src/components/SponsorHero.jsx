import { Calendar, Info } from 'lucide-react'; 
export default function SponsorHero() {
  return (
    <section className="relative w-full bg-[#FDF9F0] overflow-hidden py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left Content Column */}
          <div className="lg:col-span-5 flex flex-col items-start z-10 space-y-6">

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[42px] font-bold leading-tight">
              <span className="text-[#0d4722] block mb-2">
                বাংলা সাহিত্য ও
              </span>
              <span className="text-[#c81e1e] block">
                সংস্কৃতির পথচলায় অংশীদার হোন
              </span>
            </h1>

            {/* Paragraph Text */}
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed text-justify max-w-xl">
              বাংলা ভাষা, সাহিত্য ও সংস্কৃতির বিকাশে আমরা কাজ করে যাচ্ছি নিরলসভাবে। আপনার সহযোগিতা আমাদের কাজকে আরও গতিশীল করবে এবং পৌঁছে দেবে বৃহত্তর মানুষের কাছে।
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {/* Primary Button */}
              <button
                type="button"
                className="inline-flex items-center gap-2 bg-[#c81e1e] hover:bg-[#a61717] text-white font-medium px-6 py-3 rounded-lg shadow-sm transition-colors duration-200 mb-3"
              >
                <span>স্পন্সর হতে আগ্রহী ➔</span>
                <Calendar className="w-5 h-5" />
              </button>

              {/* Secondary Button */}
              <button
                type="button"
                className="inline-flex items-center gap-2 bg-transparent border-2 border-[#c81e1e] text-[#c81e1e] hover:bg-red-50 font-medium px-6 py-3 rounded-lg transition-colors duration-200"
              >
                <span>প্যাকেজ সমূহ দেখুন ↓</span>
                <Info className="w-5 h-5" />
              </button>
            </div>

          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end items-center relative">
            <div className="w-full max-w-2xl relative">
              <img
                src="/images/hero.jpg" // আপনার লোকাল পাথ বা ইমেজের URL দিন
                alt="বাংলা ভাষা ও সাহিত্য উদযাপন"
                className="w-full h-auto object-contain mix-blend-multiply"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

