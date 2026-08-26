export default function MainEventSkeleton() {
  return (
    <section className="py-10 sm:py-14 bg-[#F8F5F0]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center border border-gray-100 animate-pulse">
          
          {/* Left Column Skeleton */}
          <div className="relative rounded-xl overflow-hidden aspect-[16/11] sm:aspect-[16/10] bg-gray-200">
            {/* Frosted Glass Inset Card Skeleton */}
            <div className="absolute top-1/2 left-6 sm:left-8 -translate-y-1/2 bg-white/80 p-5 sm:p-6 rounded-2xl shadow-xl w-[220px] sm:w-[250px] flex flex-col items-center border border-white/60">
              {/* Icon Circle */}
              <div className="w-11 h-11 bg-red-100/80 rounded-full mb-3" />
              {/* Title Lines */}
              <div className="h-5 bg-gray-300 rounded w-3/4 mb-2" />
              {/* Location & Date Lines */}
              <div className="h-3 bg-gray-200 rounded w-1/2 mb-1.5" />
              <div className="h-3.5 bg-gray-300 rounded w-2/3 mb-4" />
              {/* Button Skeleton */}
              <div className="h-10 bg-red-200 rounded-xl w-full" />
            </div>
          </div>

          {/* Right Column Skeleton */}
          <div className="flex flex-col justify-center text-left md:pr-6 lg:pr-10 space-y-4">
            {/* Eyebrow Badge */}
            <div className="h-3 bg-red-100 rounded w-36" />

            {/* Main Event Title */}
            <div className="h-8 sm:h-10 bg-gray-300 rounded w-4/5" />

            {/* Location */}
            <div className="h-5 bg-gray-200 rounded w-1/2" />

            {/* Description */}
            <div className="space-y-2 py-2">
              <div className="h-3 bg-gray-200 rounded w-full" />
              <div className="h-3 bg-gray-200 rounded w-5/6" />
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 pt-2 pb-4">
              <div className="h-4 bg-gray-200 rounded w-32" />
              <div className="h-4 bg-gray-200 rounded w-40" />
              <div className="h-4 bg-gray-200 rounded w-48 sm:col-span-2" />
            </div>

            {/* Action Button */}
            <div className="h-11 bg-emerald-900/20 rounded-xl w-44" />
          </div>

        </div>
      </div>
    </section>
  );
}