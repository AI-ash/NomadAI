"use client";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Landmark, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { Highlight, Highlights, mockHighlights } from "@/data/mock-highlights";

function HighlightCard({ highlight }: { highlight: Highlight }) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 duration-300">
      <CardContent className="p-0">
        <div className="relative h-40 w-full">
          <Image
            src={highlight.imageUrl}
            alt={highlight.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={highlight.imageHint}
          />
        </div>
        <div className="p-4">
            <h3 className="font-bold text-lg font-headline">{highlight.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{highlight.teaser}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function LocationHighlights({ location }: { location: string }) {
  const highlights: Highlights | undefined = mockHighlights[location.toLowerCase()];

  if (!highlights) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Location Highlights</CardTitle>
            </CardHeader>
            <CardContent>
                <p>No highlights available for this location yet.</p>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Location Highlights</CardTitle>
      </CardHeader>
      <CardContent>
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
          <TabsContent value="attractions" className="mt-4 space-y-4">
            {highlights.attractions.map((item) => (
              <HighlightCard key={item.id} highlight={item} />
            ))}
          </TabsContent>
          <TabsContent value="restaurants" className="mt-4 space-y-4">
            {highlights.restaurants.map((item) => (
              <HighlightCard key={item.id} highlight={item} />
            ))}
          </TabsContent>
          <TabsContent value="shopping" className="mt-4 space-y-4">
            {highlights.shopping.map((item) => (
              <HighlightCard key={item.id} highlight={item} />
            ))}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
