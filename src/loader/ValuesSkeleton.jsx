export default function ValuesSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Title & Underline Skeleton */}
      <div className="text-center space-y-2">
        <div className="h-5 sm:h-6 bg-slate-200 rounded-md w-36 mx-auto" />
        <div className="w-12 h-0.5 bg-slate-300 mx-auto rounded-full" />
      </div>

      {/* Grid Section Skeleton */}
      <section className="border-y border-[#13211C]/10 bg-white/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-[#13211C]/10">
            {[1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="flex flex-col items-center justify-center text-center p-4 sm:p-5"
              >
                {/* Icon Placeholder */}
                <div className="mb-2 p-2 rounded-full bg-slate-200 h-10 w-10 flex items-center justify-center shrink-0" />

                {/* Title Placeholder */}
                <div className="h-4 bg-slate-200 rounded w-20 mb-1.5" />

                {/* Description Lines Placeholder */}
                <div className="w-full space-y-1.5 px-2">
                  <div className="h-2.5 bg-slate-200 rounded w-full" />
                  <div className="h-2.5 bg-slate-200 rounded w-4/5 mx-auto" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}