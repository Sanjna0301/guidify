'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing stream recommendations (Science, Commerce, Arts) to students after 10th grade.
 *
 * - streamRecommendation - A function that takes student assessment answers and returns a recommended stream.
 * - StreamRecommendationInput - The input type for the streamRecommendation function.
 * - StreamRecommendationOutput - The return type for the streamRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {
    StreamRecommendationInputSchema,
    StreamRecommendationOutputSchema,
    type StreamRecommendationInput
} from '@/ai/schemas/recommendation-schemas';

export async function streamRecommendation(input: StreamRecommendationInput): Promise<import("@/ai/schemas/recommendation-schemas").StreamRecommendationOutput> {
  return streamRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'streamRecommendationPrompt',
  input: {schema: StreamRecommendationInputSchema},
  output: {schema: StreamRecommendationOutputSchema},
  prompt: `You are an expert career counselor for 10th-grade students in India. Your task is to provide a personalized stream recommendation (Science, Commerce, Arts) based on their answers to a psychometric assessment. The answers are on a Likert scale: Strongly Disagree, Disagree, Neutral, Agree, Strongly Agree.

**Student's Assessment Data:**

**1. Interests:**
{{#each interests}}
- Statement: "{{question}}"
  Response: {{answer}}
{{/each}}

**2. Aptitude:**
{{#each aptitude}}
- Statement: "{{question}}"
  Response: {{answer}}
{{/each}}

**3. Personality:**
{{#each personality}}
- Statement: "{{question}}"
  Response: {{answer}}
{{/each}}

**Analysis and Recommendation Task:**

1.  **Analyze Profile:** Interpret the student's responses to build a profile.
    *   **Science:** High scores here are for students who agree with being analytical, logical, curious about scientific concepts, and comfortable with abstract theory.
    *   **Commerce:** High scores for those who are organized, detail-oriented, good with numbers, and interested in business and economics.
    *   **Arts/Humanities:** High scores for those who are creative, expressive, empathetic, enjoy reading/writing, and are interested in social/cultural issues.

2.  **Scoring:** Based on the profile, provide a score from 0 to 100 for each of the three streams: Science, Commerce, and Arts. The scores should reflect the student's alignment with each stream based on their answers.

3.  **Primary Recommendation:** Identify the stream with the highest score as the primary recommendation. Provide a detailed, personalized reasoning for this choice, referencing specific answers from the assessment. For example, "Your strong agreement with enjoying logical puzzles and scientific discoveries suggests a high aptitude for the Science stream." List suggested core subjects, potential elective subjects, and at least 5 relevant career paths. Also, list 2-3 major government entrance exams relevant to this stream (e.g., JEE Main for Science, CLAT for Arts).

4.  **Secondary Recommendation:** Identify the stream with the second-highest score and present it as a viable alternative. Briefly explain why it could also be a good fit, again referencing their answers.

5.  **Actionable Next Steps:** Provide 3-4 clear, actionable next steps for the student. These should be practical, such as "Talk to a senior studying in the Science stream," or "Try a free online introductory course in coding to explore your interest in Computer Science."

Your response must be structured according to the provided output schema. Use an encouraging and supportive tone.`,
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

    