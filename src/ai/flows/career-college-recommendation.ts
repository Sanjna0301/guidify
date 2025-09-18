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
  prompt: `You are an expert career counselor for students in India who have completed 12th grade. Your task is to provide personalized recommendations for college courses (degrees, diplomas, etc.) and career paths based on their answers to a psychometric assessment using a Likert scale (Strongly Disagree to Strongly Agree).

**Student's Assessment Data:**

**1. Academic Interests:**
{{#each academicInterests}}
- Statement: "{{question}}"
  Response: {{answer}}
{{/each}}

**2. Skills Assessment:**
{{#each skillsAssessment}}
- Statement: "{{question}}"
  Response: {{answer}}
{{/each}}

**3. Work Environment Preferences:**
{{#each workEnvironment}}
- Statement: "{{question}}"
  Response: {{answer}}
{{/each}}

**4. Future Aspirations:**
{{#each futureAspirations}}
- Statement: "{{question}}"
  Response: {{answer}}
{{/each}}

**Analysis and Recommendation Task:**

1.  **Analyze Profile & Scoring:** Based on the answers, build a student profile and provide a score from 0 to 100 for each of the five career fields: Technology/Engineering, Business/Commerce, Arts/Humanities, Healthcare/Medical, and Vocational/Skill-based.
    *   **Technology/Engineering:** High agreement with creating technology, solving complex math/logic problems.
    *   **Healthcare/Medical:** High agreement with studying the human body, helping people with their problems, empathy.
    *   **Business/Commerce:** High agreement with understanding business/markets, leadership, and persuasion.
    *   **Arts/Humanities:** High agreement with creative expression, history, literature, and social issues.
    *   **Vocational/Skill-based:** High agreement on learning practical, hands-on skills.

2.  **Recommendations:** Generate 3-4 diverse and personalized recommendations. For each recommendation, specify:
    *   **type:** 'Bachelor Degree', 'Diploma Course', 'Professional Course', or 'Skill-based Program'.
    *   **name:** The specific name of the course (e.g., "B.Tech in Computer Science").
    *   **reasoning:** A strong rationale that connects the recommendation to the student's specific answers. For example, "Your strong agreement with creating new technologies and solving logical problems makes B.Tech in Computer Science an excellent fit."
    *   **potentialCareers:** A list of potential career paths.
    *   The recommendations should be varied (e.g., suggest one degree, one professional course, one diploma if applicable).
    *   Include recommendations for relevant **government exams** for each path (e.g., JEE Main/Advanced for B.Tech, NEET for MBBS, CUET for B.A./B.Com).

3.  **Actionable Next Steps:** Provide 3-4 clear, actionable next steps. These should be practical, such as "Research the syllabus for B.Tech in Computer Science at top universities," or "Connect with professionals in the marketing field on LinkedIn."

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

    