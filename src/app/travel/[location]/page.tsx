import { Suspense } from 'react';
import { generateFunFact } from "@/ai/flows/generate-fun-fact";
import { generateLocationHistory } from "@/ai/flows/generate-location-history";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, ScrollText } from "lucide-react";
import ItineraryGenerator from "@/components/itinerary-generator";
import LocationHighlights from "@/components/location-highlights";
import { Skeleton } from '@/components/ui/skeleton';

async function FunFact({ location }: { location: string }) {
  const funFact = await generateFunFact(location);
  return (
    <Card className="shadow-lg">
      <CardHeader className="flex-row items-center gap-4 space-y-0">
        <Lightbulb className="h-6 w-6 text-accent" />
        <CardTitle className="font-headline text-xl">Fun Fact</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{funFact}</p>
      </CardContent>
    </Card>
  );
}

async function LocationHistory({ location }: { location: string }) {
  const { history } = await generateLocationHistory({ location });
  return (
    <Card className="shadow-lg">
      <CardHeader className="flex-row items-center gap-4 space-y-0">
        <ScrollText className="h-6 w-6 text-accent" />
        <CardTitle className="font-headline text-xl">A Glimpse into History</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground max-h-48 overflow-y-auto">{history}</p>
      </CardContent>
    </Card>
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
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4 mt-2" />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-48" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full mt-2" />
                    <Skeleton className="h-4 w-5/6 mt-2" />
                </CardContent>
            </Card>
        </div>
    )
}

export default function TravelPage({ params }: { params: { location: string } }) {
  const location = decodeURIComponent(params.location);

  return (
    <div className="container py-8">
      <div className="mb-6">
        <h1 className="font-headline text-4xl font-bold">Welcome to {location}</h1>
        <p className="text-muted-foreground text-lg">Your next adventure starts here.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ItineraryGenerator location={location} />
        </div>
        <div className="lg:col-span-1 space-y-8">
            <Suspense fallback={<AIInfoSkeleton />}>
                <FunFact location={location} />
                <LocationHistory location={location} />
            </Suspense>
            <LocationHighlights location={location} />
        </div>
      </div>
    </div>
  );
}
