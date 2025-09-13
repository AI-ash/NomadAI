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
import { findImage } from '@/services/image-service';

const LocationOverviewInputSchema = z.object({
  location: z.string().describe('The city or location to generate an overview for.'),
});
export type LocationOverviewInput = z.infer<typeof LocationOverviewInputSchema>;

const HighlightSchema = z.object({
  id: z.string().describe("A unique slug-like ID for the highlight (e.g., 'paris-eiffel-tower')."),
  title: z.string().describe('The name of the highlight.'),
  teaser: z.string().describe('A short, engaging teaser about the highlight.'),
  imageHint: z
    .string()
    .describe(
      'One or two keywords for a real image search (e.g., "eiffel tower"). This is used as the query for the findImage tool.'
    ),
  detailsUrl: z.string().url().describe("A URL to a page with more details about the highlight (e.g. Google Maps or official website)."),
});

const HighlightWithImageSchema = HighlightSchema.extend({
    imageUrl: z.string().url(),
});
export type Highlight = z.infer<typeof HighlightWithImageSchema>;


const HighlightsSchema = z.object({
  attractions: z.array(HighlightSchema).describe('A list of 2-3 popular attractions.'),
  restaurants: z.array(HighlightSchema).describe('A list of 1-2 recommended restaurants.'),
  shopping: z.array(HighlightSchema).describe('A list of 1-2 notable shopping spots.'),
});

const HighlightsWithImageSchema = z.object({
    attractions: z.array(HighlightWithImageSchema),
    restaurants: z.array(HighlightWithImageSchema),
    shopping: z.array(HighlightWithImageSchema)
})
export type Highlights = z.infer<typeof HighlightsWithImageSchema>;

const FunFactSchema = z.object({
  text: z.string().describe('A surprising and interesting fun fact about the location.'),
  imageHint: z.string().describe('One or two keywords for a real image search related to the fun fact.')
});

const FunFactWithImageSchema = FunFactSchema.extend({
    imageUrl: z.string().url()
});


const LocationOverviewPromptOutputSchema = z.object({
  location: z.string().describe('The location that was used to generate this overview.'),
  history: z.object({
    text: z.string().describe('A brief, engaging history of the location (2-3 paragraphs).'),
    imageHint: z.string().describe('One or two keywords for a real image search related to the history.')
  }),
  funFacts: z.array(FunFactSchema).describe('A list of 2-3 surprising and interesting fun facts about the location.'),
  highlights: HighlightsSchema,
});


export const LocationOverviewOutputSchema = z.object({
    location: z.string(),
    history: z.object({
        text: z.string(),
        imageUrl: z.string().url(),
        imageHint: z.string()
    }),
    funFacts: z.array(FunFactWithImageSchema),
    highlights: HighlightsWithImageSchema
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
  output: { schema: LocationOverviewPromptOutputSchema },
  prompt: `
    You are a travel expert creating a compelling overview for a tourist visiting {{{location}}}.

    Your task is to generate the content and an image hint for each item.

    Generate the following content and also return the location provided as input:
    1.  **History**: An object containing:
        - A brief, engaging history of the location (2-3 paragraphs) as 'text'.
        - A 1-2 word image hint for a real photo as 'imageHint'.
    2.  **Fun Facts**: A list of 2-3 objects, each containing:
        - A single, surprising, and interesting fun fact as 'text'.
        - A 1-2 word image hint for a real photo as 'imageHint'.
    3.  **Highlights**:
        - 2-3 popular attractions.
        - 1-2 recommended restaurants.
        - 1-2 notable shopping spots.

    For each highlight, you MUST provide a unique ID, title, a short teaser, a 1-2 word image hint, and a valid URL for more details (like an official website or Google Maps link).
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
    if (!output) {
        throw new Error("Unable to generate location overview");
    }

    const historyImageUrl = await findImage(output.history.imageHint);

    const funFactsWithImages = await Promise.all(
        output.funFacts.map(async (fact) => ({
            ...fact,
            imageUrl: await findImage(fact.imageHint)
        }))
    );

    const attractionsWithImages = await Promise.all(
        output.highlights.attractions.map(async (highlight) => ({
            ...highlight,
            imageUrl: await findImage(highlight.imageHint)
        }))
    );
    const restaurantsWithImages = await Promise.all(
        output.highlights.restaurants.map(async (highlight) => ({
            ...highlight,
            imageUrl: await findImage(highlight.imageHint)
        }))
    );
    const shoppingWithImages = await Promise.all(
        output.highlights.shopping.map(async (highlight) => ({
            ...highlight,
            imageUrl: await findImage(highlight.imageHint)
        }))
    );

    return {
        ...output,
        history: {
            ...output.history,
            imageUrl: historyImageUrl
        },
        funFacts: funFactsWithImages,
        highlights: {
            attractions: attractionsWithImages,
            restaurants: restaurantsWithImages,
            shopping: shoppingWithImages,
        }
    };
  }
);
