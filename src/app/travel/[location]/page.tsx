// src/app/travel/[location]/page.tsx
'use client';
import { useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, ScrollText } from 'lucide-react';
import HighlightsBrowser from '@/components/highlights-browser';
import { useTripStore } from '@/store/use-trip-store';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

// This type must be defined here as it can't be exported from a 'use server' file.
export interface LocationOverview {
  location: string;
  history: {
    text: string;
    imageUrl: string;
    imageHint: string;
  };
  funFacts: {
    text: string;
    imageUrl: string;
    imageHint: string;
  }[];
  highlights: {
    attractions: { id: string; title: string; teaser: string; imageUrl: string; imageHint: string; detailsUrl: string; }[];
    restaurants: { id: string; title: string; teaser: string; imageUrl: string; imageHint: string; detailsUrl: string; }[];
    shopping: { id: string; title: string; teaser: string; imageUrl: string; imageHint: string; detailsUrl: string; }[];
  };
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
                  <CardTitle className="font-headline text-2xl">
                    A Glimpse into History
                  </CardTitle>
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
                width={600}
                height={400}
                className="object-cover"
                data-ai-hint={overview.history.imageHint}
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
          <Carousel
             opts={{
                align: 'start',
                loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {overview.funFacts.map((fact, index) => (
                <CarouselItem
                  key={index}
                  className="md:basis-1/2 lg:basis-1/3"
                >
                  <Card className="shadow-lg overflow-hidden flex flex-col h-full m-1">
                    <div className="relative aspect-video w-full">
                      <Image
                        src={fact.imageUrl}
                        alt={`Fun fact about ${location}`}
                        width={600}
                        height={400}
                        className="object-cover"
                        data-ai-hint={fact.imageHint}
                      />
                    </div>
                    <CardContent className="p-4 flex-1">
                      <p className="text-sm text-muted-foreground">
                        {fact.text}
                      </p>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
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
