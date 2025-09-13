// src/app/plan/page.tsx
'use client';

import { useEffect, useMemo, useState } from 'react';
import { useActionState } from 'react';
import { getPersonalizedItinerary } from '@/app/actions';
import { useTripStore } from '@/store/use-trip-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Calendar as CalendarIcon, Info, Landmark, UtensilsCrossed, ShoppingBag, MapPin, Clock } from 'lucide-react';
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
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 4),
  });

  const categorizedHighlights = useMemo(() => {
    const attractions = highlights.filter(h => h.category === 'Attractions');
    const restaurants = highlights.filter(h => h.category === 'Restaurants');
    const shopping = highlights.filter(h => h.category === 'Shopping');
    return { attractions, restaurants, shopping };
  }, [highlights]);

  useEffect(() => {
    const storedLocation = useTripStore.getState().location;
    if (storedLocation) {
        setLocation(storedLocation);
    }
  }, [setLocation]);


  return (
    <div className="bg-secondary/40 min-h-screen">
      <div className="container py-8 md:py-12">
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tighter">Plan Your Custom Trip</h1>
          <p className="text-muted-foreground text-base md:text-lg mt-1">
            Fine-tune your selections and let our AI craft your perfect itinerary.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-24">
            <Card className="shadow-lg animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <CardHeader>
                <CardTitle>Your Trip Details</CardTitle>
              </CardHeader>
              <CardContent>
                <form action={formAction} className="space-y-6">
                  <Input type="hidden" name="location" value={location} />
                  {highlights.map((h) => (
                    <Input type="hidden" key={h.id} name="highlights" value={h.title} />
                  ))}
                  {date?.from && <Input type="hidden" name="startDate" value={format(date.from, 'yyyy-MM-dd')} />}
                  {date?.from && <Input type="hidden" name="endDate" value={format(date.to ?? date.from, 'yyyy-MM-dd')} />}

                  <div>
                    <Label className="font-semibold text-sm flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-primary"/> Location
                    </Label>
                    <p className="text-lg text-muted-foreground mt-1">{location || 'No location selected'}</p>
                  </div>

                  <div className="space-y-2">
                    <Label className="font-semibold text-sm">Trip Dates</Label>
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
                            <span className="truncate">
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
                            </span>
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

                    <div className="space-y-3">
                      <Label className="font-semibold text-sm flex items-center">
                        <Clock className="w-4 h-4 mr-2 text-primary" /> Trip Pace
                      </Label>
                       <RadioGroup defaultValue="Moderate" name="tripPace" className="flex flex-wrap gap-x-4 gap-y-2 pt-1">
                          <div className="flex items-center space-x-2">
                              <RadioGroupItem value="Relaxed" id="r1" />
                              <Label htmlFor="r1" className="font-normal">Relaxed</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                              <RadioGroupItem value="Moderate" id="r2" />
                              <Label htmlFor="r2" className="font-normal">Moderate</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                              <RadioGroupItem value="Packed" id="r3" />
                              <Label htmlFor="r3" className="font-normal">Packed</Label>
                          </div>
                      </RadioGroup>
                    </div>

                  <div>
                      <Label className="font-semibold text-sm mb-2">Selected Highlights ({highlights.length})</Label>
                      {highlights.length > 0 ? (
                          <div className="mt-2 rounded-lg border bg-background/50 max-h-60 overflow-y-auto space-y-4 p-3">
                              {categorizedHighlights.attractions.length > 0 && (
                                  <div>
                                      <h4 className="flex items-center text-sm font-semibold mb-2 text-muted-foreground"><Landmark className="mr-2 h-4 w-4 text-primary" /> Attractions</h4>
                                      <ul className="text-sm text-foreground space-y-1">
                                          {categorizedHighlights.attractions.map(h => <li key={h.id} className="px-2 py-1 rounded-md bg-secondary/50">{h.title}</li>)}
                                      </ul>
                                  </div>
                              )}
                              {categorizedHighlights.restaurants.length > 0 && (
                                  <div>
                                      <h4 className="flex items-center text-sm font-semibold mb-2 text-muted-foreground"><UtensilsCrossed className="mr-2 h-4 w-4 text-primary" /> Restaurants</h4>
                                      <ul className="text-sm text-foreground space-y-1">
                                          {categorizedHighlights.restaurants.map(h => <li key={h.id} className="px-2 py-1 rounded-md bg-secondary/50">{h.title}</li>)}
                                      </ul>
                                  </div>
                              )}
                              {categorizedHighlights.shopping.length > 0 && (
                                  <div>
                                      <h4 className="flex items-center text-sm font-semibold mb-2 text-muted-foreground"><ShoppingBag className="mr-2 h-4 w-4 text-primary" /> Shopping</h4>
                                      <ul className="text-sm text-foreground space-y-1">
                                          {categorizedHighlights.shopping.map(h => <li key={h.id} className="px-2 py-1 rounded-md bg-secondary/50">{h.title}</li>)}
                                      </ul>
                                  </div>
                              )}
                          </div>
                      ) : (
                          <p className="text-sm text-muted-foreground mt-2">Go back to a travel page to select some highlights!</p>
                      )}
                  </div>

                  <SubmitButton disabled={!location} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-base font-semibold py-6">
                    Generate Itinerary
                  </SubmitButton>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <div className="h-full">
              <CardHeader className="pl-0 pb-4">
                <CardTitle className="text-2xl md:text-3xl font-bold tracking-tighter">Your Personalized Itinerary</CardTitle>
                <CardDescription>
                  Your AI-generated travel plan will appear below.
                </CardDescription>
              </CardHeader>
              <div className="space-y-6">
                {state.error && (
                  <Alert variant="destructive">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{state.error}</AlertDescription>
                  </Alert>
                )}
                {state.itinerary?.note && (
                   <Alert className="mb-6 bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800">
                    <Info className="h-4 w-4 text-blue-600" />
                    <AlertTitle className="text-blue-800 dark:text-blue-300">A Note on Your Itinerary</AlertTitle>
                    <AlertDescription className="text-blue-700 dark:text-blue-400">
                      {state.itinerary.note}
                    </AlertDescription>
                  </Alert>
                )}
                {state.itinerary ? (
                    <ItineraryTimeline itinerary={state.itinerary} />
                ) : (
                  !state.error && (
                    <div className="text-center text-muted-foreground py-24 border-2 border-dashed rounded-xl">
                      <p className='text-lg'>Click "Generate Itinerary" to get started!</p>
                      <p className='text-sm mt-1'>Your plan will appear here.</p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
