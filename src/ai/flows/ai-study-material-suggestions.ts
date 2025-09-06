// src/ai/flows/ai-study-material-suggestions.ts
'use server';
/**
 * @fileOverview AI-driven study material suggestions flow.
 *
 * - getStudyMaterialSuggestions - A function that suggests study materials based on user's subject choices.
 * - StudyMaterialSuggestionsInput - The input type for the getStudyMaterialSuggestions function.
 * - StudyMaterialSuggestionsOutput - The return type for the getStudyMaterialSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StudyMaterialSuggestionsInputSchema = z.object({
  subject: z.string().describe('The subject for which study materials are needed.'),
  gradeLevel: z.string().describe('The grade level of the student.'),
  learningStyle: z.string().describe('The preferred learning style of the student (e.g., visual, auditory, kinesthetic).'),
});
export type StudyMaterialSuggestionsInput = z.infer<typeof StudyMaterialSuggestionsInputSchema>;

const StudyMaterialSuggestionsOutputSchema = z.object({
  suggestedMaterials: z.array(
    z.object({
      title: z.string().describe('The title of the study material.'),
      type: z.string().describe('The type of study material (e.g., textbook, video, online course).'),
      url: z.string().optional().describe('The URL where the study material can be accessed.'),
      description: z.string().describe('A brief description of the study material.'),
    })
  ).describe('A list of suggested study materials.'),
});
export type StudyMaterialSuggestionsOutput = z.infer<typeof StudyMaterialSuggestionsOutputSchema>;

export async function getStudyMaterialSuggestions(input: StudyMaterialSuggestionsInput): Promise<StudyMaterialSuggestionsOutput> {
  return studyMaterialSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'studyMaterialSuggestionsPrompt',
  input: {schema: StudyMaterialSuggestionsInputSchema},
  output: {schema: StudyMaterialSuggestionsOutputSchema},
  prompt: `You are an AI assistant that suggests study materials for students.

  Given the subject, grade level, and learning style of the student, suggest a list of study materials that would be helpful for them.

  Subject: {{{subject}}}
  Grade Level: {{{gradeLevel}}}
  Learning Style: {{{learningStyle}}}

  Please provide the title, type (e.g., textbook, video, online course), URL (if available), and a brief description for each suggested material.
`,
});

const studyMaterialSuggestionsFlow = ai.defineFlow(
  {
    name: 'studyMaterialSuggestionsFlow',
    inputSchema: StudyMaterialSuggestionsInputSchema,
    outputSchema: StudyMaterialSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
