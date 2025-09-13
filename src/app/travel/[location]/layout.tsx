import { generateLocationOverview } from '@/ai/flows/generate-location-overview';
import { Skeleton } from '@/components/ui/skeleton';
import { Suspense } from 'react';
import TravelClientPage from './page';

function AIInfoSkeleton() {
  return (
    <div className="space-y-8">
      <Skeleton className="h-[250px] w-full" />
      <Skeleton className="h-[300px] w-full" />
    </div>
  );
}


function LoadingFallback({ location }: { location: string }) {
  return (
    <div className="container py-8">
      <div className="mb-6">
        <h1 className="font-headline text-4xl font-bold">
          Welcome to {location}
        </h1>
        <p className="text-muted-foreground text-lg">
          Your next adventure starts here.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Skeleton className="h-[600px] w-full" />
        </div>
        <AIInfoSkeleton />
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
