export default function ContactSectionSkeleton() {
  return (
    <section className="bg-[#FBF8F3] py-8 sm:py-12 px-4 sm:px-6 md:px-8 font-body-bn animate-pulse">
      <div className="max-w-[1320px] mx-auto space-y-10 sm:space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column Skeleton (Contact Info) */}
          <div className="lg:col-span-4 xl:col-span-4 flex flex-col space-y-6">
            {/* Title Skeleton */}
            <div className="h-7 bg-[#EFEAE1] rounded-md w-3/4 mb-2"></div>

            {/* Card Container */}
            <div className="bg-white rounded-2xl border border-[#EFEAE1] p-5 sm:p-6 space-y-6 shadow-2xs">
              
              {/* Item 1: Address */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#EFEAE1] shrink-0"></div>
                <div className="space-y-2 flex-1">
                  <div className="h-4 bg-[#EFEAE1] rounded w-1/3"></div>
                  <div className="h-3 bg-[#EFEAE1] rounded w-full"></div>
                  <div className="h-3 bg-[#EFEAE1] rounded w-2/3"></div>
                </div>
              </div>

              {/* Item 2: Phone */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#EFEAE1] shrink-0"></div>
                <div className="space-y-2 flex-1">
                  <div className="h-4 bg-[#EFEAE1] rounded w-1/4"></div>
                  <div className="h-3 bg-[#EFEAE1] rounded w-1/2"></div>
                  <div className="h-3 bg-[#EFEAE1] rounded w-2/5"></div>
                </div>
              </div>

              {/* Item 3: Email */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#EFEAE1] shrink-0"></div>
                <div className="space-y-2 flex-1">
                  <div className="h-4 bg-[#EFEAE1] rounded w-1/4"></div>
                  <div className="h-3 bg-[#EFEAE1] rounded w-3/4"></div>
                  <div className="h-3 bg-[#EFEAE1] rounded w-2/3"></div>
                </div>
              </div>

              {/* Item 4: Website */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#EFEAE1] shrink-0"></div>
                <div className="space-y-2 flex-1">
                  <div className="h-4 bg-[#EFEAE1] rounded w-1/3"></div>
                  <div className="h-3 bg-[#EFEAE1] rounded w-1/2"></div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column Skeleton (Form) */}
          <div className="lg:col-span-8 xl:col-span-8 bg-white rounded-2xl border border-[#EFEAE1] p-6 sm:p-8 space-y-6 shadow-2xs">
            <div className="h-6 bg-[#EFEAE1] rounded w-1/3 mb-4"></div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="h-11 bg-[#EFEAE1] rounded-xl"></div>
              <div className="h-11 bg-[#EFEAE1] rounded-xl"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="h-11 bg-[#EFEAE1] rounded-xl"></div>
              <div className="h-11 bg-[#EFEAE1] rounded-xl"></div>
            </div>

            <div className="h-28 bg-[#EFEAE1] rounded-xl"></div>

            <div className="h-11 bg-[#EFEAE1] rounded-xl w-36"></div>
          </div>

        </div>
      </div>
    </section>
  );
}