// src/app/travel/[location]/page.tsx
'use client';
import { useEffect } from 'react';
import Image from 'next/image';
import type { LocationOverview } from '@/ai/flows/generate-location-overview';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, ScrollText } from 'lucide-react';
import HighlightsBrowser from '@/components/highlights-browser';
import { useTripStore } from '@/store/use-trip-store';

function AIGeneratedContent({ overview }: { overview: LocationOverview }) {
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
          <div className="prose prose-sm dark:prose-invert max-h-48 overflow-y-auto text-muted-foreground">
            {overview.history.text}
          </div>
        </CardContent>
      </Card>
    </>
  );
}

export default function TravelClientPage({
  location,
  overview,
}: {
  location: string;
  overview: LocationOverview;
}) {
  const setLocation = useTripStore((state) => state.setLocation);

  useEffect(() => {
    // Set the location in the global store when the page loads
    if (location) {
      setLocation(location);
    }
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
        <div className="lg:col-span-2">
          <HighlightsBrowser
            location={location}
            highlights={overview.highlights}
          />
        </div>
        <div className="lg:col-span-1 space-y-8">
          <AIGeneratedContent overview={overview} />
        </div>
      </div>
    </div>
  );
}
