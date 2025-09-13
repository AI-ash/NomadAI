// src/app/actions.ts
'use server';

import { createPersonalizedItinerary } from '@/ai/flows/create-personalized-itinerary';
import { z } from 'zod';

const ItinerarySchema = z.object({
  location: z.string(),
  interests: z.array(z.string()).min(1, { message: 'Please select at least one interest.' }),
  travelDate: z.string().min(1, { message: 'Please select a travel date.' }),
  duration: z.coerce.number().int().positive({ message: 'Duration must be a positive number.' }),
});

export type ItineraryState = {
  itinerary?: string;
  error?: string;
};

export async function getPersonalizedItinerary(
  prevState: ItineraryState,
  formData: FormData
): Promise<ItineraryState> {
  const interests = formData.getAll('interests') as string[];
  const validatedFields = ItinerarySchema.safeParse({
    location: formData.get('location'),
    interests: interests,
    travelDate: formData.get('travelDate'),
    duration: formData.get('duration'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.interests?.[0] || 
             validatedFields.error.flatten().fieldErrors.travelDate?.[0] ||
             validatedFields.error.flatten().fieldErrors.duration?.[0] ||
             "Invalid form data."
    };
  }

  try {
    const result = await createPersonalizedItinerary(validatedFields.data);
    return { itinerary: result.itinerary };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to generate itinerary. Please try again.' };
  }
}
