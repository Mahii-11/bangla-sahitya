export const EventSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col animate-pulse">
      {/* Image Skeleton */}
      <div className="h-48 w-full bg-gray-200" />

      {/* Content Skeleton */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          {/* Attendees Skeleton */}
          <div className="h-3 bg-gray-200 rounded w-1/3" />
          
          {/* Title Skeleton */}
          <div className="h-5 bg-gray-200 rounded w-3/4" />
          
          {/* Description Skeleton */}
          <div className="space-y-1.5 pt-1">
            <div className="h-3 bg-gray-200 rounded w-full" />
            <div className="h-3 bg-gray-200 rounded w-2/3" />
          </div>
        </div>

        {/* Footer Skeleton */}
        <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
          <div className="h-3 bg-gray-200 rounded w-1/3" />
          <div className="h-3 bg-gray-200 rounded w-1/4" />
        </div>
      </div>
    </div>
  );
};