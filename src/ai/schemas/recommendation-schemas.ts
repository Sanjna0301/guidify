/**
 * @fileOverview This file defines the Zod schemas and TypeScript types for recommendation flows.
 * By separating schemas from the flows, we can use them in both client and server components
 * without violating the 'use server' directive constraints.
 */

import {z} from 'zod';

const QuestionAnswerSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

// Schemas for Stream Recommendation (10th Grade)
export const StreamRecommendationInputSchema = z.object({
  interests: z.array(QuestionAnswerSchema),
  aptitude: z.array(QuestionAnswerSchema),
  personality: z.array(QuestionAnswerSchema),
  // Deprecated fields, kept for schema compatibility but will be empty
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
    potentialCareers: z.array(z.string()).describe('A list of potential career paths and relevant government exams.'),
  }),
  secondaryRecommendation: z.object({
    stream: z.enum(['Science', 'Commerce', 'Arts/Humanities', 'Vocational']),
    reasoning: z.string().describe('A detailed explanation of why this is a good alternative stream.'),
  }).optional(),
  actionableNextSteps: z.array(z.string()).describe('A list of 3-4 concrete, actionable steps the student can take next.'),
});
export type StreamRecommendationOutput = z.infer<typeof StreamRecommendationOutputSchema>;


// Schemas for Career & College Recommendation (12th Grade)
export const CareerCollegeRecommendationInputSchema = z.object({
  academicInterests: z.array(QuestionAnswerSchema),
  skillsAssessment: z.array(QuestionAnswerSchema),
  workEnvironment: z.array(QuestionAnswerSchema),
  futureAspirations: z.array(QuestionAnswerSchema),
  // Deprecated field
  careerGoals: z.array(QuestionAnswerSchema),
});
export type CareerCollegeRecommendationInput = z.infer<typeof CareerCollegeRecommendationInputSchema>;

const RecommendationSchema = z.object({
    type: z.enum(['Bachelor Degree', 'Diploma Course', 'Professional Course', 'Skill-based Program']),
    name: z.string().describe('The specific name of the course or program (e.g., "B.Tech in Computer Science", "Diploma in Digital Marketing").'),
    reasoning: z.string().describe('A detailed explanation of why this course is recommended, linking back to the user\'s answers.'),
    potentialCareers: z.array(z.string()).describe('A list of potential career paths and relevant government exams after completing this course.'),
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

    