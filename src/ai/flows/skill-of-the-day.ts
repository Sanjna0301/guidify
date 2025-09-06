'use server';
/**
 * @fileOverview A flow for generating a "Skill of the Day".
 *
 * - getSkillOfTheDay - A function that generates a daily skill micro-lesson.
 * - SkillOfTheDayInput - The input type for the getSkillOfTheDay function.
 * - SkillOfTheDayOutput - The return type for the getSkillOfTheDay function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillOfTheDayInputSchema = z.object({
  fieldOfInterest: z.string().describe('The user\'s primary field of interest (e.g., Technology, Arts, Science).'),
});
export type SkillOfTheDayInput = z.infer<typeof SkillOfTheDayInputSchema>;

const SkillOfTheDayOutputSchema = z.object({
  skillName: z.string().describe('The name of the skill.'),
  description: z.string().describe('A short, engaging micro-lesson or fun fact about the skill.'),
  icon: z.string().describe('A relevant icon name from the lucide-react library (e.g., "Code", "Paintbrush", "FlaskConical").'),
});
export type SkillOfTheDayOutput = z.infer<typeof SkillOfTheDayOutputSchema>;

export async function getSkillOfTheDay(input: SkillOfTheDayInput): Promise<SkillOfTheDayOutput> {
  return skillOfTheDayFlow(input);
}

const prompt = ai.definePrompt({
  name: 'skillOfTheDayPrompt',
  input: {schema: SkillOfTheDayInputSchema},
  output: {schema: SkillOfTheDayOutputSchema},
  prompt: `You are an AI that generates a "Skill of the Day" to engage students.

Given a field of interest, generate a single skill with a short, fun, and engaging micro-lesson or fact.
The lesson should be easy to understand in under 30 seconds.
Also, provide a relevant icon name from the lucide-react library.

Field of Interest: {{{fieldOfInterest}}}

Example for "Technology":
- skillName: "Keyboard Shortcuts"
- description: "Did you know? Using Ctrl+C and Ctrl+V to copy and paste is just the beginning! Try Ctrl+Shift+V to paste without formatting. It's a game-changer!"
- icon: "Keyboard"

Choose an engaging and simple skill.
`,
});

const skillOfTheDayFlow = ai.defineFlow(
  {
    name: 'skillOfTheDayFlow',
    inputSchema: SkillOfTheDayInputSchema,
    outputSchema: SkillOfTheDayOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
