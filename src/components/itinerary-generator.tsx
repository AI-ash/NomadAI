"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { getPersonalizedItinerary, ItineraryState } from "@/app/actions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Loader2, Sparkles, Landmark, UtensilsCrossed, ShoppingBag, Plus, Check, Link as LinkIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import type { Highlight, Highlights } from "@/ai/flows/generate-location-overview";


function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Itinerary
        </>
      )}
    </Button>
  );
}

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


export default function ItineraryGenerator({ location, highlights }: { location: string, highlights?: Highlights }) {
  const initialState: ItineraryState = {};
  const [state, formAction] = useActionState(getPersonalizedItinerary, initialState);

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <form action={formAction}>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Create Your Personalized Itinerary</CardTitle>
            <CardDescription>Select the places you'd like to visit, then generate your custom trip plan.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <input type="hidden" name="location" value={location} />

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

            {state.error && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      {state.itinerary && (
        <Card className="shadow-lg animate-in fade-in-50 duration-500">
           <CardHeader>
            <CardTitle className="font-headline text-2xl">Your Custom Itinerary for {location}</CardTitle>
            <CardDescription>Have a look at your AI-generated travel plan.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap font-body">
                {state.itinerary}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
