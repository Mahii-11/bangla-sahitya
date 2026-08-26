export default function HeroSkeleton() {
  return (
    <section className="relative w-full bg-[#FFFDF6] overflow-hidden py-10 md:py-16">
      {/* Background Subtle Pattern Placeholder */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-amber-100/40 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-emerald-100/30 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Content Skeleton */}
          <div className="lg:col-span-6 flex flex-col items-start space-y-5 sm:space-y-6">
            
            {/* Tag/Badge Skeleton */}
            <div className="h-7 w-36 bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200 rounded-full animate-pulse" />

            {/* Title Skeleton (3 Lines with varied width) */}
            <div className="w-full space-y-3">
              <div className="w-11/12 h-9 sm:h-11 md:h-12 bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200 rounded-xl animate-pulse" />
              <div className="w-4/5 h-9 sm:h-11 md:h-12 bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200 rounded-xl animate-pulse" />
              <div className="w-3/5 h-9 sm:h-11 md:h-12 bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200 rounded-xl animate-pulse" />
            </div>

            {/* Paragraph Skeleton */}
            <div className="w-full space-y-2.5 pt-1 max-w-xl">
              <div className="h-3.5 sm:h-4 bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200 rounded-md w-full animate-pulse" />
              <div className="h-3.5 sm:h-4 bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200 rounded-md w-11/12 animate-pulse" />
              <div className="h-3.5 sm:h-4 bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200 rounded-md w-3/4 animate-pulse" />
            </div>

            {/* Action Buttons Skeleton */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3 w-full sm:w-auto">
              <div className="h-11 sm:h-12 w-36 sm:w-40 bg-gradient-to-r from-stone-300 via-stone-200 to-stone-300 rounded-xl animate-pulse shadow-xs" />
              <div className="h-11 sm:h-12 w-32 sm:w-36 bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200 rounded-xl animate-pulse border border-stone-200" />
            </div>

            {/* Quick Meta / Stats Skeleton */}
            <div className="pt-4 flex items-center gap-6 border-t border-stone-200/60 w-full max-w-md">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-stone-200 animate-pulse" />
                <div className="space-y-1">
                  <div className="h-3 w-16 bg-stone-200 rounded animate-pulse" />
                  <div className="h-2.5 w-12 bg-stone-200 rounded animate-pulse" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-stone-200 animate-pulse" />
                <div className="space-y-1">
                  <div className="h-3 w-16 bg-stone-200 rounded animate-pulse" />
                  <div className="h-2.5 w-12 bg-stone-200 rounded animate-pulse" />
                </div>
              </div>
            </div>

          </div>

          {/* Right Image Skeleton */}
          <div className="lg:col-span-6 flex justify-center items-center relative w-full mt-4 lg:mt-0">
            <div className="relative w-full max-w-lg lg:max-w-none">
              
              {/* Premium Card Frame with Gradient Shimmer */}
              <div className="w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/11] bg-gradient-to-tr from-stone-200 via-stone-100 to-stone-200 rounded-2xl sm:rounded-3xl shadow-md overflow-hidden relative border border-stone-200/50 animate-pulse">
                
                {/* Simulated Floating Glass Badge on top of Image */}
                <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-white/70 backdrop-blur-md p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-white/60 flex items-center gap-3 shadow-lg">
                  <div className="w-10 h-10 rounded-lg bg-stone-300 animate-pulse shrink-0" />
                  <div className="space-y-1.5 hidden sm:block">
                    <div className="h-3 w-24 bg-stone-300 rounded animate-pulse" />
                    <div className="h-2.5 w-16 bg-stone-300 rounded animate-pulse" />
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}