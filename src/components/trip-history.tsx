// src/components/trip-history.tsx
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth-client';
import { db } from '@/lib/firebase-client';
import { collection, query, where, getDocs, orderBy, Timestamp } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Skeleton } from '@/components/ui/skeleton';
import ItineraryTimeline from './itinerary-timeline';
import type { Itinerary } from '@/ai/flows/create-personalized-itinerary';
import { format } from 'date-fns';

interface Trip {
  id: string;
  location: string;
  itinerary: Itinerary;
  startDate?: string | null;
  endDate?: string | null;
  createdAt: Timestamp;
}

export default function TripHistory() {
  const { user } = useAuth();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTrips() {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const q = query(
          collection(db, 'trips'),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const userTrips = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        } as Trip));
        setTrips(userTrips);
      } catch (err) {
        console.error("Error fetching trip history: ", err);
        setError('Failed to load your trip history. Please try again later.');
      } finally {
        setLoading(false);
      }
    }

    fetchTrips();
  }, [user]);

  const formatDateRange = (startDate: string | null | undefined, endDate: string | null | undefined) => {
    if (!startDate) return 'Date not set';
    const start = new Date(startDate);
    if (!endDate || startDate === endDate) {
      return format(start, 'LLL dd, yyyy');
    }
    const end = new Date(endDate);
    return `${format(start, 'LLL dd, yyyy')} - ${format(end, 'LLL dd, yyyy')}`;
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Trip History</CardTitle>
        <CardDescription>View your previously generated itineraries.</CardDescription>
      </CardHeader>
      <CardContent>
        {loading && (
          <div className="space-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        )}
        {!loading && !error && trips.length === 0 && (
          <p className="text-sm text-muted-foreground">You haven't planned any trips yet. Generate an itinerary to see it here!</p>
        )}
        {!loading && error && (
          <p className="text-sm text-destructive">{error}</p>
        )}
        {!loading && trips.length > 0 && (
          <Accordion type="single" collapsible className="w-full">
            {trips.map((trip) => (
              <AccordionItem key={trip.id} value={trip.id}>
                <AccordionTrigger>
                  <div className="text-left">
                    <p className="font-medium">{trip.location}</p>
                    <p className="text-sm text-muted-foreground">{formatDateRange(trip.startDate, trip.endDate)}</p>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <ItineraryTimeline itinerary={trip.itinerary} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </CardContent>
    </Card>
  );
}
