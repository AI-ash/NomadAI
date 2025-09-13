// src/ai/flows/generate-location-overview.ts
'use server';
/**
 * @fileOverview A flow to generate a comprehensive overview of a location.
 *
 * This flow generates:
 * - A brief history of the location.
 * - A list of fun facts.
 * - Highlights including attractions, restaurants, and shopping spots, complete with image placeholders and details URLs.
 *
 * @exports generateLocationOverview - The main function to trigger the location overview generation.
 * @exports LocationOverviewInput - The Zod schema for the input.
 * @exports LocationOverview - The TypeScript type for the output.
 * @exports Highlight - The TypeScript type for a single highlight item.
 * @exports Highlights - The TypeScript type for the collection of highlights.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const LocationOverviewInputSchema = z.object({
  location: z.string().describe('The city or location to generate an overview for.'),
});
export type LocationOverviewInput = z.infer<typeof LocationOverviewInputSchema>;

const HighlightSchema = z.object({
  id: z.string().describe("A unique slug-like ID for the highlight (e.g., 'paris-eiffel-tower')."),
  title: z.string().describe('The name of the highlight.'),
  teaser: z.string().describe('A short, engaging teaser about the highlight.'),
  imageUrl: z
    .string()
    .describe(
      "A placeholder image URL from picsum.photos, in the format 'https://picsum.photos/seed/{seed}/{width}/{height}'. The seed MUST be a relevant single keyword from the imageHint (e.g., 'eiffeltower')."
    ),
  imageHint: z
    .string()
    .describe(
      'One or two keywords for a real image search (e.g., "eiffel tower").'
    ),
  detailsUrl: z.string().url().describe("A URL to a page with more details about the highlight (e.g. Google Maps or official website)."),
});
export type Highlight = z.infer<typeof HighlightSchema>;

const HighlightsSchema = z.object({
  attractions: z.array(HighlightSchema).describe('A list of 2-3 popular attractions.'),
  restaurants: z.array(HighlightSchema).describe('A list of 1-2 recommended restaurants.'),
  shopping: z.array(HighlightSchema).describe('A list of 1-2 notable shopping spots.'),
});
export type Highlights = z.infer<typeof HighlightsSchema>;

const FunFactSchema = z.object({
  text: z.string().describe('A surprising and interesting fun fact about the location.'),
  imageUrl: z.string().describe("A placeholder image URL from picsum.photos for the fun fact section, size 600x400. The seed for the URL should be a relevant keyword based on the fact."),
  imageHint: z.string().describe('One or two keywords for a real image search related to the fun fact.')
});

const LocationOverviewOutputSchema = z.object({
  location: z.string().describe('The location that was used to generate this overview.'),
  history: z.object({
    text: z.string().describe('A brief, engaging history of the location (2-3 paragraphs).'),
    imageUrl: z.string().describe("A placeholder image URL from picsum.photos for the history section, size 600x400. The seed for the URL should be a relevant keyword based on the history."),
    imageHint: z.string().describe('One or two keywords for a real image search related to the history.')
  }),
  funFacts: z.array(FunFactSchema).describe('A list of 2-3 surprising and interesting fun facts about the location.'),
  highlights: HighlightsSchema,
});
export type LocationOverview = z.infer<typeof LocationOverviewOutputSchema>;

export async function generateLocationOverview(
  input: LocationOverviewInput
): Promise<LocationOverview> {
  return generateLocationOverviewFlow(input);
}

const locationOverviewPrompt = ai.definePrompt({
  name: 'locationOverviewPrompt',
  input: { schema: LocationOverviewInputSchema },
  output: { schema: LocationOverviewOutputSchema },
  prompt: `
    You are a travel expert creating a compelling overview for a tourist visiting {{{location}}}.

    Generate the following content and also return the location provided as input:
    1.  **History**: An object containing:
        - A brief, engaging history of the location (2-3 paragraphs) as 'text'.
        - A 1-2 word image hint for a real photo as 'imageHint'.
        - A picsum.photos URL (https://picsum.photos/seed/{seed}/600/400) as 'imageUrl'. The {seed} should be a single relevant keyword based on the history text (e.g., 'ancientruins').
    2.  **Fun Facts**: A list of 2-3 objects, each containing:
        - A single, surprising, and interesting fun fact as 'text'.
        - A 1-2 word image hint for a real photo as 'imageHint'.
        - A picsum.photos URL (https://picsum.photos/seed/{seed}/600/400) as 'imageUrl'. The {seed} should be a single relevant keyword based on the fun fact.
    3.  **Highlights**:
        - 2-3 popular attractions.
        - 1-2 recommended restaurants.
        - 1-2 notable shopping spots.

    For each highlight, you MUST provide a unique ID, title, a short teaser, a 1-2 word image hint, and a picsum.photos URL (e.g., https://picsum.photos/seed/eiffeltower/600/400), using a single keyword from the hint as the seed. You must also provide a valid URL for more details about the place (like an official website or Google Maps link) as 'detailsUrl'. For example: "https://www.google.com/maps/search/?api=1&query=Eiffel+Tower".
  `,
});

const generateLocationOverviewFlow = ai.defineFlow(
  {
    name: 'generateLocationOverviewFlow',
    inputSchema: LocationOverviewInputSchema,
    outputSchema: LocationOverviewOutputSchema,
  },
  async (input) => {
    const { output } = await locationOverviewPrompt(input);
    return output!;
  }
);
