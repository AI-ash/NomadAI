// src/ai/flows/create-personalized-itinerary.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for creating personalized travel itineraries.
 *
 * The flow takes user interests, travel dates, duration, and location as input, and generates a customized itinerary.
 *
 * @exports createPersonalizedItinerary - The main function to trigger the itinerary generation flow.
 * @exports CreatePersonalizedItineraryInput - The input type for the createPersonalizedItinerary function.
 * @exports Itinerary - The output type for the createPersonalizedItinerary function.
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


const ItineraryEventSchema = z.object({
  time: z.string().describe("The suggested time for the event (e.g., '9:00 AM', '1:00 PM - 3:00 PM')."),
  description: z.string().describe('A concise description of the activity or event.'),
  type: z.enum(['activity', 'travel', 'meal', 'note']).describe('The type of event.'),
  icon: z.string().describe("The most appropriate Lucide icon name for the event type (e.g., 'Camera' for a photo spot, 'Utensils' for a meal, 'Car' for travel)."),
});

const ItineraryDaySchema = z.object({
  title: z.string().describe("A descriptive title for the day (e.g., 'Day 1: Arrival and Downtown Exploration')."),
  events: z.array(ItineraryEventSchema).describe('A list of events scheduled for the day.'),
});

const ItinerarySchema = z.object({
  itinerary: z.array(ItineraryDaySchema).describe('The full day-by-day itinerary.'),
  note: z.string().optional().describe("An optional note explaining any changes made to the user's plan for feasibility."),
});
export type Itinerary = z.infer<typeof ItinerarySchema>;


export async function createPersonalizedItinerary(input: CreatePersonalizedItineraryInput): Promise<Itinerary> {
  return createPersonalizedItineraryFlow(input);
}

const personalizedItineraryPrompt = ai.definePrompt({
  name: 'personalizedItineraryPrompt',
  input: {schema: CreatePersonalizedItineraryInputSchema},
  output: {schema: ItinerarySchema},
  prompt: `You are an expert travel agent and logistics specialist designing a practical and enjoyable personalized itinerary.

  Your task is to create a detailed itinerary for {{location}}.
  {{#if startDate}}The trip starts on {{startDate}}.{{/if}}
  {{#if endDate}}The trip ends on {{endDate}}. If the start and end dates are the same, it is a one-day trip.{{/if}}
  {{#if tripPace}}The user prefers a {{tripPace}} pace for their trip. Adjust the number of activities and start times accordingly (e.g., later starts for 'Relaxed', more activities for 'Packed').{{/if}}

  The user has expressed interest in the following places: {{#if selectedHighlights}} {{#each selectedHighlights}}"{{{this}}}"{{/each}} {{else}} a general tour of the best spots{{/if}}.

  **CRITICAL INSTRUCTIONS:**
  1.  **Feasibility Check:** Analyze the user's selected highlights. Consider their geographic locations, typical opening hours, and reasonable travel times between them (including potential traffic).
  2.  **Optimize the Plan:** If the user's request is not feasible (e.g., too many places in one day, locations are too far apart), do not just create the impossible itinerary. Instead, **create a revised, more practical itinerary.**
  3.  **Explain Your Changes:** If you modify the user's plan, you MUST include an explanation in the 'note' field of the output. For example: "I noticed some of the selected attractions were on opposite sides of the city, so I've grouped them by neighborhood to reduce your travel time." or "To fit in all your requests, I've scheduled a full day, but feel free to skip an activity if you prefer a more relaxed pace."
  4.  **Provide Logistics:** For each activity, suggest a mode of transport (e.g., "Take the Metro Line 1", "a short 15-min walk", "a 20-min taxi ride"). Represent this as a 'travel' type event in the day's event list.
  5.  **Structure the Output:** Create a structured itinerary. For each day, provide a title and a list of events. Each event must have a time, a description, a type ('activity', 'travel', 'meal', 'note'), and a relevant Lucide icon name. For example, for a museum visit, the icon could be 'Palace', for a meal, 'Utensils', and for travel, 'Bus' or 'Walk'.
  6. **Single-Day Trips**: If the start and end dates are the same, create an itinerary for a single day. The day title should reflect that it is a one-day trip.
`,
});

const createPersonalizedItineraryFlow = ai.defineFlow(
  {
    name: 'createPersonalizedItineraryFlow',
    inputSchema: CreatePersonalizedItineraryInputSchema,
    outputSchema: ItinerarySchema,
  },
  async input => {
    const {output} = await personalizedItineraryPrompt(input);
    return output!;
  }
);
