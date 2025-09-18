'use server';
/**
 * @fileOverview A flow for generating a personalized study schedule.
 *
 * - generateStudySchedule - A function that generates a study plan based on an exam or goal.
 * - GenerateStudyScheduleInput - The input type for the function.
 * - GenerateStudyScheduleOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStudyScheduleInputSchema = z.object({
  goal: z.string().describe('The academic goal or exam name (e.g., "Prepare for B.Tech in Computer Science", "Final Chemistry Exam").'),
  durationInDays: z.number().optional().describe('The number of days to plan for. If not provided, assume a reasonable default based on the goal (e.g., 90 days for college prep, 30 for an exam).'),
});
export type GenerateStudyScheduleInput = z.infer<typeof GenerateStudyScheduleInputSchema>;

const StudyMilestoneSchema = z.object({
    title: z.string().describe('The title of the milestone.'),
    date: z.string().describe('The suggested date for this milestone in YYYY-MM-DD format.'),
    description: z.string().describe('A brief, encouraging description of what to do for this milestone.'),
    icon: z.string().describe('A relevant icon name from lucide-react (e.g., "BookOpen", "FileText", "TestTubeDiagonal", "Dumbbell", "Landmark").'),
});

const GenerateStudyScheduleOutputSchema = z.object({
  milestones: z.array(StudyMilestoneSchema).describe('A list of 5-7 key study milestones leading up to the goal, including relevant government exams.'),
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

A student needs a study plan for the following goal: {{{goal}}}
Current Date: ${new Date().toISOString().split('T')[0]}
{{#if durationInDays}}
The student wants a plan for the next {{{durationInDays}}} days.
{{/if}}

Create a list of 5-7 key milestones for the student. The milestones should be spread out logically over the specified duration, or a reasonable default duration if not provided.
The tone should be positive and motivating. For each milestone, provide a title, a specific date (YYYY-MM-DD), a short description, and a relevant icon from this list: BookOpen, FileText, TestTubeDiagonal, Dumbbell, Landmark.

Importantly, if the goal is related to college entrance (like B.Tech, Medical, etc.), you MUST include milestones for major relevant government entrance exams (e.g., JEE Main, NEET, CUET) and their typical application deadlines.

Start with a broad topic review and get more specific, ending with a final review and a relaxation reminder right before the end date.
For a goal like "Prepare for B.Tech in Computer Science," milestones could include strengthening fundamentals in Physics/Math, a milestone for the "JEE Main Application Deadline", practicing mock entrance exams, researching colleges, and working on application essays.
For a goal like "Final Chemistry Exam," milestones would focus on specific topics, revision, and practice tests.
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
