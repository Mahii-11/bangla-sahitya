export default function FeaturesBarSkeleton() {
  return (
    <section className="border-y border-[#13211C]/10 bg-white/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-[#13211C]/10">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center text-center p-4 sm:p-5 animate-pulse"
            >
              {/* Icon Circle Skeleton */}
              <div className="mb-2 p-2 rounded-full bg-[#13211C]/10 w-10 h-10 flex items-center justify-center">
                <div className="w-6 h-6 bg-[#13211C]/15 rounded-full" />
              </div>

              {/* Title Skeleton */}
              <div className="h-3.5 bg-[#13211C]/15 rounded w-24 mb-1.5 mt-1" />

              {/* Description Skeleton (2 Lines) */}
              <div className="h-2.5 bg-[#13211C]/10 rounded w-32 mb-1" />
              <div className="h-2.5 bg-[#13211C]/10 rounded w-20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}