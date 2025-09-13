// src/app/actions.ts
'use server';

import { createPersonalizedItinerary, CreatePersonalizedItineraryInput } from '@/ai/flows/create-personalized-itinerary';

export type ItineraryState = {
  itinerary?: string;
  error?: string;
};

export async function getPersonalizedItinerary(
  prevState: ItineraryState,
  formData: FormData
): Promise<ItineraryState> {
  // For now, we are not selecting highlights. This will be implemented later.
  const selectedHighlights = formData.getAll('highlights') as string[];
  const location = formData.get('location') as string;

  if (!location) {
    return { error: "Location not provided." };
  }

  const input: CreatePersonalizedItineraryInput = {
    location,
    selectedHighlights,
  };

  try {
    const result = await createPersonalizedItinerary(input);
    return { itinerary: result.itinerary };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to generate itinerary. Please try again.' };
  }
}
