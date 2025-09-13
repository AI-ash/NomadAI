'use server';

import {
  createPersonalizedItinerary,
  CreatePersonalizedItineraryInput,
  Itinerary,
} from '@/ai/flows/create-personalized-itinerary';
import {
  getLocationFromCoords,
  GetLocationFromCoordsInput,
} from '@/ai/flows/get-location-from-coords';

export type ItineraryState = {
  itinerary?: Itinerary;
  error?: string;
};

export async function getPersonalizedItinerary(
  prevState: ItineraryState,
  formData: FormData
): Promise<ItineraryState> {
  const selectedHighlights = formData.getAll('highlights') as string[];
  const location = formData.get('location') as string;
  const startDate = formData.get('startDate') as string | undefined;
  const endDate = formData.get('endDate') as string | undefined;
  const tripPace = formData.get('tripPace') as 'Relaxed' | 'Moderate' | 'Packed' | undefined;

  if (!location) {
    return { error: 'Location not provided.' };
  }

  const input: CreatePersonalizedItineraryInput = {
    location,
    selectedHighlights,
    startDate,
    endDate,
    tripPace
  };

  try {
    const result = await createPersonalizedItinerary(input);
    return { itinerary: result };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to generate itinerary. Please try again.' };
  }
}

export type GeolocationState = {
  city?: string;
  error?: string;
};

export async function fetchCityFromCoords(
  input: GetLocationFromCoordsInput
): Promise<GeolocationState> {
  if (!input.latitude || !input.longitude) {
    return { error: 'Coordinates not provided.' };
  }

  try {
    const result = await getLocationFromCoords(input);
    return { city: result.city };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to determine city. Please try again.' };
  }
}
