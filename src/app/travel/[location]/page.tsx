// src/app/travel/[location]/page.tsx
'use client';
import { useEffect } from 'react';
import Image from 'next/image';
import type { LocationOverview } from '@/ai/flows/generate-location-overview';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, ScrollText } from 'lucide-react';
import HighlightsBrowser from '@/components/highlights-browser';
import { useTripStore } from '@/store/use-trip-store';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

function AIGeneratedContent({ overview }: { overview: LocationOverview }) {
  const content = [
    {
      id: 'history',
      title: 'A Glimpse into History',
      icon: ScrollText,
      imageUrl: overview.history.imageUrl,
      imageHint: overview.history.imageHint,
      text: overview.history.text,
    },
    {
      id: 'funfact',
      title: 'Fun Fact',
      icon: Lightbulb,
      imageUrl: overview.funFact.imageUrl,
      imageHint: overview.funFact.imageHint,
      text: overview.funFact.text,
    },
  ]
  return (
     <Carousel
      opts={{
        align: "start",
      }}
      className="w-full"
    >
      <CarouselContent>
        {content.map((item) => (
          <CarouselItem key={item.id} className="md:basis-1/2">
            <div className="p-1 h-full">
              <Card className="shadow-lg overflow-hidden flex flex-col h-full">
                <CardHeader className="flex-row items-center gap-4 space-y-0 pb-4">
                  <item.icon className="h-6 w-6 text-accent" />
                  <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col flex-1 p-4 pt-0">
                  <div className="relative h-48 w-full mb-4 rounded-md overflow-hidden">
                    <Image
                      src={item.imageUrl}
                      alt={`${item.title} visual`}
                      fill
                      className="object-cover"
                      data-ai-hint={item.imageHint}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="prose prose-sm dark:prose-invert max-h-48 overflow-y-auto text-muted-foreground flex-1">
                    <p>{item.text}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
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
      <div className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold">
          Welcome to {location}
        </h1>
        <p className="text-muted-foreground text-lg mt-2">
          Discover the stories and secrets of your next destination.
        </p>
      </div>

      <div className="mb-12">
        <AIGeneratedContent overview={overview} />
      </div>

      <div className="space-y-8">
          <HighlightsBrowser
            location={location}
            highlights={overview.highlights}
          />
      </div>
    </div>
  );
}
