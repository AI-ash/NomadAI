"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Landmark, UtensilsCrossed, ShoppingBag, Plus, Check, Link as LinkIcon, Compass } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import type { Highlights, Highlight as BaseHighlight } from "@/ai/flows/generate-location-overview";
import { useTripStore } from "@/store/use-trip-store";

function HighlightCard({ highlight, category }: { highlight: BaseHighlight, category: 'Attractions' | 'Restaurants' | 'Shopping' }) {
  const { highlights: selectedHighlights, addHighlight, removeHighlight } = useTripStore();
  const isSelected = selectedHighlights.some(h => h.id === highlight.id);

  const handleToggle = () => {
    if (isSelected) {
      removeHighlight(highlight.id);
    } else {
      addHighlight({ ...highlight, category });
    }
  };

  return (
    <Card className="overflow-hidden group flex flex-col shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={highlight.imageUrl}
            alt={highlight.title}
            width={600}
            height={400}
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={highlight.imageHint}
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>
        <CardContent className="p-4 flex-1 flex flex-col justify-between bg-card">
          <div className="space-y-1">
            <h3 className="font-bold text-lg leading-tight">{highlight.title}</h3>
            <p className="text-sm text-muted-foreground min-h-[60px]">{highlight.teaser}</p>
          </div>
          <div className="flex justify-between items-center pt-4">
            <Button asChild variant="ghost" size="sm" className="-ml-3 text-muted-foreground hover:text-primary">
              <Link href={highlight.detailsUrl} target="_blank">
                <LinkIcon className="mr-2" />
                Details
              </Link>
            </Button>
            <Button
              variant={isSelected ? 'default' : 'outline'}
              size="sm"
              onClick={handleToggle}
              className="transition-colors"
            >
              {isSelected ? <Check className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
              {isSelected ? "Added" : "Add to plan"}
            </Button>
          </div>
        </CardContent>
    </Card>
  );
}


export default function HighlightsBrowser({ location, highlights }: { location: string, highlights?: Highlights }) {

  return (
    <div className="space-y-8 py-8 md:py-12 bg-background rounded-2xl">
      <div className="text-center px-4">
        <div className="flex items-center justify-center gap-3 text-primary">
          <Compass/>
          <h2 className="text-3xl font-bold tracking-tight">Explore Highlights</h2>
        </div>
        <p className="mt-2 text-base md:text-lg text-muted-foreground">Select your favorite spots to build your custom itinerary.</p>
      </div>

      <div className="px-2 sm:px-6">
        <Tabs defaultValue="attractions" className="w-full">
          <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 h-auto sm:h-12">
            <TabsTrigger value="attractions" className="py-2.5">
              <Landmark className="mr-2" /> Attractions
            </TabsTrigger>
            <TabsTrigger value="restaurants" className="py-2.5">
              <UtensilsCrossed className="mr-2" /> Restaurants
            </TabsTrigger>
            <TabsTrigger value="shopping" className="py-2.5">
              <ShoppingBag className="mr-2" /> Shopping
            </TabsTrigger>
          </TabsList>
          <TabsContent value="attractions" className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights?.attractions.map((item) => (
              <HighlightCard key={item.id} highlight={item} category="Attractions" />
            ))}
          </TabsContent>
          <TabsContent value="restaurants" className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights?.restaurants.map((item) => (
              <HighlightCard key={item.id} highlight={item} category="Restaurants" />
            ))}
          </TabsContent>
          <TabsContent value="shopping" className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights?.shopping.map((item) => (
              <HighlightCard key={item.id} highlight={item} category="Shopping" />
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
