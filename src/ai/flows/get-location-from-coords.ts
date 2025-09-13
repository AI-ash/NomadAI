'use server';

/**
 * @fileOverview A flow to determine a city name from geographic coordinates.
 *
 * @exports getLocationFromCoords - The main function to trigger the reverse geocoding flow.
 * @exports GetLocationFromCoordsInput - The input type for the flow.
 * @exports GetLocationFromCoordsOutput - The output type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const GetLocationFromCoordsInputSchema = z.object({
  latitude: z.number().describe('The latitude of the location.'),
  longitude: z.number().describe('The longitude of the location.'),
});
export type GetLocationFromCoordsInput = z.infer<
  typeof GetLocationFromCoordsInputSchema
>;

export const GetLocationFromCoordsOutputSchema = z.object({
  city: z.string().describe('The city name for the given coordinates.'),
});
export type GetLocationFromCoordsOutput = z.infer<
  typeof GetLocationFromCoordsOutputSchema
>;

export async function getLocationFromCoords(
  input: GetLocationFromCoordsInput
): Promise<GetLocationFromCoordsOutput> {
  return getLocationFromCoordsFlow(input);
}

const getLocationPrompt = ai.definePrompt({
  name: 'getLocationPrompt',
  input: { schema: GetLocationFromCoordsInputSchema },
  output: { schema: GetLocationFromCoordsOutputSchema },
  prompt: `Based on the provided latitude and longitude, identify the city name.
  Latitude: {{{latitude}}}
  Longitude: {{{longitude}}}
  Return only the city name.
  `,
});

const getLocationFromCoordsFlow = ai.defineFlow(
  {
    name: 'getLocationFromCoordsFlow',
    inputSchema: GetLocationFromCoordsInputSchema,
    outputSchema: GetLocationFromCoordsOutputSchema,
  },
  async (input) => {
    const { output } = await getLocationPrompt(input);
    return output!;
  }
);
