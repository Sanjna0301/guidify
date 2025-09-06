
'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing college course and career recommendations to students after 12th grade.
 *
 * - careerCollegeRecommendation - A function that takes student assessment answers and returns recommended courses and careers.
 * - CareerCollegeRecommendationInput - The input type for the function.
 * - CareerCollegeRecommendationOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import { 
    CareerCollegeRecommendationInputSchema, 
    CareerCollegeRecommendationOutputSchema, 
    type CareerCollegeRecommendationInput 
} from '@/ai/schemas/recommendation-schemas';


export async function careerCollegeRecommendation(input: CareerCollegeRecommendationInput): Promise<import("@/ai/schemas/recommendation-schemas").CareerCollegeRecommendationOutput> {
  return careerCollegeRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerCollegeRecommendationPrompt',
  input: {schema: CareerCollegeRecommendationInputSchema},
  output: {schema: CareerCollegeRecommendationOutputSchema},
  prompt: `You are an expert career counselor for students in India who have completed 12th grade. Your task is to provide personalized recommendations for college courses (degrees, diplomas, etc.) and career paths based on their answers to a detailed assessment.

**Student's Assessment Data:**

**1. Academic Interests:**
{{#each academicInterests}}
- Q: {{question}}
  A: {{answer}}
{{/each}}

**2. Skills Assessment:**
{{#each skillsAssessment}}
- Q: {{question}}
  A: {{answer}}
{{/each}}

**3. Career Goals:**
{{#each careerGoals}}
- Q: {{question}}
  A: {{answer}}
{{/each}}

**4. Work Environment Preferences:**
{{#each workEnvironment}}
- Q: {{question}}
  A: {{answer}}
{{/each}}

**5. Future Aspirations:**
{{#each futureAspirations}}
- Q: {{question}}
  A: {{answer}}
{{/each}}

**Analysis and Recommendation Task:**

1.  **Scoring:** Based on the answers, provide a score from 0 to 100 for each of the five career fields: Technology/Engineering, Business/Commerce, Arts/Humanities, Healthcare/Medical, and Vocational/Skill-based.
2.  **Recommendations:** Generate 3-4 diverse and personalized recommendations. For each recommendation, specify the type (Bachelor Degree, Diploma, etc.), the name of the course/program, a strong reasoning that connects the recommendation to the student's specific answers, and a list of potential careers. The recommendations should be varied; for example, suggest one degree, one professional course, and one diploma if applicable.
3.  **Actionable Next Steps:** Provide 3-4 clear, actionable next steps for the student. These should be practical, such as "Research the syllabus for B.Tech in Computer Science at top universities," "Connect with professionals in the marketing field on LinkedIn," or "Build a small project to practice your coding skills."

Your response must be structured according to the provided output schema. Use an encouraging and realistic tone.`,
});

const careerCollegeRecommendationFlow = ai.defineFlow(
  {
    name: 'careerCollegeRecommendationFlow',
    inputSchema: CareerCollegeRecommendationInputSchema,
    outputSchema: CareerCollegeRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
