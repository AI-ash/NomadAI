"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getPersonalizedItinerary, ItineraryState } from "@/app/actions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { CalendarIcon, Loader2, Sparkles } from "lucide-react";
import { Calendar } from "./ui/calendar";
import { format } from "date-fns";
import { Input } from "./ui/input";
import { useEffect, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { cn } from "@/lib/utils";

const interests = [
  { id: "history", label: "History" },
  { id: "art", label: "Art & Culture" },
  { id: "food", label: "Food" },
  { id: "nature", label: "Nature & Parks" },
  { id: "shopping", label: "Shopping" },
  { id: "nightlife", label: "Nightlife" },
];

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
  const [state, dispatch] = useFormState(getPersonalizedItinerary, initialState);
  const [date, setDate] = useState<Date>();

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <form action={dispatch}>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Create Your Personalized Itinerary</CardTitle>
            <CardDescription>Tell us your preferences and we'll craft the perfect trip for you.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <input type="hidden" name="location" value={location} />
            
            {/* Interests */}
            <div className="space-y-2">
              <Label className="font-bold">Interests</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {interests.map((interest) => (
                  <div key={interest.id} className="flex items-center space-x-2">
                    <Checkbox id={interest.id} name="interests" value={interest.label} />
                    <Label htmlFor={interest.id} className="font-normal text-sm">{interest.label}</Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Date and Duration */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="travelDate" className="font-bold">Travel Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <input type="hidden" name="travelDate" value={date ? format(date, 'yyyy-MM-dd') : ''} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration" className="font-bold">Duration (days)</Label>
                <Input id="duration" name="duration" type="number" placeholder="e.g., 3" min="1" defaultValue={3} />
              </div>
            </div>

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
