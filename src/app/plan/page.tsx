// src/app/plan/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useActionState } from 'react';
import { getPersonalizedItinerary } from '@/app/actions';
import { useTripStore } from '@/store/use-trip-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Calendar as CalendarIcon, Info } from 'lucide-react';
import { SubmitButton } from '@/components/submit-button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format, addDays } from 'date-fns';
import { DateRange } from 'react-day-picker';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import ItineraryTimeline from '@/components/itinerary-timeline';

const initialState = {};

export default function PlanPage() {
  const [state, formAction] = useActionState(getPersonalizedItinerary, initialState);
  const { location, highlights, setLocation } = useTripStore();
  const [isClient, setIsClient] = useState(false);
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 4),
  });

  useEffect(() => {
    setIsClient(true);
    const storedLocation = useTripStore.getState().location;
    if (storedLocation) {
        setLocation(storedLocation);
    }
  }, [setLocation]);

  if (!isClient) {
    return null; // or a loading skeleton
  }

  return (
    <div className="container py-8">
      <div className="mb-6">
        <h1 className="font-headline text-4xl font-bold">Plan Your Trip</h1>
        <p className="text-muted-foreground text-lg">
          Review your selections and generate your personalized itinerary.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Trip Details</CardTitle>
              <CardDescription>
                Confirm your destination and selections below.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form action={formAction} className="space-y-4">
                <Input type="hidden" name="location" value={location} />
                {highlights.map((h) => (
                  <Input type="hidden" key={h.id} name="highlights" value={h.title} />
                ))}
                 {date?.from && <Input type="hidden" name="startDate" value={format(date.from, 'yyyy-MM-dd')} />}
                {date?.to && <Input type="hidden" name="endDate" value={format(date.to, 'yyyy-MM-dd')} />}
                
                <div>
                  <h3 className="font-medium mb-2">Location</h3>
                  <p className="text-muted-foreground">{location || 'No location selected'}</p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-medium">Trip Dates</h3>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          id="date"
                          variant={'outline'}
                          className={cn(
                            'w-full justify-start text-left font-normal',
                            !date && 'text-muted-foreground'
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date?.from ? (
                            date.to ? (
                              <>
                                {format(date.from, 'LLL dd, y')} -{' '}
                                {format(date.to, 'LLL dd, y')}
                              </>
                            ) : (
                              format(date.from, 'LLL dd, y')
                            )
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          initialFocus
                          mode="range"
                          defaultMonth={date?.from}
                          selected={date}
                          onSelect={setDate}
                          numberOfMonths={2}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-medium">Trip Pace</h3>
                     <RadioGroup defaultValue="Moderate" name="tripPace" className="flex space-x-4">
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Relaxed" id="r1" />
                            <Label htmlFor="r1">Relaxed</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Moderate" id="r2" />
                            <Label htmlFor="r2">Moderate</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Packed" id="r3" />
                            <Label htmlFor="r3">Packed</Label>
                        </div>
                    </RadioGroup>
                  </div>
                
                <div>
                    <h3 className="font-medium mb-2">Selected Highlights ({highlights.length})</h3>
                    {highlights.length > 0 ? (
                        <ul className="list-disc list-inside text-muted-foreground space-y-1 max-h-48 overflow-y-auto">
                            {highlights.map(h => <li key={h.id}>{h.title}</li>)}
                        </ul>
                    ) : (
                        <p className="text-sm text-muted-foreground">Go back to a travel page to select some highlights!</p>
                    )}
                </div>

                <SubmitButton disabled={highlights.length === 0 || !location}>
                  Generate Itinerary
                </SubmitButton>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Your Personalized Itinerary</CardTitle>
                <CardDescription>
                  Your AI-generated travel plan will appear below.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {state.error && (
                  <Alert variant="destructive">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{state.error}</AlertDescription>
                  </Alert>
                )}
                {state.itinerary?.note && (
                   <Alert className="mb-6 bg-blue-50 border-blue-200">
                    <Info className="h-4 w-4 text-blue-600" />
                    <AlertTitle className="text-blue-800">A Note on Your Itinerary</AlertTitle>
                    <AlertDescription className="text-blue-700">
                      {state.itinerary.note}
                    </AlertDescription>
                  </Alert>
                )}
                {state.itinerary ? (
                    <ItineraryTimeline itinerary={state.itinerary} />
                ) : (
                  !state.error && (
                    <div className="text-center text-muted-foreground py-12">
                      <p>Click "Generate Itinerary" to get started!</p>
                    </div>
                  )
                )}
              </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
