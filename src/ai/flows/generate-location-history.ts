'use server';

/**
 * @fileOverview Generates the history of a given location.
 *
 * - generateLocationHistory - A function that generates the location history.
 * - GenerateLocationHistoryInput - The input type for the generateLocationHistory function.
 * - GenerateLocationHistoryOutput - The return type for the generateLocationHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLocationHistoryInputSchema = z.object({
  location: z.string().describe('The location to generate history for.'),
});

export type GenerateLocationHistoryInput = z.infer<
  typeof GenerateLocationHistoryInputSchema
>;

const GenerateLocationHistoryOutputSchema = z.object({
  history: z.string().describe('The generated history of the location.'),
});

export type GenerateLocationHistoryOutput = z.infer<
  typeof GenerateLocationHistoryOutputSchema
>;

export async function generateLocationHistory(
  input: GenerateLocationHistoryInput
): Promise<GenerateLocationHistoryOutput> {
  return generateLocationHistoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLocationHistoryPrompt',
  input: {schema: GenerateLocationHistoryInputSchema},
  output: {schema: GenerateLocationHistoryOutputSchema},
  prompt: `You are a historian. Please generate a detailed history of the following location: {{{location}}}.`,
});

const generateLocationHistoryFlow = ai.defineFlow(
  {
    name: 'generateLocationHistoryFlow',
    inputSchema: GenerateLocationHistoryInputSchema,
    outputSchema: GenerateLocationHistoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
