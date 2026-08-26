export default function SponsorSkeleton() {
  return (
    <section className="bg-[#FBF8F3] text-[#13211C] py-8 sm:py-12 px-4 sm:px-6 md:px-8 font-body-bn animate-pulse">
      <div className="max-w-[1320px] mx-auto space-y-12 sm:space-y-16">
        
        {/* SECTION 1: Sponsorship Packages Skeleton */}
        <div>
          {/* Header Skeleton */}
          <div className="flex flex-col items-center justify-center mb-12 space-y-3">
            <div className="h-7 bg-[#E8E2D5] rounded-md w-64 sm:w-80" />
            <div className="flex items-center gap-2">
              <span className="w-12 h-[2px] bg-[#E8E2D5]" />
              <span className="w-2 h-2 rotate-45 bg-[#E8E2D5]" />
              <span className="w-12 h-[2px] bg-[#E8E2D5]" />
            </div>
          </div>

          {/* Pricing Cards Grid Skeleton */}
          <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-[#FAF8F5] rounded-2xl border border-[#E8E2D5] flex flex-col justify-between relative h-[380px]"
              >
                {/* Floating Badge Skeleton */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-10">
                  <div className="w-12 h-12 rounded-full bg-[#E8E2D5] border-2 border-white" />
                </div>

                <div>
                  {/* Card Header Skeleton */}
                  <div className="bg-[#E8E2D5] pt-9 pb-5 px-4 rounded-t-2xl flex flex-col items-center space-y-2">
                    <div className="h-5 bg-[#D8D0C0] rounded w-28" />
                    <div className="h-6 bg-[#D8D0C0] rounded w-20" />
                    <div className="h-3 bg-[#D8D0C0] rounded w-16" />
                  </div>

                  {/* Features List Skeleton */}
                  <div className="px-5 py-6 space-y-4">
                    {[1, 2, 3, 4].map((f) => (
                      <div key={f} className="flex items-center gap-2.5">
                        <div className="w-4 h-4 rounded-full bg-[#E8E2D5] shrink-0" />
                        <div className="h-3 bg-[#E8E2D5] rounded w-full" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Button Skeleton */}
                <div className="p-4 sm:p-5 pt-0">
                  <div className="w-full bg-[#E8E2D5] h-9 rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: Benefits + Contact Form Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Benefits Skeleton */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="h-6 bg-[#E8E2D5] rounded w-52" />
              <div className="flex items-center gap-1.5">
                <span className="w-8 h-[2px] bg-[#E8E2D5]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#E8E2D5]" />
                <span className="w-8 h-[2px] bg-[#E8E2D5]" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((b) => (
                <div
                  key={b}
                  className="bg-white rounded-xl border border-[#EFEAE1] p-4.5 text-center flex flex-col items-center space-y-2.5 shadow-2xs"
                >
                  <div className="w-10 h-10 rounded-full bg-[#E8E2D5]" />
                  <div className="h-4 bg-[#E8E2D5] rounded w-24" />
                  <div className="h-3 bg-[#E8E2D5] rounded w-full" />
                  <div className="h-3 bg-[#E8E2D5] rounded w-4/5" />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Contact Form Skeleton */}
          <aside className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-[#EFEAE1] p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-col items-center space-y-2 mb-2">
                <div className="h-5 bg-[#E8E2D5] rounded w-44" />
                <div className="w-12 h-[2px] bg-[#E8E2D5]" />
              </div>

              {[1, 2, 3, 4, 5].map((input) => (
                <div key={input} className="space-y-1">
                  <div className="h-3 bg-[#E8E2D5] rounded w-16" />
                  <div className="h-8 bg-[#FAF8F5] border border-[#E8E2D5] rounded-lg w-full" />
                </div>
              ))}

              <div className="h-10 bg-[#E8E2D5] rounded-lg w-full mt-4" />
            </div>
          </aside>

        </div>

      </div>
    </section>
  );
}