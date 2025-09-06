
'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing college course and career recommendations to students after 12th grade.
 *
 * - careerCollegeRecommendation - A function that takes student assessment answers and returns recommended courses and careers.
 * - CareerCollegeRecommendationInput - The input type for the function.
 * - CareerCollegeRecommendationOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuestionAnswerSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

export const CareerCollegeRecommendationInputSchema = z.object({
  academicInterests: z.array(QuestionAnswerSchema),
  skillsAssessment: z.array(QuestionAnswerSchema),
  careerGoals: z.array(QuestionAnswerSchema),
  workEnvironment: z.array(QuestionAnswerSchema),
  futureAspirations: z.array(QuestionAnswerSchema),
});
export type CareerCollegeRecommendationInput = z.infer<typeof CareerCollegeRecommendationInputSchema>;

const RecommendationSchema = z.object({
    type: z.enum(['Bachelor Degree', 'Diploma Course', 'Professional Course', 'Skill-based Program']),
    name: z.string().describe('The specific name of the course or program (e.g., "B.Tech in Computer Science", "Diploma in Digital Marketing").'),
    reasoning: z.string().describe('A detailed explanation of why this course is recommended, linking back to the user\'s answers.'),
    potentialCareers: z.array(z.string()).describe('A list of potential career paths after completing this course.'),
});

export const CareerCollegeRecommendationOutputSchema = z.object({
  scores: z.object({
    technology: z.number().describe('A score from 0 to 100 for the Technology/Engineering field.'),
    business: z.number().describe('A score from 0 to 100 for the Business/Commerce field.'),
    humanities: z.number().describe('A score from 0 to 100 for the Arts/Humanities field.'),
    healthcare: z.number().describe('A score from 0 to 100 for the Healthcare/Medical field.'),
    vocational: z.number().describe('A score from 0 to 100 for Vocational/Skill-based fields.'),
  }),
  recommendations: z.array(RecommendationSchema).describe('A list of 3-4 diverse and personalized recommendations.'),
  actionableNextSteps: z.array(z.string()).describe('A list of 3-4 concrete, actionable steps the student can take next.'),
});
export type CareerCollegeRecommendationOutput = z.infer<typeof CareerCollegeRecommendationOutputSchema>;


export async function careerCollegeRecommendation(input: CareerCollegeRecommendationInput): Promise<CareerCollegeRecommendationOutput> {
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
