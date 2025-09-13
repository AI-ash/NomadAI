'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a fun fact about a given location.
 *
 * @exports generateFunFact - An async function that takes a location string and returns a fun fact about it.
 * @exports GenerateFunFactInput - The input type for the generateFunFact function, a string representing the location.
 * @exports GenerateFunFactOutput - The output type for the generateFunFact function, a string containing the fun fact.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFunFactInputSchema = z.object({
  location: z.string().describe('The location to generate a fun fact about.'),
});
export type GenerateFunFactInput = z.infer<typeof GenerateFunFactInputSchema>;

const GenerateFunFactOutputSchema = z.string().describe('A fun fact about the specified location.');
export type GenerateFunFactOutput = z.infer<typeof GenerateFunFactOutputSchema>;

export async function generateFunFact(location: string): Promise<GenerateFunFactOutput> {
  return generateFunFactFlow({location});
}

const generateFunFactPrompt = ai.definePrompt({
  name: 'generateFunFactPrompt',
  input: {schema: GenerateFunFactInputSchema},
  output: {schema: GenerateFunFactOutputSchema},
  prompt: `Tell me a surprising and interesting fun fact about {{{location}}}.`,
});

const generateFunFactFlow = ai.defineFlow(
  {
    name: 'generateFunFactFlow',
    inputSchema: GenerateFunFactInputSchema,
    outputSchema: GenerateFunFactOutputSchema,
  },
  async input => {
    const {output} = await generateFunFactPrompt(input);
    return output!;
  }
);
