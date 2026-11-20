export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl p-4 border border-gray-100 animate-pulse space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gray-200 rounded-xl" />
        <div className="space-y-2 flex-1">
          <div className="h-4 bg-gray-200 rounded w-3/4" />
          <div className="h-3 bg-gray-200 rounded w-1/2" />
        </div>
      </div>
      <div className="pt-3 border-t border-gray-50 flex justify-between items-end">
        <div className="h-6 bg-gray-200 rounded w-1/3" />
        <div className="h-5 bg-gray-200 rounded w-1/4" />
      </div>
    </div>
  );
}