"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { getPersonalizedItinerary, ItineraryState } from "@/app/actions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Loader2, Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";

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

export default function ItineraryGenerator({ location }: { location: string }) {
  const initialState: ItineraryState = {};
  const [state, formAction] = useActionState(getPersonalizedItinerary, initialState);

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <form action={formAction}>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Create Your Personalized Itinerary</CardTitle>
            <CardDescription>Click the button below to generate a trip plan based on the highlights.</CardDescription>
          </CardHeader>
          <CardContent>
            <input type="hidden" name="location" value={location} />
            {/* In the future, selected highlights will be passed here */}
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
