'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing personalized course recommendations to students based on their interests, strengths, and personality traits.
 *
 * - personalizedCourseRecommendations - A function that takes student data as input and returns a list of recommended courses.
 * - PersonalizedCourseRecommendationsInput - The input type for the personalizedCourseRecommendations function.
 * - PersonalizedCourseRecommendationsOutput - The return type for the personalizedCourseRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCourseRecommendationsInputSchema = z.object({
  interests: z.string().describe('The student\'s areas of interest.'),
  strengths: z.string().describe('The student\'s key strengths and skills.'),
  personalityTraits: z.string().describe('Description of the student\'s personality traits.'),
  academicPerformance: z.string().describe('The student\'s academic performance.'),
});
export type PersonalizedCourseRecommendationsInput = z.infer<typeof PersonalizedCourseRecommendationsInputSchema>;

const PersonalizedCourseRecommendationsOutputSchema = z.object({
  recommendedCourses: z.array(z.string()).describe('A list of courses recommended for the student.'),
  reasoning: z.string().describe('Explanation of why these courses were recommended.'),
});
export type PersonalizedCourseRecommendationsOutput = z.infer<typeof PersonalizedCourseRecommendationsOutputSchema>;

export async function personalizedCourseRecommendations(input: PersonalizedCourseRecommendationsInput): Promise<PersonalizedCourseRecommendationsOutput> {
  return personalizedCourseRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedCourseRecommendationsPrompt',
  input: {schema: PersonalizedCourseRecommendationsInputSchema},
  output: {schema: PersonalizedCourseRecommendationsOutputSchema},
  prompt: `You are an expert academic advisor. A student has provided the following information about themselves:

Interests: {{{interests}}}
Strengths: {{{strengths}}}
Personality Traits: {{{personalityTraits}}}
Academic Performance: {{{academicPerformance}}}

Based on this information, recommend a list of courses that would be a good fit for them. Explain your reasoning.

{{#if recommendedCourses}}
  Recommended Courses:
  {{#each recommendedCourses}}
  - {{{this}}}
  {{/each}}
{{else}}
  No courses were recommended.
{{/if}}

Reasoning: {{{reasoning}}}`,
});

const personalizedCourseRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedCourseRecommendationsFlow',
    inputSchema: PersonalizedCourseRecommendationsInputSchema,
    outputSchema: PersonalizedCourseRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
