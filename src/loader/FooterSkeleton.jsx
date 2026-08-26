export default function FooterSkeleton() {
  return (
    <footer className="bg-[#0b331e] text-gray-200 text-sm font-sans pt-10 pb-4 px-4 md:px-12 relative overflow-hidden animate-pulse">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto">
        
        {/* Top Section: Newsletter Subscribe Skeleton */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-10">
          <div className="flex w-full md:w-auto max-w-xl">
            <div className="h-10 w-full md:w-96 bg-emerald-800/40 rounded-l-md" />
            <div className="h-10 w-28 bg-red-800/40 rounded-r-md" />
          </div>
        </div>
        
        {/* Privacy Note Skeleton */}
        <div className="flex items-center justify-center -mt-6 mb-10">
          <div className="h-3 bg-emerald-800/40 rounded w-80" />
        </div>

        {/* Divider */}
        <div className="border-t border-emerald-800/60 mb-8" />

        {/* Middle Section: 5 Columns Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-10 items-start">
          
          {/* Column 1: Left Logo & About */}
          <div className="flex flex-col items-start space-y-4">
            <div className="w-20 h-20 bg-emerald-800/40 rounded-md" />
            <div className="h-4 bg-emerald-800/60 rounded w-28" />
            <div className="space-y-2 w-full">
              <div className="h-3 bg-emerald-800/40 rounded w-full" />
              <div className="h-3 bg-emerald-800/40 rounded w-4/5" />
            </div>
            {/* Social Icons */}
            <div className="flex space-x-3 pt-2">
              <div className="w-8 h-8 rounded-full bg-emerald-800/50" />
              <div className="w-8 h-8 rounded-full bg-emerald-800/50" />
              <div className="w-8 h-8 rounded-full bg-emerald-800/50" />
              <div className="w-8 h-8 rounded-full bg-emerald-800/50" />
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <div className="h-4 bg-yellow-600/40 rounded w-24 mb-4" />
            <div className="space-y-2.5">
              <div className="h-3 bg-emerald-800/40 rounded w-16" />
              <div className="h-3 bg-emerald-800/40 rounded w-24" />
              <div className="h-3 bg-emerald-800/40 rounded w-20" />
              <div className="h-3 bg-emerald-800/40 rounded w-14" />
              <div className="h-3 bg-emerald-800/40 rounded w-20" />
            </div>
          </div>

          {/* Column 3: Events */}
          <div>
            <div className="h-4 bg-yellow-600/40 rounded w-24 mb-4" />
            <div className="space-y-2.5">
              <div className="h-3 bg-emerald-800/40 rounded w-28" />
              <div className="h-3 bg-emerald-800/40 rounded w-24" />
              <div className="h-3 bg-emerald-800/40 rounded w-28" />
              <div className="h-3 bg-emerald-800/40 rounded w-20" />
            </div>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <div className="h-4 bg-yellow-600/40 rounded w-28 mb-3" />
            <div className="space-y-3">
              <div className="h-3 bg-emerald-800/40 rounded w-36" />
              <div className="h-3 bg-emerald-800/40 rounded w-32" />
              <div className="h-3 bg-emerald-800/40 rounded w-28" />
              <div className="h-3 bg-emerald-800/40 rounded w-32" />
            </div>
          </div>

          {/* Column 5: Right Logo & Tagline */}
          <div className="flex flex-col items-start space-y-4">
            <div className="w-36 h-12 bg-emerald-800/40 rounded-md" />
            <div className="space-y-2 w-full">
              <div className="h-3 bg-emerald-800/40 rounded w-full" />
              <div className="h-3 bg-emerald-800/40 rounded w-3/4" />
            </div>
          </div>

        </div>

        {/* Bottom Copyright Section */}
        <div className="border-t border-emerald-800/40 pt-4 flex justify-center">
          <div className="h-3 bg-emerald-800/40 rounded w-60" />
        </div>

      </div>
    </footer>
  );
}