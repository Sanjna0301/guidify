'use server';
/**
 * @fileOverview A flow for generating an AI-powered campus tour.
 *
 * - getCampusTour - A function that generates a virtual tour script.
 * - CampusTourInput - The input type for the function.
 * - CampusTourOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CampusTourInputSchema = z.object({
  collegeName: z.string().describe('The name of the college for the tour.'),
});
export type CampusTourInput = z.infer<typeof CampusTourInputSchema>;

const CampusTourOutputSchema = z.object({
  tourScript: z.string().describe('A short, engaging, first-person script for a virtual campus tour, as if an AI guide is speaking.'),
});
export type CampusTourOutput = z.infer<typeof CampusTourOutputSchema>;

export async function getCampusTour(input: CampusTourInput): Promise<CampusTourOutput> {
  return campusTourFlow(input);
}

const prompt = ai.definePrompt({
  name: 'campusTourPrompt',
  input: {schema: CampusTourInputSchema},
  output: {schema: CampusTourOutputSchema},
  prompt: `You are a friendly and knowledgeable AI campus tour guide.

A student wants a virtual tour of {{{collegeName}}}.

Create a short, engaging, first-person script (about 150-200 words) for the tour. Start with a welcoming line like "Hello and welcome to the virtual tour of...".

Mention a few key highlights of the campus, such as a famous landmark, a notable department, unique facilities, or a fun fact. Make it sound exciting and informative.
`,
});

const campusTourFlow = ai.defineFlow(
  {
    name: 'campusTourFlow',
    inputSchema: CampusTourInputSchema,
    outputSchema: CampusTourOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
