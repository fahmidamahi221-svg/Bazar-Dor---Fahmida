import SkeletonCard from "@/components/UI/SkeletonCard";

export default function Loading() {
  return (
    <div className="space-y-8">
      <div className="h-48 bg-gray-200 rounded-3xl animate-pulse" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {[...Array(9)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
}