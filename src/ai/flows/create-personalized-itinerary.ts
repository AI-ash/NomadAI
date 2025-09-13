// src/ai/flows/create-personalized-itinerary.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for creating personalized travel itineraries.
 *
 * The flow takes user interests, travel dates, duration, and location as input, and generates a customized itinerary.
 * It uses a tool to select relevant facts to incorporate into the itinerary.
 *
 * @exports createPersonalizedItinerary - The main function to trigger the itinerary generation flow.
 * @exports CreatePersonalizedItineraryInput - The input type for the createPersonalizedItinerary function.
 * @exports CreatePersonalizedItineraryOutput - The output type for the createPersonalizedItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreatePersonalizedItineraryInputSchema = z.object({
  location: z.string().describe('The city or location for the itinerary.'),
  interests: z.array(z.string()).describe('A list of user interests (e.g., history, food, art).'),
  travelDate: z.string().describe('The start date of the trip (YYYY-MM-DD).'),
  duration: z.number().int().positive().describe('The duration of the trip in days.'),
});
export type CreatePersonalizedItineraryInput = z.infer<typeof CreatePersonalizedItineraryInputSchema>;

const CreatePersonalizedItineraryOutputSchema = z.object({
  itinerary: z.string().describe('A detailed, personalized travel itinerary.'),
});
export type CreatePersonalizedItineraryOutput = z.infer<typeof CreatePersonalizedItineraryOutputSchema>;

async function createPersonalizedItinerary(input: CreatePersonalizedItineraryInput): Promise<CreatePersonalizedItineraryOutput> {
  return createPersonalizedItineraryFlow(input);
}

// Example tool for selecting facts (replace with actual implementation)
const selectFact = ai.defineTool({
  name: 'selectFact',
  description: 'Selects a relevant and interesting fact about a location or activity.',
  inputSchema: z.object({
    topic: z.string().describe('The topic to find a fact about.'),
    location: z.string().describe('The location the fact should be about.'),
  }),
  outputSchema: z.string().describe('A relevant and interesting fact.'),
},
async (input) => {
  // Replace with actual implementation to fetch or generate a fact.
  // This is just a placeholder.
  return `Interesting fact about ${input.topic} in ${input.location}: [Placeholder - Fact to be implemented]`;
});

const personalizedItineraryPrompt = ai.definePrompt({
  name: 'personalizedItineraryPrompt',
  input: {schema: CreatePersonalizedItineraryInputSchema},
  output: {schema: CreatePersonalizedItineraryOutputSchema},
  tools: [selectFact],
  prompt: `You are a travel expert designing personalized itineraries.

  Create a {{duration}}-day itinerary for {{location}}, taking into account the following interests: {{interests}}.
  The trip starts on {{travelDate}}.

  Incorporate interesting facts about the location and activities using the selectFact tool.

  Present the itinerary in a detailed, step-by-step format, including time slots, activities, descriptions, and helpful tips.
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

export {createPersonalizedItinerary, CreatePersonalizedItineraryInput, CreatePersonalizedItineraryOutput};
