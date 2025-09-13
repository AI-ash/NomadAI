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
  prompt: `You are an expert travel agent and logistics specialist designing a practical and enjoyable personalized itinerary.

  Your task is to create a detailed itinerary for {{location}}.
  {{#if startDate}}The trip starts on {{startDate}}.{{/if}}
  {{#if endDate}}The trip ends on {{endDate}}.{{/if}}
  {{#if tripPace}}The user prefers a {{tripPace}} pace for their trip. Adjust the number of activities and start times accordingly (e.g., later starts for 'Relaxed', more activities for 'Packed').{{/if}}

  The user has expressed interest in the following places: {{#if selectedHighlights}} {{#each selectedHighlights}}"{{{this}}}"{{/each}} {{else}} a general tour of the best spots{{/if}}.

  **CRITICAL INSTRUCTIONS:**
  1.  **Feasibility Check:** Analyze the user's selected highlights. Consider their geographic locations, typical opening hours, and reasonable travel times between them (including potential traffic).
  2.  **Optimize the Plan:** If the user's request is not feasible (e.g., too many places in one day, locations are too far apart), do not just create the impossible itinerary. Instead, **create a revised, more practical itinerary.**
  3.  **Explain Your Changes:** If you modify the user's plan, you MUST include a section at the top of the itinerary called "A Note on Your Itinerary" explaining *why* you made changes. For example: "I noticed some of the selected attractions were on opposite sides of the city, so I've grouped them by neighborhood to reduce your travel time." or "To fit in all your requests, I've scheduled a full day, but feel free to skip an activity if you prefer a more relaxed pace."
  4.  **Provide Logistics:** For each activity, suggest a mode of transport (e.g., "Take the Metro Line 1", "a short 15-min walk", "a 20-min taxi ride").
  5.  **Format:** Present the final itinerary in a detailed, day-by-day markdown format. If a date range is provided, make the itinerary fit within those dates. Include suggested times, activity descriptions, and travel tips.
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
