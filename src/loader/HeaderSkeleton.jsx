export const HeaderSkeleton = () => {
  return (
    <header className="sticky top-0 z-40 bg-[#FDF9F0] backdrop-blur-md border-b border-[#13211C]/5 shadow-xs animate-pulse">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-2">
          
          {/* Logo Skeleton */}
          <div className="flex items-center flex-shrink-0">
            <div className="h-12 w-28 md:h-16 md:w-36 lg:h-20 lg:w-44 bg-gray-300/60 rounded-md" />
          </div>

          {/* Center: Desktop Nav Links Skeleton */}
          <div className="hidden md:flex items-center space-x-3 lg:space-x-6 xl:space-x-8 flex-shrink min-w-0">
            {[...Array(6)].map((_, index) => (
              <div 
                key={index} 
                className="h-4 w-12 lg:w-16 bg-gray-300/60 rounded-md" 
              />
            ))}
          </div>

          {/* Right: CTA Button Skeleton */}
          <div className="hidden sm:flex items-center flex-shrink-0 ml-1">
            <div className="h-8 md:h-9 w-16 md:w-20 bg-gray-300/60 rounded-[8px]" />
          </div>

          {/* Mobile Hamburger Menu Icon Skeleton */}
          <div className="flex md:hidden items-center gap-2.5">
            <div className="w-9 h-9 bg-gray-300/60 rounded-md" />
          </div>

        </div>
      </div>
    </header>
  );
};

export default HeaderSkeleton;