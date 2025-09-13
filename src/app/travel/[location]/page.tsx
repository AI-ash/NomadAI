// src/app/travel/[location]/page.tsx
'use client';
import { useEffect } from 'react';
import Image from 'next/image';
import type { LocationOverview } from '@/ai/flows/generate-location-overview';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, ScrollText } from 'lucide-react';
import HighlightsBrowser from '@/components/highlights-browser';
import { useTripStore } from '@/store/use-trip-store';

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
      <div className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold">
          Welcome to {location}
        </h1>
        <p className="text-muted-foreground text-lg mt-2">
          Discover the stories and secrets of your next destination.
        </p>
      </div>

      <div className="space-y-12">
        {/* History Section */}
        <Card className="shadow-lg overflow-hidden w-full">
          <div className="grid grid-cols-1 md:grid-cols-2">
             <div className="p-6 flex flex-col justify-center">
                <CardHeader className="p-0 pb-4">
                  <div className="flex items-center gap-4">
                    <ScrollText className="h-6 w-6 text-accent" />
                    <CardTitle className="font-headline text-2xl">A Glimpse into History</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="prose prose-sm dark:prose-invert text-muted-foreground max-h-96 overflow-y-auto">
                    <p>{overview.history.text}</p>
                  </div>
                </CardContent>
             </div>
             <div className="relative min-h-[250px] md:min-h-0">
                <Image
                  src={overview.history.imageUrl}
                  alt="Historic visual of the location"
                  fill
                  className="object-cover"
                  data-ai-hint={overview.history.imageHint}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
          </div>
        </Card>

        {/* Fun Facts Section */}
        <div className="space-y-6">
           <div className="flex items-center gap-4">
              <Lightbulb className="h-6 w-6 text-accent" />
              <h2 className="font-headline text-2xl font-bold">Fun Facts</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {overview.funFacts.map((fact, index) => (
                    <Card key={index} className="shadow-lg overflow-hidden flex flex-col">
                        <div className="relative h-48 w-full">
                           <Image
                                src={fact.imageUrl}
                                alt={`Fun fact about ${location}`}
                                fill
                                className="object-cover"
                                data-ai-hint={fact.imageHint}
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                        </div>
                        <CardContent className="p-4 flex-1">
                             <p className="text-sm text-muted-foreground">{fact.text}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>

        {/* Highlights Section */}
        <HighlightsBrowser
          location={location}
          highlights={overview.highlights}
        />
      </div>
    </div>
  );
}
