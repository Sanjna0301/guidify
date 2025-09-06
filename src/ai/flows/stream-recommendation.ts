
'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing stream recommendations (Science, Commerce, Arts) to students after 10th grade.
 *
 * - streamRecommendation - A function that takes student assessment answers and returns a recommended stream.
 * - StreamRecommendationInput - The input type for the streamRecommendation function.
 * - StreamRecommendationOutput - The return type for the streamRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuestionAnswerSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

export const StreamRecommendationInputSchema = z.object({
  interests: z.array(QuestionAnswerSchema),
  aptitude: z.array(QuestionAnswerSchema),
  personality: z.array(QuestionAnswerSchema),
  learningStyle: z.array(QuestionAnswerSchema),
  careerPreferences: z.array(QuestionAnswerSchema),
});
export type StreamRecommendationInput = z.infer<typeof StreamRecommendationInputSchema>;

export const StreamRecommendationOutputSchema = z.object({
  scores: z.object({
    science: z.number().describe('A score from 0 to 100 indicating suitability for the Science stream.'),
    commerce: z.number().describe('A score from 0 to 100 indicating suitability for the Commerce stream.'),
    arts: z.number().describe('A score from 0 to 100 indicating suitability for the Arts/Humanities stream.'),
  }),
  primaryRecommendation: z.object({
    stream: z.enum(['Science', 'Commerce', 'Arts/Humanities', 'Vocational']),
    reasoning: z.string().describe('A detailed explanation of why this is the top recommended stream, based on the user\'s answers.'),
    suggestedSubjects: z.array(z.string()).describe('A list of suggested core and elective subjects for this stream.'),
    potentialCareers: z.array(z.string()).describe('A list of potential career paths related to this stream.'),
  }),
  secondaryRecommendation: z.object({
    stream: z.enum(['Science', 'Commerce', 'Arts/Humanities', 'Vocational']),
    reasoning: z.string().describe('A detailed explanation of why this is a good alternative stream.'),
  }).optional(),
  actionableNextSteps: z.array(z.string()).describe('A list of 3-4 concrete, actionable steps the student can take next.'),
});
export type StreamRecommendationOutput = z.infer<typeof StreamRecommendationOutputSchema>;

export async function streamRecommendation(input: StreamRecommendationInput): Promise<StreamRecommendationOutput> {
  return streamRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'streamRecommendationPrompt',
  input: {schema: StreamRecommendationInputSchema},
  output: {schema: StreamRecommendationOutputSchema},
  prompt: `You are an expert career counselor specializing in guiding 10th-grade students in India towards the right academic stream. Analyze the following student assessment answers to recommend the most suitable stream (Science, Commerce, Arts/Humanities) for their +1 and +2 studies.

Your analysis must be comprehensive. Evaluate each category and use the insights to formulate a weighted recommendation.

**Student's Assessment Data:**

**1. Interests:**
{{#each interests}}
- Q: {{question}}
  A: {{answer}}
{{/each}}

**2. Aptitude:**
{{#each aptitude}}
- Q: {{question}}
  A: {{answer}}
{{/each}}

**3. Personality:**
{{#each personality}}
- Q: {{question}}
  A: {{answer}}
{{/each}}

**4. Learning Style:**
{{#each learningStyle}}
- Q: {{question}}
  A: {{answer}}
{{/each}}

**5. Career Preferences:**
{{#each careerPreferences}}
- Q: {{question}}
  A: {{answer}}
{{/each}}

**Analysis and Recommendation Task:**

1.  **Scoring:** Based on the answers, provide a score from 0 to 100 for each of the three main streams: Science, Commerce, and Arts. A high score in Science suggests strong logical reasoning, interest in technical subjects, and problem-solving skills. A high score in Commerce indicates an aptitude for numbers, business acumen, and analytical thinking. A high score in Arts points to creativity, strong communication skills, and an interest in societal and cultural topics.
2.  **Primary Recommendation:** Identify the stream with the highest score as the primary recommendation. Provide a detailed, personalized reasoning for this choice, directly referencing the student's answers from all five categories. List suggested core and elective subjects for this stream and at least 5 potential career paths.
3.  **Secondary Recommendation:** Identify the stream with the second-highest score and present it as a viable alternative. Briefly explain why it could also be a good fit.
4.  **Actionable Next Steps:** Provide 3-4 clear, actionable next steps for the student. For example: "Talk to a senior studying in the Science stream," "Try a free online introductory course in programming," or "Visit a career fair to explore different professions."

Your response must be structured according to the provided output schema. Be encouraging and supportive in your tone.`,
});

const streamRecommendationFlow = ai.defineFlow(
  {
    name: 'streamRecommendationFlow',
    inputSchema: StreamRecommendationInputSchema,
    outputSchema: StreamRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
