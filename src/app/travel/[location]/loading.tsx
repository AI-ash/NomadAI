import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="container py-8">
      <div className="mb-6">
        <Skeleton className="h-10 w-1/2" />
        <Skeleton className="h-6 w-1/3 mt-2" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Itinerary Form Skeleton */}
          <Skeleton className="h-[200px] w-full" />
        </div>
        <div className="lg:col-span-1 space-y-8">
          {/* Fun Fact Skeleton */}
          <Skeleton className="h-[250px] w-full" />
          {/* History Skeleton */}
          <Skeleton className="h-[300px] w-full" />
          {/* Highlights Skeleton */}
          <Skeleton className="h-[400px] w-full" />
        </div>
      </div>
    </div>
  );
}
