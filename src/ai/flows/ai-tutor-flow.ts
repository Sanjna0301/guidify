'use server';
/**
 * @fileOverview An AI Tutor flow for answering student questions.
 *
 * - aiTutor - A function that provides answers to student questions.
 * - AiTutorInput - The input type for the aiTutor function.
 * - AiTutorOutput - The return type for the aiTutor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiTutorInputSchema = z.object({
  question: z.string().describe('The student\'s question.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).optional().describe('The conversation history.'),
});
export type AiTutorInput = z.infer<typeof AiTutorInputSchema>;

const AiTutorOutputSchema = z.object({
  answer: z.string().describe('The AI tutor\'s answer to the question.'),
});
export type AiTutorOutput = z.infer<typeof AiTutorOutputSchema>;

export async function aiTutor(input: AiTutorInput): Promise<AiTutorOutput> {
  return aiTutorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiTutorPrompt',
  input: {schema: AiTutorInputSchema},
  output: {schema: AiTutorOutputSchema},
  prompt: `You are an expert AI Tutor for students. Your goal is to provide clear, concise, and helpful answers to their questions across a wide range of subjects.

Be encouraging and supportive in your tone. If you don't know the answer, say so honestly rather than making something up.

Here is the conversation history so far:
{{#if history}}
{{#each history}}
- {{role}}: {{{content}}}
{{/each}}
{{/if}}

Here is the student's latest question:
"{{{question}}}"

Please provide a helpful and accurate answer. Break down complex topics into smaller, easy-to-understand parts.
`,
});

const aiTutorFlow = ai.defineFlow(
  {
    name: 'aiTutorFlow',
    inputSchema: AiTutorInputSchema,
    outputSchema: AiTutorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
