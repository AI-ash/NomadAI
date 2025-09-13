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
    <div className="bg-secondary/20">
    <div className="container py-8 md:py-12">
      <div className="mb-8 md:mb-12 text-center animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">
          Welcome to {location}
        </h1>
        <p className="text-muted-foreground text-base md:text-xl mt-2 max-w-3xl mx-auto">
          Discover the stories, secrets, and must-see spots of your next destination.
        </p>
      </div>

      <div className="space-y-12 md:space-y-16">
        {/* History Section */}
        <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
            <div className="lg:col-span-2 relative aspect-video lg:aspect-[3/4] rounded-xl overflow-hidden shadow-2xl">
               <Image
                src={overview.history.imageUrl}
                alt={`Historic visual of ${location}`}
                fill
                className="object-cover"
                data-ai-hint={overview.history.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
            <div className="lg:col-span-3">
              <Card className="bg-transparent border-0 shadow-none">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <ScrollText className="h-8 w-8 text-accent" />
                    <CardTitle className="text-3xl font-bold tracking-tight">
                      A Glimpse into History
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-base md:prose-lg dark:prose-invert text-muted-foreground max-w-none">
                    <p>{overview.history.text}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>


        {/* Fun Facts Section */}
        <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center gap-4">
            <Lightbulb className="h-8 w-8 text-accent" />
            <h2 className="text-3xl font-bold tracking-tight">Did You Know?</h2>
          </div>
          <Carousel
             opts={{
                align: 'start',
                loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {overview.funFacts.map((fact, index) => (
                <CarouselItem
                  key={index}
                  className="sm:basis-1/2 lg:basis-1/3 pl-4"
                >
                  <Card className="shadow-lg overflow-hidden flex flex-col h-full transition-transform hover:-translate-y-2 duration-300">
                    <div className="relative aspect-video w-full">
                      <Image
                        src={fact.imageUrl}
                        alt={`Fun fact about ${location}`}
                        fill
                        className="object-cover"
                        data-ai-hint={fact.imageHint}
                      />
                    </div>
                    <CardContent className="p-4 flex-1">
                      <p className="text-base text-muted-foreground">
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
        <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <HighlightsBrowser
            location={location}
            highlights={overview.highlights}
          />
        </div>
      </div>
    </div>
    </div>
  );
}
