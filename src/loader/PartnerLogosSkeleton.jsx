export default function PartnerLogosSkeleton ()  {
  return (
    <section className="py-10 bg-[#fbf9f5] w-full border-t border-b border-gray-200 animate-pulse">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Skeleton */}
        <div className="flex flex-col items-center justify-center mb-8 space-y-2">
          <div className="flex items-center gap-4">
            <span className="h-[1px] w-12 sm:w-24 bg-gray-300"></span>
            <div className="h-6 sm:h-7 bg-gray-300 rounded-md w-48 sm:w-64"></div>
            <span className="h-[1px] w-12 sm:w-24 bg-gray-300"></span>
          </div>
          <div className="w-8 h-2 bg-gray-300 rounded-full mt-1"></div>
        </div>

        {/* Cards Grid Skeleton (5 Cards) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="bg-white/80 border border-gray-200/80 rounded-lg p-3 h-28 flex flex-col items-center justify-between shadow-xs"
            >
              {/* Logo Area Skeleton */}
              <div className="w-full h-16 flex items-center justify-center">
                <div className="w-20 h-10 bg-gray-200 rounded-md"></div>
              </div>

              {/* Text Area Skeleton */}
              <div className="w-16 h-2.5 bg-gray-200 rounded-sm mb-1"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};