'use server';

/**
 * @fileOverview Generates a short, catchy teaser for a given location.
 *
 * - generateLocationTeaser - A function that generates a teaser for a location.
 * - GenerateLocationTeaserInput - The input type for the generateLocationTeaser function.
 * - GenerateLocationTeaserOutput - The return type for the generateLocationTeaser function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLocationTeaserInputSchema = z.object({
  locationName: z.string().describe('The name of the location to generate a teaser for.'),
  interestingFact: z.string().describe('An interesting fact about the location.'),
});
export type GenerateLocationTeaserInput = z.infer<typeof GenerateLocationTeaserInputSchema>;

const GenerateLocationTeaserOutputSchema = z.object({
  teaser: z.string().describe('A short, catchy teaser for the location.'),
});
export type GenerateLocationTeaserOutput = z.infer<typeof GenerateLocationTeaserOutputSchema>;

export async function generateLocationTeaser(input: GenerateLocationTeaserInput): Promise<GenerateLocationTeaserOutput> {
  return generateLocationTeaserFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLocationTeaserPrompt',
  input: {schema: GenerateLocationTeaserInputSchema},
  output: {schema: GenerateLocationTeaserOutputSchema},
  prompt: `Write a short, catchy teaser for {{locationName}} that incorporates the following fact: {{interestingFact}}. The teaser should be no more than 2 sentences long.`,
});

const generateLocationTeaserFlow = ai.defineFlow(
  {
    name: 'generateLocationTeaserFlow',
    inputSchema: GenerateLocationTeaserInputSchema,
    outputSchema: GenerateLocationTeaserOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
