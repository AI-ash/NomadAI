import { generateLocationOverview } from '@/ai/flows/generate-location-overview';
import { Skeleton } from '@/components/ui/skeleton';
import { Suspense } from 'react';
import TravelClientPage from './page';

function AIInfoSkeleton() {
  return (
    <div className="space-y-8">
      {/* History Skeleton */}
      <div className="w-full">
        <Skeleton className="h-96 w-full rounded-lg" />
      </div>
      {/* Fun Facts Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Skeleton className="h-64 w-full rounded-lg" />
        <Skeleton className="h-64 w-full rounded-lg" />
      </div>
    </div>
  );
}


function LoadingFallback({ location }: { location: string }) {
  return (
    <div className="container py-8">
      <div className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold">
          Welcome to {location}
        </h1>
        <p className="text-muted-foreground text-lg mt-2">
          Discover the stories and secrets of your next destination.
        </p>
      </div>
      <div className="mb-12">
        <AIInfoSkeleton />
      </div>
      <div className="mt-12">
        <Skeleton className="h-[400px] w-full" />
      </div>
    </div>
  );
}

export default async function TravelPage({
  params,
}: {
  params: { location: string };
}) {
  const location = decodeURIComponent(params.location);

  return (
    <Suspense fallback={<LoadingFallback location={location} />}>
      <LocationInformation location={location} />
    </Suspense>
  );
}

async function LocationInformation({ location }: { location: string }) {
  const overview = await generateLocationOverview({ location });

  return <TravelClientPage location={location} overview={overview} />;
}
