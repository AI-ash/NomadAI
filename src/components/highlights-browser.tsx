"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Landmark, UtensilsCrossed, ShoppingBag, Plus, Check, Link as LinkIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import type { Highlight, Highlights } from "@/ai/flows/generate-location-overview";


function HighlightCard({ highlight }: { highlight: Highlight }) {
  const id = `highlight-${highlight.id}`;
  return (
    <Card className="overflow-hidden group flex flex-col">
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
        <CardContent className="p-4 flex-1 flex flex-col justify-between">
          <div className="space-y-2">
            <h3 className="font-bold text-xl font-headline">{highlight.title}</h3>
            <p className="text-sm text-muted-foreground min-h-[40px]">{highlight.teaser}</p>
          </div>
          <div className="flex justify-between items-center pt-4">
            <Button asChild variant="ghost" size="sm" className="-ml-3">
              <Link href={highlight.detailsUrl} target="_blank">
                <LinkIcon className="mr-2" />
                Details
              </Link>
            </Button>
            <Label
              htmlFor={id}
              className="flex items-center gap-2 text-sm font-medium rounded-md px-3 h-9 border border-input bg-background hover:bg-accent hover:text-accent-foreground has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:checked]:border-primary-foreground cursor-pointer transition-colors"
            >
              <Plus className="h-4 w-4 has-[:checked]:hidden" />
              <Check className="h-4 w-4 hidden has-[:checked]:block" />
              <span className="has-[:checked]:hidden">Add</span>
              <span className="hidden has-[:checked]:block">Added</span>
              <Checkbox id={id} name="highlights" value={highlight.title} className="sr-only"/>
            </Label>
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
            <CardTitle className="font-headline text-2xl">Explore {location}</CardTitle>
            <CardDescription>Select the places you'd like to visit. You can finalize your trip on the 'Plan Trip' page.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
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
              <TabsContent value="attractions" className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {highlights?.attractions.map((item) => (
                  <HighlightCard key={item.id} highlight={item} />
                ))}
              </TabsContent>
              <TabsContent value="restaurants" className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {highlights?.restaurants.map((item) => (
                  <HighlightCard key={item.id} highlight={item} />
                ))}
              </TabsContent>
              <TabsContent value="shopping" className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {highlights?.shopping.map((item) => (
                  <HighlightCard key={item.id} highlight={item} />
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
      </Card>
    </div>
  );
}
