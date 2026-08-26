
export default function VolunteerHero() {
  return (
    <section className="relative w-full bg-[#FFFDF6] overflow-hidden py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left Content Column */}
          <div className="lg:col-span-5 flex flex-col items-start z-10 space-y-6">

            {/* Main Heading */}
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold leading-tight">
              <span className="text-[#0d4722] block mb-2">
                স্বেচ্ছাসেবক হন,
              </span>
              <span className="text-[#0d4722] block">
                <span className='text-[#c81e1e]'>পরিবর্তনের </span> অংশ হন
              </span>
            </h1>

            {/* Paragraph Text */}
            <p className="text-gray-700 text-xs sm:text-base leading-relaxed text-justify max-w-xl">
              বাংলা সাহিত্য ও সংস্কৃতির বিকাশে আপনার সময় ও দক্ষতা আমাদের জন্য অমূল্য। আসুন, একসাথে কাজ করি এবং নতুন প্রজন্মের কাছে বাংলা ভাষা ও সাহিত্যের আলো পৌঁছে দিই।
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {/* Primary Button */}
              <button
                type="button"
                className="inline-flex items-center text-sm gap-2 bg-[#c81e1e] hover:bg-[#a61717] text-white font-medium px-6 py-3 rounded-lg shadow-sm transition-colors duration-200"
              >
                <span>এখনই আবেদন করুন ➔</span>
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

