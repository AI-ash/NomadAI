'use client';
import { Suspense, useEffect } from 'react';
import Image from 'next/image';
import {
  generateLocationOverview,
  LocationOverview,
} from '@/ai/flows/generate-location-overview';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, ScrollText } from 'lucide-react';
import HighlightsBrowser from '@/components/highlights-browser';
import { Skeleton } from '@/components/ui/skeleton';
import { useTripStore } from '@/store/use-trip-store';


function AIGeneratedContent({
  overview,
}: {
  overview: LocationOverview;
}) {
  return (
    <>
      <Card className="shadow-lg overflow-hidden">
        <CardHeader className="flex-row items-center gap-4 space-y-0 pb-4">
          <Lightbulb className="h-6 w-6 text-accent" />
          <CardTitle className="font-headline text-xl">Fun Fact</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative h-48 w-full mb-4 rounded-md overflow-hidden">
            <Image
              src={overview.funFact.imageUrl}
              alt="Fun fact visual"
              fill
              className="object-cover"
              data-ai-hint={overview.funFact.imageHint}
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
          </div>
          <p className="text-muted-foreground">{overview.funFact.text}</p>
        </CardContent>
      </Card>
      <Card className="shadow-lg overflow-hidden">
        <CardHeader className="flex-row items-center gap-4 space-y-0 pb-4">
          <ScrollText className="h-6 w-6 text-accent" />
          <CardTitle className="font-headline text-xl">
            A Glimpse into History
          </CardTitle>
        </CardHeader>
        <CardContent>
           <div className="relative h-48 w-full mb-4 rounded-md overflow-hidden">
            <Image
              src={overview.history.imageUrl}
              alt="Historical visual"
              fill
              className="object-cover"
              data-ai-hint={overview.history.imageHint}
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
          </div>
          <p className="text-muted-foreground max-h-48 overflow-y-auto">
            {overview.history.text}
          </p>
        </CardContent>
      </Card>
    </>
  );
}

function AIInfoSkeleton() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-32" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-48 w-full mb-4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4 mt-2" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-48 w-full mb-4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full mt-2" />
          <Skeleton className="h-4 w-5/6 mt-2" />
        </CardContent>
      </Card>
      <Skeleton className="h-[400px] w-full" />
    </div>
  );
}

async function LocationInformation({ location }: { location: string }) {
  const overview = await generateLocationOverview({ location });
  return (
    <>
      <div className="lg:col-span-2">
        <HighlightsBrowser location={location} highlights={overview.highlights} />
      </div>
      <div className="lg:col-span-1 space-y-8">
        <AIGeneratedContent overview={overview} />
      </div>
    </>
  );
}

export default function TravelPage({
  params,
}: {
  params: { location: string };
}) {
  const location = decodeURIComponent(params.location);
  const setLocation = useTripStore(state => state.setLocation);

  useEffect(() => {
    setLocation(location);
  }, [location, setLocation]);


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
        <Suspense fallback={
          <>
            <div className="lg:col-span-2">
              <Skeleton className="h-[600px] w-full" />
            </div>
            <AIInfoSkeleton />
          </>
        }>
          <LocationInformation location={location} />
        </Suspense>
      </div>
    </div>
  );
}
