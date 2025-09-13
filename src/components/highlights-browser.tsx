"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Landmark, UtensilsCrossed, ShoppingBag, Plus, Check, Link as LinkIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import type { Highlight as BaseHighlight, Highlights } from "@/ai/flows/generate-location-overview";
import { useTripStore, Highlight } from "@/store/use-trip-store";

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
    <Card className="overflow-hidden group flex flex-col shadow-md hover:shadow-xl transition-shadow duration-300">
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={highlight.imageUrl}
            alt={highlight.title}
            width={600}
            height={400}
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={highlight.imageHint}
          />
        </div>
        <CardContent className="p-4 flex-1 flex flex-col justify-between">
          <div className="space-y-2">
            <h3 className="font-bold text-lg font-headline leading-tight">{highlight.title}</h3>
            <p className="text-sm text-muted-foreground min-h-[60px]">{highlight.teaser}</p>
          </div>
          <div className="flex justify-between items-center pt-4">
            <Button asChild variant="ghost" size="sm" className="-ml-3">
              <Link href={highlight.detailsUrl} target="_blank">
                <LinkIcon className="mr-2" />
                Details
              </Link>
            </Button>
            <Button
              variant={isSelected ? 'secondary' : 'outline'}
              size="sm"
              onClick={handleToggle}
              className="transition-colors"
            >
              {isSelected ? <Check className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
              {isSelected ? "Added" : "Add"}
            </Button>
          </div>
        </CardContent>
    </Card>
  );
}


export default function HighlightsBrowser({ location, highlights }: { location: string, highlights?: Highlights }) {

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-center">Ready to Plan? Explore Highlights</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <Tabs defaultValue="attractions" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="attractions">
                  <Landmark className="mr-2 h-4 w-4" /> Attractions
                </TabsTrigger>
                <TabsTrigger value="restaurants">
                  <UtensilsCrossed className="mr-2 h-4 w-4" /> Restaurants
                </TabsTrigger>
                <TabsTrigger value="shopping">
                  <ShoppingBag className="mr-2 h-4 w-4" /> Shopping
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
          </CardContent>
      </Card>
    </div>
  );
}
