export default function AboutTopSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto items-stretch justify-center p-4 animate-pulse">
      {[1, 2, 3].map((item) => (
        <div 
          key={item} 
          className="flex flex-col items-center sm:last:col-span-2 lg:last:col-span-1 w-full"
        >
          {/* Outer Card Box */}
          <div className="relative w-full max-w-[280px] h-[320px] rounded-[32px] p-2 bg-slate-200/80 shadow-md flex flex-col">
            
            {/* Inner Content Box */}
            <div className="relative rounded-[24px] bg-slate-100 p-5 flex-1 flex flex-col items-center justify-start border border-slate-200/60">
              
              {/* Icon Placeholder */}
              <div className="h-16 w-16 rounded-full bg-slate-200 shrink-0 mb-5" />

              {/* Title Placeholder */}
              <div className="h-5 bg-slate-200 rounded-md w-3/4 mb-4" />

              {/* Text Lines Placeholder */}
              <div className="w-full space-y-2.5 px-1">
                <div className="h-3 bg-slate-200 rounded w-full" />
                <div className="h-3 bg-slate-200 rounded w-5/6 mx-auto" />
                <div className="h-3 bg-slate-200 rounded w-4/5 mx-auto" />
                <div className="h-3 bg-slate-200 rounded w-2/3 mx-auto" />
              </div>

            </div>
          </div>
        </div>
      ))}
    </div>
  );
}