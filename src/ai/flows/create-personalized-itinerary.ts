// src/ai/flows/create-personalized-itinerary.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for creating personalized travel itineraries.
 *
 * The flow takes user interests, travel dates, duration, and location as input, and generates a customized itinerary.
 *
 * @exports createPersonalizedItinerary - The main function to trigger the itinerary generation flow.
 * @exports CreatePersonalizedItineraryInput - The input type for the createPersonalizedItinerary function.
 * @exports CreatePersonalizedItineraryOutput - The output type for the createPersonalizedItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreatePersonalizedItineraryInputSchema = z.object({
  location: z.string().describe('The city or location for the itinerary.'),
  selectedHighlights: z.array(z.string()).describe('A list of highlight titles the user is interested in.'),
  startDate: z.string().optional().describe('The start date of the trip in YYYY-MM-DD format.'),
  endDate: z.string().optional().describe('The end date of the trip in YYYY-MM-DD format.'),
  tripPace: z.enum(['Relaxed', 'Moderate', 'Packed']).optional().describe('The desired pace of the trip.'),
});
export type CreatePersonalizedItineraryInput = z.infer<typeof CreatePersonalizedItineraryInputSchema>;

const CreatePersonalizedItineraryOutputSchema = z.object({
  itinerary: z.string().describe('A detailed, personalized travel itinerary in markdown format.'),
});
export type CreatePersonalizedItineraryOutput = z.infer<typeof CreatePersonalizedItineraryOutputSchema>;

export async function createPersonalizedItinerary(input: CreatePersonalizedItineraryInput): Promise<CreatePersonalizedItineraryOutput> {
  return createPersonalizedItineraryFlow(input);
}


const personalizedItineraryPrompt = ai.definePrompt({
  name: 'personalizedItineraryPrompt',
  input: {schema: CreatePersonalizedItineraryInputSchema},
  output: {schema: CreatePersonalizedItineraryOutputSchema},
  prompt: `You are a travel expert designing personalized itineraries.

  Create a detailed itinerary for {{location}}.
  {{#if startDate}}The trip starts on {{startDate}}.{{/if}}
  {{#if endDate}}The trip ends on {{endDate}}.{{/if}}
  {{#if tripPace}}The user prefers a {{tripPace}} pace for their trip. Adjust the number of activities and start times accordingly (e.g., later starts for 'Relaxed', more activities for 'Packed').{{/if}}

  The user has expressed interest in the following places: {{#if selectedHighlights}} {{#each selectedHighlights}}{{{this}}}{{/each}} {{else}} a general tour {{/if}}.

  Present the itinerary in a detailed, day-by-day markdown format. If a date range is provided, make the itinerary fit within those dates. Include suggested times, activity descriptions, and travel tips. If no highlights are selected, create a general-purpose itinerary.
`,
});

const createPersonalizedItineraryFlow = ai.defineFlow(
  {
    name: 'createPersonalizedItineraryFlow',
    inputSchema: CreatePersonalizedItineraryInputSchema,
    outputSchema: CreatePersonalizedItineraryOutputSchema,
  },
  async input => {
    const {output} = await personalizedItineraryPrompt(input);
    return output!;
  }
);
