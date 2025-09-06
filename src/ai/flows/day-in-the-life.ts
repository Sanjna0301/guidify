// src/ai/flows/day-in-the-life.ts
'use server';
/**
 * @fileOverview A flow for generating a "day in the life" story for a specific job.
 *
 * - getDayInTheLife - A function that generates a short story.
 * - DayInTheLifeInput - The input type for the getDayInTheLife function.
 * - DayInTheLifeOutput - The return type for the getDayInTheLife function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DayInTheLifeInputSchema = z.object({
  jobTitle: z.string().describe('The job title for the story (e.g., "Software Developer").'),
  degree: z.string().describe('The degree the person holds (e.g., "Bachelor of Science").'),
});
export type DayInTheLifeInput = z.infer<typeof DayInTheLifeInputSchema>;

const DayInTheLifeOutputSchema = z.object({
  story: z.string().describe('A short, engaging, first-person story about a typical day in the specified job role.'),
});
export type DayInTheLifeOutput = z.infer<typeof DayInTheLifeOutputSchema>;

export async function getDayInTheLife(input: DayInTheLifeInput): Promise<DayInTheLifeOutput> {
  return dayInTheLifeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dayInTheLifePrompt',
  input: {schema: DayInTheLifeInputSchema},
  output: {schema: DayInTheLifeOutputSchema},
  prompt: `You are a creative storyteller who writes engaging narratives.

Create a short, engaging, first-person story (about 150-200 words) about a typical day for a professional in the role of a {{{jobTitle}}} who holds a {{{degree}}}.

The story should be relatable and inspiring for a student exploring career options. It should highlight key activities, challenges, and rewarding aspects of the job.

Make the tone optimistic and conversational. Start the story with "My alarm goes off at..." and write it from the professional's perspective.
`,
});

const dayInTheLifeFlow = ai.defineFlow(
  {
    name: 'dayInTheLifeFlow',
    inputSchema: DayInTheLifeInputSchema,
    outputSchema: DayInTheLifeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
