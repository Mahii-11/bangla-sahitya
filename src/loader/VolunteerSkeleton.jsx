export default function VolunteerSkeleton() {
  return (
    <section className="bg-[#FBF8F3] text-[#13211C] py-8 sm:py-12 px-4 sm:px-6 md:px-8 font-body-bn">
      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT MAIN AREA SKELETON */}
          <div className="lg:col-span-8 flex flex-col space-y-10 animate-pulse">
            
            {/* 1. Roles Skeleton */}
            <div>
              <div className="flex flex-col items-center mb-6">
                <div className="w-48 h-6 bg-gray-200 rounded mb-2"></div>
                <div className="w-24 h-1.5 bg-gray-200 rounded"></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-white rounded-xl border border-[#EFEAE1] p-5 flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-gray-200 mb-3.5"></div>
                    <div className="w-28 h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="w-full h-8 bg-gray-100 rounded"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Why Volunteer Skeleton */}
            <div>
              <div className="flex flex-col items-center mb-6">
                <div className="w-36 h-6 bg-gray-200 rounded mb-2"></div>
                <div className="w-20 h-1.5 bg-gray-200 rounded"></div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="bg-white rounded-xl border border-[#EFEAE1] p-4 flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-gray-200 mb-3"></div>
                    <div className="w-20 h-3.5 bg-gray-200 rounded mb-1"></div>
                    <div className="w-full h-6 bg-gray-100 rounded"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Testimonials Skeleton */}
            <div>
              <div className="flex flex-col items-center mb-6">
                <div className="w-40 h-6 bg-gray-200 rounded mb-2"></div>
                <div className="w-20 h-1.5 bg-gray-200 rounded"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-xl border border-[#EFEAE1] p-4.5 flex flex-col justify-between h-36">
                    <div className="w-full h-12 bg-gray-100 rounded"></div>
                    <div className="flex items-center gap-2.5 pt-3 border-t border-[#F2ECE1]">
                      <div className="w-8 h-8 rounded-full bg-gray-200"></div>
                      <div className="space-y-1">
                        <div className="w-20 h-3 bg-gray-200 rounded"></div>
                        <div className="w-14 h-2 bg-gray-100 rounded"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT SIDEBAR FORM SKELETON */}
          <aside className="lg:col-span-4 animate-pulse">
            <div className="bg-white rounded-2xl border border-[#EFEAE1] p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-col items-center mb-5">
                <div className="w-28 h-6 bg-gray-200 rounded mb-2"></div>
                <div className="w-16 h-1 bg-gray-200 rounded"></div>
              </div>
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div key={i} className="space-y-1.5">
                  <div className="w-20 h-3 bg-gray-200 rounded"></div>
                  <div className="w-full h-9 bg-gray-100 rounded-lg"></div>
                </div>
              ))}
              <div className="w-full h-10 bg-gray-200 rounded-lg mt-2"></div>
            </div>
          </aside>

        </div>
      </div>
    </section>
  );
}