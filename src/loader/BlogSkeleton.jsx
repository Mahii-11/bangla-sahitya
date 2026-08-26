export default function BlogSkeleton() {
  return (
    <section className="py-10 sm:py-12 bg-white/40 border-t border-[#13211C]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header Skeleton */}
        <div className="flex justify-between items-end mb-6 pb-2 border-b border-[#13211C]/10 animate-pulse">
          <div className="h-6 sm:h-7 bg-[#13211C]/15 rounded w-44" />
          <div className="h-4 bg-[#13211C]/15 rounded w-24" />
        </div>

        {/* 4 Cards Grid Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-sm border border-[#13211C]/10 p-3.5 sm:p-4 shadow-2xs flex flex-col animate-pulse"
            >
              {/* Image Skeleton */}
              <div className="h-[140px] sm:h-[150px] w-full bg-[#13211C]/10 rounded-xs mb-3" />

              {/* Card Body Skeleton */}
              <div className="flex flex-col flex-grow text-left">
                {/* Category Badge */}
                <div className="h-2.5 bg-[#A02D22]/20 rounded w-16 mb-2" />

                {/* Title (2 lines) */}
                <div className="h-3.5 bg-[#13211C]/15 rounded w-full mb-1.5" />
                <div className="h-3.5 bg-[#13211C]/15 rounded w-3/4 mb-3" />

                {/* Snippet (2 lines) */}
                <div className="h-2.5 bg-[#13211C]/10 rounded w-full mb-1" />
                <div className="h-2.5 bg-[#13211C]/10 rounded w-4/5 flex-grow" />

                {/* Footer Skeleton */}
                <div className="mt-4 pt-2 border-t border-[#13211C]/10 flex items-center justify-between">
                  <div className="h-2.5 bg-[#13211C]/10 rounded w-16" />
                  <div className="h-2.5 bg-[#A02D22]/20 rounded w-16" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}