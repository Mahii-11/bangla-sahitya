import ValuesSkeleton from './ValuesSkeleton';

export default function AboutSkeleton() {
  return (
    <section className="bg-[#FAF7F2] py-12 px-4 sm:px-6 lg:px-12 font-sans animate-pulse">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* ১. আমাদের মূল্যবোধ (Values Skeleton) */}
        <ValuesSkeleton />

        {/* ৩. আমাদের টিম (Team Skeleton) */}
        <div className="space-y-6">
          {/* Title Placeholder */}
          <div className="text-center space-y-2">
            <div className="h-5 sm:h-6 bg-slate-200/80 rounded-md w-32 mx-auto" />
            <div className="w-12 h-0.5 bg-slate-300 mx-auto rounded-full" />
          </div>

          {/* Team Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {[1, 2, 3, 4, 5].map((item) => (
              <div 
                key={item} 
                className="bg-[#F3EFEA] border border-[#E8E1D5] rounded-xl p-4 flex flex-col items-center text-center space-y-3 shadow-sm"
              >
                {/* Image Box Skeleton */}
                <div className="w-full h-48 rounded-lg bg-slate-200" />
                
                {/* Name & Role Skeleton */}
                <div className="space-y-2 w-full flex flex-col items-center">
                  <div className="h-4 bg-slate-200 rounded w-3/4" />
                  <div className="h-3 bg-slate-200 rounded w-1/2" />
                </div>

                {/* Social Icons Skeleton */}
                <div className="flex items-center space-x-3 pt-1">
                  <div className="w-7 h-7 rounded-full bg-slate-200" />
                  <div className="w-7 h-7 rounded-full bg-slate-200" />
                  <div className="w-7 h-7 rounded-full bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}