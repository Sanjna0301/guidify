'use server';
/**
 * @fileOverview A flow for generating a personalized study schedule.
 *
 * - generateStudySchedule - A function that generates a study plan based on an exam.
 * - GenerateStudyScheduleInput - The input type for the function.
 * - GenerateStudyScheduleOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { FileText, Landmark, TestTubeDiagonal, Dumbbell, BookOpen } from 'lucide-react';


const GenerateStudyScheduleInputSchema = z.object({
  examName: z.string().describe('The name of the exam (e.g., "Final Chemistry Exam").'),
  examDate: z.string().describe('The date of the exam in YYYY-MM-DD format.'),
});
export type GenerateStudyScheduleInput = z.infer<typeof GenerateStudyScheduleInputSchema>;

const StudyMilestoneSchema = z.object({
    title: z.string().describe('The title of the milestone.'),
    date: z.string().describe('The suggested date for this milestone in YYYY-MM-DD format.'),
    description: z.string().describe('A brief, encouraging description of what to do for this milestone.'),
    icon: z.string().describe('A relevant icon name from lucide-react (e.g., "BookOpen", "FileText", "TestTubeDiagonal", "Dumbbell", "Landmark").'),
});

const GenerateStudyScheduleOutputSchema = z.object({
  milestones: z.array(StudyMilestoneSchema).describe('A list of 5-7 key study milestones leading up to the exam.'),
});
export type GenerateStudyScheduleOutput = z.infer<typeof GenerateStudyScheduleOutputSchema>;

export async function generateStudySchedule(input: GenerateStudyScheduleInput): Promise<GenerateStudyScheduleOutput> {
  return generateStudyScheduleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStudySchedulePrompt',
  input: {schema: GenerateStudyScheduleInputSchema},
  output: {schema: GenerateStudyScheduleOutputSchema},
  prompt: `You are an expert academic coach who creates encouraging and practical study schedules.

A student needs a study plan for their upcoming exam.
Exam Name: {{{examName}}}
Exam Date: {{{examDate}}}
Current Date: ${new Date().toISOString().split('T')[0]}

Create a list of 5-7 key milestones for the student. The milestones should be spread out logically between today and the exam date.
The tone should be positive and motivating. For each milestone, provide a title, a specific date (YYYY-MM-DD), a short description, and a relevant icon from this list: BookOpen, FileText, TestTubeDiagonal, Dumbbell, Landmark.

Start with a broad topic review and get more specific, ending with a final review and a relaxation reminder right before the exam.
`,
});

const generateStudyScheduleFlow = ai.defineFlow(
  {
    name: 'generateStudyScheduleFlow',
    inputSchema: GenerateStudyScheduleInputSchema,
    outputSchema: GenerateStudyScheduleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
