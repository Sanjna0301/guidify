# Project Code Backup

This file contains the entire codebase for your project, consolidated for easy copying.

---

### File: `.env`

```
NEXT_PUBLIC_FIREBASE_PROJECT_ID=guidify-hq0q1
NEXT_PUBLIC_FIREBASE_APP_ID=1:430691610398:web:aa1b4415e707c7dcdba30f
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=guidify-hq0q1.firebasestorage.app
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyCi0e0p-YKYNQ76s1sS-AQIVyOiK7aSU_c
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=guidify-hq0q1.firebaseapp.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=430691610398
```

---

### File: `README.md`

```md
# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.
```

---

### File: `apphosting.yaml`

```yaml
# Settings to manage and configure a Firebase App Hosting backend.
# https://firebase.google.com/docs/app-hosting/configure

runConfig:
  # Increase this value if you'd like to automatically spin up
  # more instances in response to increased traffic.
  maxInstances: 1
```

---

### File: `components.json`

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "iconLibrary": "lucide"
}
```

---

### File: `next.config.ts`

```ts
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
```

---

### File: `package.json`

```json
{
  "name": "nextn",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev --turbopack",
    "genkit:dev": "genkit start -- tsx src/ai/dev.ts",
    "genkit:watch": "genkit start -- tsx --watch src/ai/dev.ts",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@genkit-ai/googleai": "^1.14.1",
    "@genkit-ai/next": "^1.14.1",
    "@hookform/resolvers": "^4.1.3",
    "@radix-ui/react-accordion": "^1.2.3",
    "@radix-ui/react-alert-dialog": "^1.1.6",
    "@radix-ui/react-avatar": "^1.1.3",
    "@radix-ui/react-checkbox": "^1.1.4",
    "@radix-ui/react-collapsible": "^1.1.11",
    "@radix-ui/react-dialog": "^1.1.6",
    "@radix-ui/react-dropdown-menu": "^2.1.6",
    "@radix-ui/react-label": "^2.1.2",
    "@radix-ui/react-menubar": "^1.1.6",
    "@radix-ui/react-popover": "^1.1.6",
    "@radix-ui/react-progress": "^1.1.2",
    "@radix-ui/react-radio-group": "^1.2.3",
    "@radix-ui/react-scroll-area": "^1.2.3",
    "@radix-ui/react-select": "^2.1.6",
    "@radix-ui/react-separator": "^1.1.2",
    "@radix-ui/react-slider": "^1.2.3",
    "@radix-ui/react-slot": "^1.2.3",
    "@radix-ui/react-switch": "^1.1.3",
    "@radix-ui/react-tabs": "^1.1.3",
    "@radix-ui/react-toast": "^1.2.6",
    "@radix-ui/react-tooltip": "^1.1.8",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "date-fns": "^3.6.0",
    "dotenv": "^16.5.0",
    "embla-carousel-react": "^8.6.0",
    "firebase": "^10.12.2",
    "framer-motion": "^11.5.1",
    "genkit": "^1.14.1",
    "lucide-react": "^0.475.0",
    "next": "15.3.3",
    "patch-package": "^8.0.0",
    "react": "^18.3.1",
    "react-day-picker": "^8.10.1",
    "react-dom": "^18.3.1",
    "react-firebase-hooks": "^5.1.1",
    "react-hook-form": "^7.54.2",
    "recharts": "^2.15.1",
    "tailwind-merge": "^3.0.1",
    "tailwindcss-animate": "^1.0.7",
    "zod": "^3.24.2"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "genkit-cli": "^1.14.1",
    "postcss": "^8",
    "tailwindcss": "^3.4.1",
    "typescript": "^5"
  }
}
```

---

### File: `src/ai/dev.ts`

```ts
import { config } from 'dotenv';
config();

import '@/ai/flows/stream-recommendation.ts';
import '@/ai/flows/career-college-recommendation.ts';
import '@/ai/flows/ai-study-material-suggestions.ts';
import '@/ai/flows/skill-of-the-day.ts';
import '@/ai/flows/day-in-the-life.ts';
import '@/ai/flows/generate-study-schedule.ts';
import '@/ai/flows/generate-flashcards.ts';
import '@/ai/flows/campus-tour-guide.ts';
import '@/ai/flows/ai-tutor-flow.ts';
import '@/ai/schemas/recommendation-schemas.ts';
```

---

### File: `src/ai/flows/ai-study-material-suggestions.ts`

```ts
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
```

---

### File: `src/ai/flows/ai-tutor-flow.ts`

```ts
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
```

---

### File: `src/ai/flows/campus-tour-guide.ts`

```ts
'use server';
/**
 * @fileOverview A flow for generating an AI-powered campus tour.
 *
 * - getCampusTour - A function that generates a virtual tour script.
 * - CampusTourInput - The input type for the function.
 * - CampusTourOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CampusTourInputSchema = z.object({
  collegeName: z.string().describe('The name of the college for the tour.'),
});
export type CampusTourInput = z.infer<typeof CampusTourInputSchema>;

const CampusTourOutputSchema = z.object({
  tourScript: z.string().describe('A short, engaging, first-person script for a virtual campus tour, as if an AI guide is speaking.'),
});
export type CampusTourOutput = z.infer<typeof CampusTourOutputSchema>;

export async function getCampusTour(input: CampusTourInput): Promise<CampusTourOutput> {
  return campusTourFlow(input);
}

const prompt = ai.definePrompt({
  name: 'campusTourPrompt',
  input: {schema: CampusTourInputSchema},
  output: {schema: CampusTourOutputSchema},
  prompt: `You are a friendly and knowledgeable AI campus tour guide.

A student wants a virtual tour of {{{collegeName}}}.

Create a short, engaging, first-person script (about 150-200 words) for the tour. Start with a welcoming line like "Hello and welcome to the virtual tour of...".

Mention a few key highlights of the campus, such as a famous landmark, a notable department, unique facilities, or a fun fact. Make it sound exciting and informative.
`,
});

const campusTourFlow = ai.defineFlow(
  {
    name: 'campusTourFlow',
    inputSchema: CampusTourInputSchema,
    outputSchema: CampusTourOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
```

---

### File: `src/ai/flows/career-college-recommendation.ts`

```ts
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
```

---

### File: `src/ai/flows/day-in-the-life.ts`

```ts
// src/ai/flows/day-in-the-life.ts
'use server';
/**
 * @fileOverview A flow for generating a "day in the life" story for a specific job.
 *
 * - getDayInTheLife - A function that generates a short story.
 * - DayInTheLifeInput - The input type for the getDayInTheLife function.
 * - DayInTheLifeOutput - The return type for the getDayInTheLife function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DayInTheLifeInputSchema = z.object({
  jobTitle: z.string().describe('The job title for the story (e.g., "Software Developer").'),
  degree: z.string().describe('The degree the person holds (e.g., "Bachelor of Science").'),
});
export type DayInTheLifeInput = z.infer<typeof DayInTheLifeInputSchema>;

const DayInTheLifeOutputSchema = z.object({
  story: z.string().describe('A short, engaging, first-person story about a typical day in the specified job role.'),
});
export type DayInTheLifeOutput = z.infer<typeof DayInTheLifeOutputSchema>;

export async function getDayInTheLife(input: DayInTheLifeInput): Promise<DayInTheLifeOutput> {
  return dayInTheLifeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dayInTheLifePrompt',
  input: {schema: DayInTheLifeInputSchema},
  output: {schema: DayInTheLifeOutputSchema},
  prompt: `You are a creative storyteller who writes engaging narratives.

Create a short, engaging, first-person story (about 150-200 words) about a typical day for a professional in the role of a {{{jobTitle}}} who holds a {{{degree}}}.

The story should be relatable and inspiring for a student exploring career options. It should highlight key activities, challenges, and rewarding aspects of the job.

Make the tone optimistic and conversational. Start the story with "My alarm goes off at..." and write it from the professional's perspective.
`,
});

const dayInTheLifeFlow = ai.defineFlow(
  {
    name: 'dayInTheLifeFlow',
    inputSchema: DayInTheLifeInputSchema,
    outputSchema: DayInTheLifeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
```

---

### File: `src/ai/flows/generate-flashcards.ts`

```ts
'use server';
/**
 * @fileOverview A flow for generating flashcards on a given topic.
 *
 * - generateFlashcards - A function that creates a set of flashcards.
 * - GenerateFlashcardsInput - The input type for the function.
 * - GenerateFlashcardsOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFlashcardsInputSchema = z.object({
  topic: z.string().describe('The topic for which to generate flashcards.'),
});
export type GenerateFlashcardsInput = z.infer<typeof GenerateFlashcardsInputSchema>;

const FlashcardSchema = z.object({
    question: z.string().describe('The question or term on the front of the flashcard.'),
    answer: z.string().describe('The answer or definition on the back of the flashcard.'),
});

const GenerateFlashcardsOutputSchema = z.object({
  flashcards: z.array(FlashcardSchema).describe('An array of 8-10 flashcards on the given topic.'),
});
export type GenerateFlashcardsOutput = z.infer<typeof GenerateFlashcardsOutputSchema>;

export async function generateFlashcards(input: GenerateFlashcardsInput): Promise<GenerateFlashcardsOutput> {
  return generateFlashcardsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFlashcardsPrompt',
  input: {schema: GenerateFlashcardsInputSchema},
  output: {schema: GenerateFlashcardsOutputSchema},
  prompt: `You are an expert educator who creates concise and effective study materials.

A student wants to generate flashcards for the following topic: {{{topic}}}

Please generate a set of 8-10 flashcards. Each flashcard should have a clear question and a straightforward answer.
The questions should cover the most important concepts within the topic.
The answers should be correct, concise, and easy to understand.
`,
});

const generateFlashcardsFlow = ai.defineFlow(
  {
    name: 'generateFlashcardsFlow',
    inputSchema: GenerateFlashcardsInputSchema,
    outputSchema: GenerateFlashcardsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
```

---

### File: `src/ai/flows/generate-study-schedule.ts`

```ts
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
```

---

### File: `src/ai/flows/skill-of-the-day.ts`

```ts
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
```

---

### File: `src/ai/flows/stream-recommendation.ts`

```ts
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
```

---

### File: `src/ai/genkit.ts`

```ts
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [googleAI({apiVersion: 'v1beta'})],
  model: 'googleai/gemini-2.5-flash',
});
```

---

### File: `src/ai/schemas/recommendation-schemas.ts`

```ts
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
```

---

### File: `src/app/actions.ts`

```ts
"use server";

import { streamRecommendation } from "@/ai/flows/stream-recommendation";
import { careerCollegeRecommendation } from "@/ai/flows/career-college-recommendation";
import { getStudyMaterialSuggestions, StudyMaterialSuggestionsInput } from "@/ai/flows/ai-study-material-suggestions";
import { getSkillOfTheDay, SkillOfTheDayInput } from "@/ai/flows/skill-of-the-day";
import { getDayInTheLife, DayInTheLifeInput } from "@/ai/flows/day-in-the-life";
import { generateStudySchedule, GenerateStudyScheduleInput } from "@/ai/flows/generate-study-schedule";
import { generateFlashcards, GenerateFlashcardsInput } from "@/ai/flows/generate-flashcards";
import { getCampusTour, CampusTourInput } from "@/ai/flows/campus-tour-guide";
import { StreamRecommendationInput, CareerCollegeRecommendationInput } from "@/ai/schemas/recommendation-schemas";
import { aiTutor, AiTutorInput } from "@/ai/flows/ai-tutor-flow";
import { saveUserAssessment, getUserAssessment, saveUserRoadmap, getUserRoadmap } from "@/services/userData";

export async function getStreamRecommendations(userId: string, input: StreamRecommendationInput) {
    try {
        const result = await streamRecommendation(input);
        await saveUserAssessment(userId, 'stream', result);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to get stream recommendations." };
    }
}

export async function getCareerCollegeRecommendations(userId: string, input: CareerCollegeRecommendationInput) {
    try {
        const result = await careerCollegeRecommendation(input);
        await saveUserAssessment(userId, 'career', result);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to get career and college recommendations." };
    }
}

export async function fetchUserAssessment(userId: string, assessmentType: 'stream' | 'career') {
    try {
        let result = await getUserAssessment(userId, assessmentType);
        if (result && result.completedAt) {
            // Convert Firestore Timestamp to a serializable format (ISO string)
            const { completedAt, ...rest } = result;
            result = {
                ...rest,
                completedAt: completedAt.toDate().toISOString(),
            };
        }
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to fetch assessment results." };
    }
}


export async function getStudySuggestions(input: StudyMaterialSuggestionsInput) {
  try {
    const result = await getStudyMaterialSuggestions(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to get study material suggestions." };
  }
}

export async function fetchSkillOfTheDay(input: SkillOfTheDayInput) {
  try {
    const result = await getSkillOfTheDay(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to get skill of the day." };
  }
}

export async function fetchDayInTheLife(input: DayInTheLifeInput) {
  try {
    const result = await getDayInTheLife(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to get the story." };
  }
}

export async function createStudySchedule(userId: string, input: GenerateStudyScheduleInput) {
    try {
        const result = await generateStudySchedule(input);
        if (input.goal) {
            await saveUserRoadmap(userId, input.goal, result);
        }
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to generate study schedule." };
    }
}

export async function fetchUserRoadmap(userId: string, goal: string) {
    try {
        let result = await getUserRoadmap(userId, goal);
         if (result && result.createdAt) {
            // Convert Firestore Timestamp to a serializable format (ISO string)
            const { createdAt, ...rest } = result;
            result = {
                ...rest,
                createdAt: createdAt.toDate().toISOString(),
            };
        }
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to fetch roadmap." };
    }
}


export async function createFlashcards(input: GenerateFlashcardsInput) {
    try {
        const result = await generateFlashcards(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to generate flashcards." };
    }
}

export async function fetchCampusTour(input: CampusTourInput) {
  try {
    const result = await getCampusTour(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to get the tour." };
  }
}

export async function askAiTutor(input: AiTutorInput) {
    try {
        const result = await aiTutor(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to get answer from AI tutor." };
    }
}
```

---

### File: `src/app/dashboard/layout.tsx`

```tsx
'use client';

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import {
  Compass,
  GraduationCap,
  Map,
  BookOpen,
  Menu,
  User,
  LogOut,
  Layers,
  Users,
  Sparkles,
  School,
  CalendarCheck,
  Bot,
  Loader2,
  CalendarDays,
} from "lucide-react";
import { motion, AnimatePresence } from 'framer-motion';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { AiTutor } from "@/components/ai-tutor";
import { ThemeToggle, ThemeCustomizer } from "@/components/ui/theme-provider";
import { auth } from "@/lib/firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { useToast } from "@/hooks/use-toast";

const navigationItems = [
  { href: "/dashboard", icon: Compass, label: "Dashboard" },
  { href: "/dashboard/recommendations", icon: GraduationCap, label: "Recommendations" },
  { href: "/dashboard/career-paths", icon: Map, label: "Career Paths" },
  { href: "/dashboard/colleges", icon: School, label: "Colleges" },
  { href: "/dashboard/roadmap", icon: CalendarCheck, label: "Roadmap" },
  { href: "/dashboard/timeline", icon: CalendarDays, label: "Timeline" },
  { href: "/dashboard/study-materials", icon: BookOpen, label: "Study Materials" },
  { href: "/dashboard/flashcards", icon: Layers, label: "Flashcards" },
  { href: "/dashboard/mentors", icon: Users, label: "Mentors" },
  { href: "/dashboard/profile", icon: User, label: "Profile" },
];

const premiumItem = { href: "/dashboard/premium", icon: Sparkles, label: "Go Premium" };


function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = async () => {
    await auth.signOut();
    toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
    });
    router.push('/');
  }

  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navigationItems.filter(item => item.href !== '/dashboard/profile').map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton asChild isActive={pathname.startsWith(item.href)} tooltip={item.label}>
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton 
                  asChild 
                  isActive={pathname === premiumItem.href} 
                  tooltip={premiumItem.label} 
                  className="bg-primary/10 text-primary border border-primary/20 shadow-sm hover:bg-primary/20 relative overflow-hidden"
                >
                    <Link href={premiumItem.href}>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-[shimmer_2s_infinite]"/>
                        <premiumItem.icon />
                        <span>{premiumItem.label}</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
        <SidebarMenuButton onClick={handleLogout}>
            <LogOut />
            <span>Logout</span>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}

function AppHeader() {
  const { toggleSidebar } = useSidebar();
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const [user] = useAuthState(auth);
  
  const currentNavItem = [...navigationItems, premiumItem].find(item => pathname.startsWith(item.href));
  const pageTitle = currentNavItem ? currentNavItem.label : "Dashboard";
  
  const handleLogout = async () => {
    await auth.signOut();
    toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
    });
    router.push('/');
  }

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={toggleSidebar}
        >
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle Sidebar</span>
        </Button>
         <h1 className="text-xl font-semibold tracking-tight">{pageTitle}</h1>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Avatar className="h-10 w-10 border-2 border-primary/50">
                <AvatarImage src={user?.photoURL || undefined} alt="User Avatar" />
                <AvatarFallback>{user?.displayName?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
            </motion.button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
                <p>Signed in as</p>
                <p className="font-medium">{user?.email || 'student@guidify.com'}</p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard/profile">
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </Link>
            </DropdownMenuItem>
            <ThemeCustomizer />
            <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
       </div>
    </header>
  );
}

function FloatingTutorButton() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button
                    className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-2xl z-50"
                    size="icon"
                >
                    <Bot className="h-8 w-8" />
                    <span className="sr-only">Open AI Tutor</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl h-[80vh] flex flex-col p-0">
                <DialogHeader className="p-6 pb-2">
                    <DialogTitle className="text-2xl flex items-center gap-2">
                        <Sparkles className="h-6 w-6 text-primary" />
                        AI Tutor
                    </DialogTitle>
                    <DialogDescription>
                        Ask me anything about your studies! I can help with homework, explain concepts, and more.
                    </DialogDescription>
                </DialogHeader>
                <AiTutor isDialog />
            </DialogContent>
        </Dialog>
    );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [user, loading] = useAuthState(auth);
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
        router.push('/login');
    }
  }, [user, loading, router]);
  
  if (loading || !user) {
    return (
        <div className="flex h-screen items-center justify-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
    )
  }
  
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
           <AnimatePresence mode="wait">
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
        </main>
        <FloatingTutorButton />
      </SidebarInset>
    </SidebarProvider>
  );
}
```

---

### File: `src/app/dashboard/page.tsx`

```tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, GraduationCap, School, Lightbulb, Quote, CalendarCheck, Briefcase } from 'lucide-react';
import { fetchSkillOfTheDay, fetchDayInTheLife } from '@/app/actions';
import type { SkillOfTheDayOutput } from '@/ai/flows/skill-of-the-day';
import type { DayInTheLifeOutput } from '@/ai/flows/day-in-the-life';
import * as LucideIcons from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const motivationalQuotes = [
    "The secret to getting ahead is getting started.",
    "The expert in anything was once a beginner.",
    "Believe you can and you're halfway there.",
    "The only way to do great work is to love what you do.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "Don't watch the clock; do what it does. Keep going.",
    "The future belongs to those who believe in the beauty of their dreams."
];

const containerVariants = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

function SkillOfTheDay() {
  const [skill, setSkill] = useState<SkillOfTheDayOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadSkill() {
      setIsLoading(true);
      const response = await fetchSkillOfTheDay({ fieldOfInterest: 'Technology' });
      if (response.success && response.data) {
        setSkill(response.data);
      } else {
        console.error(response.error);
      }
      setIsLoading(false);
    }
    loadSkill();
  }, []);
  
  if (isLoading) {
    return (
      <Card className="shadow-sm hover:shadow-md transition-shadow">
        <CardHeader>
          <div className="flex items-center gap-4">
             <Skeleton className="h-12 w-12 rounded-xl" />
             <div className='space-y-2'>
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-52" />
             </div>
          </div>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-6 w-full" />
        </CardContent>
      </Card>
    )
  }

  if (!skill) return null;

  const Icon = (LucideIcons as any)[skill.icon] || Lightbulb;

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-transparent shadow-sm hover:shadow-md transition-shadow">
       <CardHeader>
        <div className="flex items-center gap-4">
           <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon className="h-6 w-6" />
          </div>
          <div>
            <CardTitle className="text-xl">Skill of the Day: {skill.skillName}</CardTitle>
            <CardDescription>A daily dose of knowledge to keep you sharp.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{skill.description}</p>
      </CardContent>
    </Card>
  );
}

function DayInTheLife() {
  const [story, setStory] = useState<DayInTheLifeOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadStory() {
      setIsLoading(true);
      const response = await fetchDayInTheLife({ jobTitle: 'Software Developer', degree: 'B.Tech in CS' });
      if (response.success && response.data) {
        setStory(response.data);
      } else {
        console.error(response.error);
      }
      setIsLoading(false);
    }
    loadStory();
  }, []);

  if (isLoading) {
    return (
      <Card className="shadow-sm hover:shadow-md transition-shadow">
        <CardHeader>
           <div className="flex items-center gap-4">
             <Skeleton className="h-12 w-12 rounded-xl" />
             <div className='space-y-2'>
                <Skeleton className="h-5 w-48" />
                <Skeleton className="h-4 w-32" />
             </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
        </CardContent>
      </Card>
    );
  }

  if (!story) return null;

  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-center gap-4">
           <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 text-accent-foreground">
              <Briefcase className="h-6 w-6" />
          </div>
          <div>
            <CardTitle className="text-xl">A Day in the Life of a Software Developer</CardTitle>
            <CardDescription>Get a glimpse into a real-world career.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground italic leading-relaxed">"{story.story}"</p>
      </CardContent>
       <CardFooter>
          <Button variant="outline" asChild>
              <Link href="/dashboard/career-paths">
                Explore More Careers
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
          </Button>
      </CardFooter>
    </Card>
  )
}

const mainFeatures = [
    {
        title: "Get Course & Career Recommendations",
        description: "Answer a few questions to find the perfect stream, college, or career path tailored to you.",
        href: "/dashboard/recommendations",
        icon: GraduationCap,
        cta: "Start an Assessment"
    },
    {
        title: "Create an AI-Powered Study Plan",
        description: "Get a personalized timeline for any academic goal, from exam prep to college applications.",
        href: "/dashboard/roadmap",
        icon: CalendarCheck,
        cta: "Generate a Roadmap"
    },
    {
        title: "Explore Colleges & Career Paths",
        description: "Search our directory of colleges and discover detailed information about different career options.",
        href: "/dashboard/colleges",
        icon: School,
        cta: "Start Exploring"
    }
]

export default function DashboardPage() {
    const [quote, setQuote] = useState('');

    useEffect(() => {
        setQuote(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);
    }, []);

  return (
    <div className="space-y-8">
      <motion.header 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
        >
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Welcome back, Student!</h1>
        <p className="text-muted-foreground mt-2 flex items-center gap-2">
            <Quote className="h-4 w-4" />
            <em>{quote}</em>
        </p>
      </motion.header>

      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.div className="lg:col-span-2 space-y-6" variants={itemVariants}>
            <Card className='shadow-lg'>
                <CardHeader>
                    <CardTitle>Your Guidify Tools</CardTitle>
                    <CardDescription>Everything you need to plan your academic and career journey.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   {mainFeatures.map(feature => (
                        <motion.div 
                          key={feature.title} 
                          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-lg border bg-background hover:bg-secondary/80 transition-colors"
                          whileHover={{ y: -2 }}
                        >
                           <div className="flex items-center gap-4">
                             <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <div className="max-w-lg">
                                <p className="font-semibold">{feature.title}</p>
                                <p className="text-sm text-muted-foreground">{feature.description}</p>
                            </div>
                           </div>
                           <Button asChild variant="secondary" className='w-full sm:w-auto'>
                             <Link href={feature.href}>{feature.cta}</Link>
                           </Button>
                        </motion.div>
                   ))}
                </CardContent>
            </Card>
        </motion.div>

        <motion.div className="space-y-6" variants={itemVariants}>
            <SkillOfTheDay />
            <DayInTheLife />
        </motion.div>
        
      </motion.div>
    </div>
  );
}
```

---

### File: `src/app/dashboard/recommendations/page.tsx`

```tsx
'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Microscope, GraduationCap, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

const assessmentOptions = [
  {
    title: 'Stream Selector (For 10th Grade)',
    description: 'Just finished 10th grade? This test will help you choose the right academic stream (Science, Commerce, or Arts) for your +1 and +2 years based on your interests and aptitude.',
    href: '/dashboard/recommendations/stream-selector',
    icon: Microscope,
    cta: 'Start Stream Assessment',
  },
  {
    title: 'Career & College Selector (For 12th Grade)',
    description: 'Ready for college? This assessment will recommend specific degrees, diplomas, and career paths that align with your skills, goals, and aspirations.',
    href: '/dashboard/recommendations/career-college-selector',
    icon: GraduationCap,
    cta: 'Start Career Assessment',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

export default function RecommendationsPage() {
  return (
    <div className="max-w-5xl mx-auto">
       <div className="text-center mb-12">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Lightbulb className="h-8 w-8" />
            </div>
          <h1 className="text-3xl md:text-4xl font-bold">Career & Course Recommendations</h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the right assessment for your academic stage to get personalized guidance for your future.
          </p>
        </div>

      <motion.div 
        className="grid gap-8 md:grid-cols-2"
        variants={containerVariants}
        initial="hidden"
        animate="show"
        >
        {assessmentOptions.map((option) => (
          <motion.div key={option.title} variants={itemVariants}>
            <Card className="flex flex-col h-full shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <CardHeader>
                    <div className="flex items-center gap-4">
                         <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                            <option.icon className="h-6 w-6" />
                        </div>
                        <div>
                             <CardTitle className="text-2xl">{option.title}</CardTitle>
                        </div>
                    </div>
                </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="text-base">{option.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full text-lg py-6">
                  <Link href={option.href}>
                    {option.cta}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
```

---

### File: `src/app/dashboard/timeline/page.tsx`

```tsx
'use client';
import { useState } from 'react';
import { timelineEvents } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import * as LucideIcons from 'lucide-react';

export default function TimelinePage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  
  const eventsByDate = timelineEvents.reduce((acc, event) => {
    const eventDate = new Date(event.date);
    const dateString = format(eventDate, 'yyyy-MM-dd');
    if (!acc[dateString]) {
      acc[dateString] = [];
    }
    acc[dateString].push(event);
    return acc;
  }, {} as Record<string, typeof timelineEvents>);

  const highlightedDays = Object.keys(eventsByDate).map(dateStr => new Date(dateStr));
  const selectedDateString = date ? format(date, 'yyyy-MM-dd') : '';
  const selectedEvents = eventsByDate[selectedDateString] || [];
  
  const sortedAllEvents = [...timelineEvents].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());


  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tight">Important Dates & Deadlines</h1>
        <p className="text-muted-foreground">Stay on top of college admissions and exam schedules.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 shadow-md">
            <CardContent className="p-2 md:p-6 flex justify-center">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md"
                    modifiers={{ highlighted: highlightedDays }}
                    modifiersClassNames={{
                        highlighted: "bg-primary/20 text-primary-foreground rounded-full",
                    }}
                />
            </CardContent>
        </Card>
        
        <div className="space-y-4">
            <Card className="shadow-md">
                <CardHeader>
                    <CardTitle>
                        Events for {date ? format(date, 'PPP') : '...'}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {selectedEvents.length > 0 ? (
                        <div className="space-y-4">
                        {selectedEvents.map(event => {
                             const Icon = (LucideIcons as any)[event.icon] || LucideIcons.CalendarDays;
                            return (
                                <div key={event.id} className="flex items-start gap-4">
                                     <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                                         <Icon className="h-5 w-5" />
                                     </div>
                                    <div>
                                        <h4 className="font-semibold">{event.title}</h4>
                                        <p className="text-sm text-muted-foreground">{event.description}</p>
                                    </div>
                                </div>
                            )
                        })}
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground">No events scheduled for this day.</p>
                    )}
                </CardContent>
            </Card>

            <Card className="shadow-md">
                <CardHeader>
                    <CardTitle>Upcoming Deadlines</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {sortedAllEvents.slice(0, 5).map(event => (
                             <div key={event.id} className="flex items-center justify-between text-sm">
                                <div>
                                    <p className="font-medium">{event.title}</p>
                                    <p className="text-xs text-muted-foreground">{event.description}</p>
                                </div>
                                <Badge variant="outline">{format(new Date(event.date), 'dd MMM')}</Badge>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
```

---

### File: `src/components/recommendations/career-college-selector-assessment.tsx`

```tsx
'use client';

import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { getCareerCollegeRecommendations } from '@/app/actions';
import type { CareerCollegeRecommendationOutput, CareerCollegeRecommendationInput } from '@/ai/schemas/recommendation-schemas';
import { useRouter } from 'next/navigation';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/lib/firebase';

import { Button } from '@/components/ui/button';
import { CardContent, CardFooter, Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Loader2, Sparkles, ArrowLeft, ArrowRight, BookOpen, BarChart, CheckCircle, BrainCircuit, Goal, Briefcase, TrendingUp, CalendarCheck, RefreshCw, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const likertOptions = ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'];

const questions = {
  academicInterests: [
    { id: 'AI1', q: 'I am excited by the prospect of creating new technologies (like apps, robots, or machines).' },
    { id: 'AI2', q: 'I enjoy studying how the human body works and learning about medical treatments.' },
    { id: 'AI3', q: 'I am fascinated by financial markets, economic policies, and how businesses operate.' },
    { id: 'AI4', q: 'I am drawn to subjects like history, literature, philosophy, and social issues.' },
    { id: 'AI5', q: 'I prefer learning practical, hands-on skills that lead directly to a specific job.' },
  ],
  skillsAssessment: [
    { id: 'SA1', q: 'I am confident in my ability to solve complex mathematical or logical problems.' },
    { id: 'SA2', q: 'I am empathetic and good at understanding and helping people with their problems.' },
    { id: 'SA3', q: 'I have strong communication and leadership skills.' },
    { id: 'SA4', q: 'I am highly creative and enjoy expressing myself through visual arts, music, or writing.' },
    { id: 'SA5', q: 'I am very organized and detail-oriented in my work.' },
  ],
  workEnvironment: [
    { id: 'WE1', q: 'I prefer a structured environment with clear tasks and responsibilities.' },
    { id: 'WE2', q: 'I thrive in fast-paced, innovative environments where I can tackle new challenges.' },
    { id: 'WE3', q: 'I want a job where I can directly interact with and help people on a daily basis.' },
    { id: 'WE4', q: 'I value autonomy and the freedom to manage my own projects and schedule.' },
    { id: 'WE5', q: 'My ideal workplace is collaborative, with a strong emphasis on teamwork.' },
  ],
  futureAspirations: [
    { id: 'FA1', q: 'Earning a high salary is one of my most important career goals.' },
    { id: 'FA2', q: 'I am passionate about research and would consider pursuing a Ph.D.' },
    { id: 'FA3', q: 'I am motivated by making a tangible, positive impact on society.' },
    { id: 'FA4', q: 'I am interested in starting my own business one day.' },
    { id: 'FA5', q: 'I value job security and stability over taking big career risks.' },
  ],
};

const allQuestions = [
    ...questions.academicInterests,
    ...questions.skillsAssessment,
    ...questions.workEnvironment,
    ...questions.futureAspirations,
];

const formSchema = z.object(
    Object.fromEntries(allQuestions.map(q => [q.id, z.string({ required_error: 'Please select an answer.' })]))
);

type FormData = z.infer<typeof formSchema>;

const steps = [
  { id: 'academicInterests', title: 'Academic Interests', icon: BookOpen },
  { id: 'skillsAssessment', title: 'Skills Assessment', icon: BrainCircuit },
  { id: 'workEnvironment', title: 'Work Environment', icon: Briefcase },
  { id: 'futureAspirations', title: 'Future Aspirations', icon: TrendingUp },
];

function ResultsDisplay({ data, onReset }: { data: CareerCollegeRecommendationOutput, onReset: () => void }) {
    const router = useRouter();
    const chartData = [
        { subject: 'Tech', score: data.scores.technology, fullMark: 100 },
        { subject: 'Business', score: data.scores.business, fullMark: 100 },
        { subject: 'Humanities', score: data.scores.humanities, fullMark: 100 },
        { subject: 'Healthcare', score: data.scores.healthcare, fullMark: 100 },
        { subject: 'Vocational', score: data.scores.vocational, fullMark: 100 },
    ];

    const handleGenerateRoadmap = () => {
        const topRec = data.recommendations[0];
        if (!topRec) return;
        const goal = `Prepare for ${topRec.name}`;
        router.push(`/dashboard/roadmap?goal=${encodeURIComponent(goal)}`);
    }

    const handleDownload = () => {
        let reportContent = `
# Career & College Recommendation Report

## Your Assessment Profile
- Technology/Engineering Score: ${data.scores.technology}/100
- Business/Commerce Score: ${data.scores.business}/100
- Arts/Humanities Score: ${data.scores.humanities}/100
- Healthcare/Medical Score: ${data.scores.healthcare}/100
- Vocational/Skill-based Score: ${data.scores.vocational}/100

---

## Top Recommendations
`;
        data.recommendations.forEach((rec, index) => {
            reportContent += `
### Recommendation #${index + 1}: ${rec.name} (${rec.type})
${rec.reasoning}

**Potential Careers:**
${rec.potentialCareers.map(c => `- ${c}`).join('\n')}

`;
        });

        reportContent += `
---

## Your Actionable Next Steps
${data.actionableNextSteps.map(step => `- ${step}`).join('\n')}
`;
        const blob = new Blob([reportContent.trim()], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Guidify_Career_College_Report.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <CardContent className="p-6">
             <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
            >
                <div className="text-center">
                    <h3 className="text-2xl font-bold flex items-center justify-center gap-2">
                        <Sparkles className="h-6 w-6 text-primary" />
                        Your Personalized Career & College Report
                    </h3>
                </div>
                
                <Card className="shadow-md">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><BarChart className="text-accent" />Your Assessment Profile</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <ResponsiveContainer width="100%" height={300}>
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                            <PolarGrid />
                            <PolarAngleAxis dataKey="subject" />
                            <PolarRadiusAxis angle={30} domain={[0, 100]}/>
                            <Radar name="Your Score" dataKey="score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} />
                            <Legend />
                            </RadarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <div className="space-y-4">
                    <h3 className="text-xl font-bold text-center">Top Recommendations</h3>
                    {data.recommendations.map((rec, index) => (
                         <Card key={index} className="shadow-sm">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <CardTitle className="text-lg">{rec.name}</CardTitle>
                                    <Badge variant="secondary">{rec.type}</Badge>
                                </div>
                            </CardHeader>
                             <CardContent className="space-y-4">
                                <p className="text-muted-foreground text-sm">{rec.reasoning}</p>
                                <div>
                                    <h4 className="font-semibold text-sm mb-2">Potential Careers:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {rec.potentialCareers.map(career => (
                                            <Badge key={career} variant="outline">{career}</Badge>
                                        ))}
                                    </div>
                                </div>
                             </CardContent>
                         </Card>
                    ))}
                </div>


                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <CheckCircle className="text-green-500"/>
                            Your Actionable Next Steps
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                       <ul className="list-decimal list-inside space-y-2">
                        {data.actionableNextSteps.map(step => <li key={step}>{step}</li>)}
                        </ul>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 shadow-md">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><CalendarCheck className="text-primary"/>Your Next Step</CardTitle>
                        <CardDescription>Ready to plan for college? Let our AI build a personalized roadmap to help you prepare for admission to your top recommended course.</CardDescription>
                    </CardHeader>
                    <CardFooter>
                         <Button onClick={handleGenerateRoadmap} className="w-full md:w-auto" disabled={!data.recommendations[0]}>
                            <Sparkles className="mr-2 h-4 w-4" />
                            Generate My Admission Roadmap
                        </Button>
                    </CardFooter>
                </Card>

                <div className="text-center pt-4 flex flex-wrap justify-center gap-4">
                    <Button onClick={onReset} variant="outline">
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Take Assessment Again
                    </Button>
                    <Button onClick={handleDownload} variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Download Report
                    </Button>
                    <Button asChild>
                      <Link href="/dashboard/colleges">Explore Colleges <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                </div>
            </motion.div>
        </CardContent>
    );
}

export function CareerCollegeSelectorAssessment({ results, onComplete, onReset }: { results: any, onComplete: (data: any) => void, onReset: () => void }) {
    const [currentStep, setCurrentStep] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();
    const [user] = useAuthState(auth);

    const methods = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const { trigger, handleSubmit } = methods;

    const handleNext = async () => {
        const stepId = steps[currentStep].id as keyof typeof questions;
        const fieldIds = questions[stepId].map(q => q.id) as (keyof FormData)[];
        const output = await trigger(fieldIds, { shouldFocus: true });
        if (!output) return;

        if (currentStep < steps.length - 1) {
            setCurrentStep((prev) => prev + 1);
        } else {
            await handleSubmit(processForm)();
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) {
            setCurrentStep((prev) => prev - 1);
        }
    };

    const processForm = async (data: FormData) => {
        if (!user) {
            toast({
                variant: "destructive",
                title: "Not Authenticated",
                description: "You must be logged in to complete an assessment.",
            });
            return;
        }
        setIsLoading(true);
        
        const formatAnswers = (keys: any[]) => keys.map(q => ({ question: q.q, answer: data[q.id as keyof FormData]}));

        const input: CareerCollegeRecommendationInput = {
            academicInterests: formatAnswers(questions.academicInterests),
            skillsAssessment: formatAnswers(questions.skillsAssessment),
            workEnvironment: formatAnswers(questions.workEnvironment),
            futureAspirations: formatAnswers(questions.futureAspirations),
             // This field is no longer in the form
            careerGoals: [],
        }

        const response = await getCareerCollegeRecommendations(user.uid, input);
        setIsLoading(false);

        if (response.success && response.data) {
            onComplete(response.data);
        } else {
            toast({
                variant: "destructive",
                title: "An error occurred",
                description: response.error || "Could not get recommendations. Please try again.",
            });
        }
    };
     
    if (isLoading) {
        return (
        <div className="flex flex-col items-center justify-center p-12 gap-4 min-h-[400px]">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-lg text-muted-foreground">Crafting your future path...</p>
            <p className="text-sm text-muted-foreground">This may take a moment.</p>
        </div>
        );
    }

    if (results) {
        return <ResultsDisplay data={results} onReset={onReset} />;
    }

    return (
        <FormProvider {...methods}>
            <form>
                <CardContent className="p-6 space-y-6 min-h-[400px]">
                    <div className="relative h-2 w-full bg-muted rounded-full overflow-hidden">
                        <motion.div
                        className="absolute top-0 left-0 h-full bg-primary"
                        initial={{ width: `${(currentStep / steps.length) * 100}%` }}
                        animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                        transition={{ ease: "easeInOut", duration: 0.5 }}
                        />
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="text-center mb-6">
                                <div className="flex items-center justify-center gap-2 text-xl font-semibold">
                                    {React.createElement(steps[currentStep].icon, { className: "h-6 w-6 text-primary"})}
                                    <span>{steps[currentStep].title}</span>
                                </div>
                                <p className="text-muted-foreground text-sm">Question {currentStep * 5 + 1} to {(currentStep + 1) * 5}</p>
                            </div>

                            <div className="space-y-8">
                            {(questions[steps[currentStep].id as keyof typeof questions]).map(q => (
                                <FormField
                                    key={q.id}
                                    control={methods.control}
                                    name={q.id as keyof FormData}
                                    render={({ field }) => (
                                        <FormItem className="space-y-3">
                                            <FormLabel className="text-base font-semibold">{q.q}</FormLabel>
                                            <FormControl>
                                                <RadioGroup
                                                onValueChange={field.onChange}
                                                defaultValue={field.value}
                                                className="flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-4 md:justify-center pt-2"
                                                >
                                                {likertOptions.map(option => (
                                                     <FormItem key={option} className="flex items-center space-x-2 space-y-0">
                                                        <FormControl>
                                                            <RadioGroupItem value={option} id={`${q.id}-${option}`} />
                                                        </FormControl>
                                                        <FormLabel htmlFor={`${q.id}-${option}`} className="font-normal text-sm cursor-pointer">{option}</FormLabel>
                                                    </FormItem>
                                                ))}
                                                </RadioGroup>
                                            </FormControl>
                                            <FormMessage className="text-center" />
                                        </FormItem>
                                    )}
                                />
                            ))}
                           </div>
                        </motion.div>
                    </AnimatePresence>
                </CardContent>
                <CardFooter className="flex justify-between border-t pt-6">
                    <Button type="button" variant="outline" onClick={handlePrev} disabled={currentStep === 0}>
                        <ArrowLeft/> Back
                    </Button>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button type="button" onClick={handleNext}>
                            {currentStep === steps.length - 1 ? 'Get Recommendations' : 'Next'}
                            {currentStep !== steps.length - 1 && <ArrowRight />}
                        </Button>
                    </motion.div>
                </CardFooter>
            </form>
        </FormProvider>
    );
}
```

---

### File: `src/components/recommendations/stream-selector-assessment.tsx`

```tsx
'use client';

import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { getStreamRecommendations } from '@/app/actions';
import type { StreamRecommendationOutput, StreamRecommendationInput } from '@/ai/schemas/recommendation-schemas';
import { useRouter } from 'next/navigation';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/lib/firebase';

import { Button } from '@/components/ui/button';
import { CardContent, CardFooter, Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Loader2, Sparkles, ArrowLeft, ArrowRight, BarChart, FileText, CheckCircle, BrainCircuit, Goal, UserCircle, CalendarCheck, RefreshCw, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';

const likertOptions = ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'];

const questions = {
  interests: [
    { id: 'I1', q: 'I enjoy working with my hands to build or repair things.' },
    { id: 'I2', q: 'I am fascinated by scientific discoveries and theories.' },
    { id: 'I3', q: 'I like to express myself through art, music, or writing.' },
    { id: 'I4', q: 'I am interested in understanding how businesses and markets work.' },
    { id: 'I5', q: 'I find it rewarding to help or teach others.' },
  ],
  aptitude: [
    { id: 'A1', q: 'I am good at solving complex logical puzzles.' },
    { id: 'A2', q: 'I can easily spot patterns and trends in data.' },
    { id: 'A3', q: 'I am a persuasive speaker and can argue a point effectively.' },
    { id: 'A4', q: 'I have strong analytical skills.' },
    { id: 'A5', q: 'I am comfortable with abstract and theoretical concepts.' },
  ],
  personality: [
    { id: 'P1', q: 'I prefer having a clear plan and structure for my tasks.' },
    { id: 'P2', q: 'I am naturally curious and enjoy exploring new ideas.' },
    { id: 'P3', q: 'I prefer working in a team rather than by myself.' },
    { id: 'P4', q: 'I am a practical and down-to-earth person.' },
    { id: 'P5', q: 'I am often the one to take charge in a group situation.' },
  ],
};

const allQuestions = [
    ...questions.interests,
    ...questions.aptitude,
    ...questions.personality,
];

const formSchema = z.object(
    Object.fromEntries(allQuestions.map(q => [q.id, z.string({ required_error: 'Please select an answer.' })]))
);

type FormData = z.infer<typeof formSchema>;

const steps = [
  { id: 'interests', title: 'Your Interests', icon: Sparkles },
  { id: 'aptitude', title: 'Your Aptitude', icon: BrainCircuit },
  { id: 'personality', title: 'Your Personality', icon: UserCircle },
];

function ResultsDisplay({ data, onReset }: { data: StreamRecommendationOutput, onReset: () => void }) {
    const router = useRouter();

    const chartData = [
        { subject: 'Science', score: data.scores.science, fullMark: 100 },
        { subject: 'Commerce', score: data.scores.commerce, fullMark: 100 },
        { subject: 'Arts', score: data.scores.arts, fullMark: 100 },
    ];
    const {primaryRecommendation: primary, secondaryRecommendation: secondary } = data;

    const handleGenerateRoadmap = () => {
      const goal = `Prepare for ${primary.stream} stream in 11th and 12th grade.`;
      router.push(`/dashboard/roadmap?goal=${encodeURIComponent(goal)}`);
    }

    const handleDownload = () => {
        let reportContent = `
# Stream Recommendation Report

## Your Assessment Profile
- Science Score: ${data.scores.science}/100
- Commerce Score: ${data.scores.commerce}/100
- Arts Score: ${data.scores.arts}/100

---

## Top Recommendation: ${data.primaryRecommendation.stream}
${data.primaryRecommendation.reasoning}

### Suggested Subjects
${data.primaryRecommendation.suggestedSubjects.map(s => `- ${s}`).join('\n')}

### Potential Careers
${data.primaryRecommendation.potentialCareers.map(c => `- ${c}`).join('\n')}

---
`;
        if (data.secondaryRecommendation) {
            reportContent += `
## Alternative Option: ${data.secondaryRecommendation.stream}
${data.secondaryRecommendation.reasoning}

---
`;
        }
        reportContent += `
## Your Actionable Next Steps
${data.actionableNextSteps.map(step => `- ${step}`).join('\n')}
`;
        const blob = new Blob([reportContent.trim()], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Guidify_Stream_Report.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <CardContent className="p-6">
             <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
            >
                <div className="text-center">
                    <h3 className="text-2xl font-bold flex items-center justify-center gap-2">
                        <Sparkles className="h-6 w-6 text-primary" />
                        Your Personalized Stream Recommendations
                    </h3>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-center">
                    <Card className="shadow-md">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><BarChart className="text-accent" />Your Assessment Profile</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <ResponsiveContainer width="100%" height={300}>
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                                <PolarGrid />
                                <PolarAngleAxis dataKey="subject" />
                                <PolarRadiusAxis angle={30} domain={[0, 100]}/>
                                <Radar name="Your Score" dataKey="score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} />
                                <Legend />
                                </RadarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    <div className="space-y-4">
                        <Card className="bg-primary/5 shadow-md">
                           <CardHeader>
                               <CardTitle className="text-xl">Top Recommendation: {primary.stream}</CardTitle>
                           </CardHeader>
                           <CardContent>
                               <p className="text-muted-foreground">{primary.reasoning}</p>
                           </CardContent>
                        </Card>
                        {secondary && (
                             <Card className="shadow-md">
                               <CardHeader>
                                   <CardTitle className="text-lg">Alternative Option: {secondary.stream}</CardTitle>
                               </CardHeader>
                               <CardContent>
                                   <p className="text-muted-foreground text-sm">{secondary.reasoning}</p>
                               </CardContent>
                            </Card>
                        )}
                    </div>
                </div>

                <Accordion type="single" collapsible defaultValue="item-1">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-lg font-semibold">In-Depth Report for {primary.stream}</AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                             <div>
                                <h4 className="font-semibold mb-2 flex items-center gap-2"><FileText className="text-accent" />Suggested Subjects</h4>
                                <ul className="list-disc list-inside space-y-1 pl-2">
                                {primary.suggestedSubjects.map(s => <li key={s}>{s}</li>)}
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2 flex items-center gap-2"><Goal className="text-accent" />Potential Careers</h4>
                                <ul className="list-disc list-inside space-y-1 pl-2">
                                {primary.potentialCareers.map(c => <li key={c}>{c}</li>)}
                                </ul>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-lg font-semibold">Your Actionable Next Steps</AccordionTrigger>
                        <AccordionContent className="space-y-2 pt-4">
                           <ul className="list-decimal list-inside space-y-2 pl-2">
                            {data.actionableNextSteps.map(step => (
                                <li key={step} className="flex items-start gap-2">
                                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                                    <span>{step}</span>
                                </li>
                            ))}
                            </ul>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>


                <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 shadow-md">
                    <CardHeader>
                         <CardTitle className="flex items-center gap-2"><CalendarCheck className="text-primary"/>Your Next Step</CardTitle>
                        <CardDescription>Ready to plan your studies? Let our AI build a personalized roadmap to help you excel in the {primary.stream} stream.</CardDescription>
                    </CardHeader>
                    <CardFooter>
                        <Button onClick={handleGenerateRoadmap} className="w-full md:w-auto">
                            <Sparkles className="mr-2 h-4 w-4" />
                            Generate My 2-Year Roadmap
                        </Button>
                    </CardFooter>
                </Card>

                <div className="text-center pt-4 flex flex-wrap justify-center gap-4">
                    <Button onClick={onReset} variant="outline">
                        <RefreshCw className="mr-2 h-4 w-4"/>
                        Take Assessment Again
                    </Button>
                     <Button onClick={handleDownload} variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Download Report
                    </Button>
                </div>
            </motion.div>
        </CardContent>
    );
}


export function StreamSelectorAssessment({ results, onComplete, onReset }: { results: any, onComplete: (data: any) => void, onReset: () => void }) {
    const [currentStep, setCurrentStep] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();
    const [user] = useAuthState(auth);

    const methods = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const { trigger, handleSubmit } = methods;

    const handleNext = async () => {
        const stepId = steps[currentStep].id as keyof typeof questions;
        const fieldIds = questions[stepId].map(q => q.id) as (keyof FormData)[];
        const output = await trigger(fieldIds, { shouldFocus: true });
        if (!output) return;

        if (currentStep < steps.length - 1) {
            setCurrentStep((prev) => prev + 1);
        } else {
            await handleSubmit(processForm)();
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) {
            setCurrentStep((prev) => prev - 1);
        }
    };

    const processForm = async (data: FormData) => {
        if (!user) {
            toast({
                variant: "destructive",
                title: "Not Authenticated",
                description: "You must be logged in to complete an assessment.",
            });
            return;
        }
        setIsLoading(true);
        
        const formatAnswers = (keys: any[]) => keys.map(q => ({ question: q.q, answer: data[q.id as keyof FormData]}));

        const input: StreamRecommendationInput = {
            interests: formatAnswers(questions.interests),
            aptitude: formatAnswers(questions.aptitude),
            personality: formatAnswers(questions.personality),
            // These are no longer in the form, so we pass empty arrays.
            learningStyle: [],
            careerPreferences: [],
        }

        const response = await getStreamRecommendations(user.uid, input);
        setIsLoading(false);

        if (response.success && response.data) {
            onComplete(response.data);
        } else {
            toast({
                variant: "destructive",
                title: "An error occurred",
                description: response.error || "Could not get recommendations. Please try again.",
            });
        }
    };
     
    if (isLoading) {
        return (
        <div className="flex flex-col items-center justify-center p-12 gap-4 min-h-[400px]">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-lg text-muted-foreground">Our AI is analyzing your profile...</p>
            <p className="text-sm text-muted-foreground">This may take a moment.</p>
        </div>
        );
    }

    if (results) {
        return <ResultsDisplay data={results} onReset={onReset} />;
    }

    return (
        <FormProvider {...methods}>
            <form>
                <CardContent className="p-6 space-y-6 min-h-[400px]">
                    <div className="relative h-2 w-full bg-muted rounded-full overflow-hidden">
                        <motion.div
                        className="absolute top-0 left-0 h-full bg-primary"
                        initial={{ width: `${(currentStep / steps.length) * 100}%` }}
                        animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                        transition={{ ease: "easeInOut", duration: 0.5 }}
                        />
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="text-center mb-6">
                                <div className="flex items-center justify-center gap-2 text-xl font-semibold">
                                    {React.createElement(steps[currentStep].icon, { className: "h-6 w-6 text-primary"})}
                                    <span>{steps[currentStep].title}</span>
                                </div>
                                <p className="text-muted-foreground text-sm">Question {currentStep * 5 + 1} to {(currentStep + 1) * 5}</p>
                            </div>

                            <div className="space-y-8">
                            {(questions[steps[currentStep].id as keyof typeof questions]).map(q => (
                                <FormField
                                    key={q.id}
                                    control={methods.control}
                                    name={q.id as keyof FormData}
                                    render={({ field }) => (
                                        <FormItem className="space-y-3">
                                            <FormLabel className="text-base font-semibold">{q.q}</FormLabel>
                                            <FormControl>
                                                <RadioGroup
                                                onValueChange={field.onChange}
                                                defaultValue={field.value}
                                                className="flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-4 md:justify-center pt-2"
                                                >
                                                {likertOptions.map(option => (
                                                     <FormItem key={option} className="flex items-center space-x-2 space-y-0">
                                                        <FormControl>
                                                            <RadioGroupItem value={option} id={`${q.id}-${option}`} />
                                                        </FormControl>
                                                        <FormLabel htmlFor={`${q.id}-${option}`} className="font-normal text-sm cursor-pointer">{option}</FormLabel>
                                                    </FormItem>
                                                ))}
                                                </RadioGroup>
                                            </FormControl>
                                            <FormMessage className="text-center"/>
                                        </FormItem>
                                    )}
                                />
                            ))}
                           </div>
                        </motion.div>
                    </AnimatePresence>
                </CardContent>
                <CardFooter className="flex justify-between border-t pt-6">
                    <Button type="button" variant="outline" onClick={handlePrev} disabled={currentStep === 0}>
                        <ArrowLeft/> Back
                    </Button>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button type="button" onClick={handleNext}>
                            {currentStep === steps.length - 1 ? 'Get Recommendations' : 'Next'}
                            {currentStep === steps.length - 1 ? <Sparkles className="ml-2 h-4 w-4" /> : <ArrowRight className="ml-2 h-4 w-4" />}
                        </Button>
                    </motion.div>
                </CardFooter>
            </form>
        </FormProvider>
    );
}
```

---

### File: `src/lib/data.ts`

```ts
import { GraduationCap, Briefcase, FileText, Landmark, DollarSign, Palette, Microscope, HeartPulse, Gavel } from "lucide-react";

// Data for Pre +1/+2 Students (Post 10th Grade)
export const streams = [
  {
    name: "Science",
    icon: Microscope,
    description: "Focuses on scientific theory and practical application. Ideal for careers in engineering, medicine, and research.",
    subjects: {
      core: ["Physics", "Chemistry", "English"],
      electives: ["Mathematics", "Biology", "Computer Science", "Biotechnology"]
    },
    exams: [
      { name: "National Talent Search Examination (NTSE)", body: "NCERT" },
      { name: "Kishore Vaigyanik Protsahan Yojana (KVPY)", body: "IISc" },
      { name: "Science Olympiads (Physics, Chemistry, Biology)", body: "HBCSE" },
      { name: "National Science Olympiad (NSO)", body: "SOF" }
    ]
  },
  {
    name: "Commerce",
    icon: Briefcase,
    description: "Provides a foundation in business, finance, and economics. Prepares for careers in accounting, banking, and management.",
     subjects: {
      core: ["Accountancy", "Business Studies", "Economics", "English"],
      electives: ["Mathematics", "Informatics Practices", "Entrepreneurship", "Legal Studies"]
    },
    exams: [
      { name: "Commerce Olympiad", body: "Commerce Teachers' Foundation" },
      { name: "National Accounting Talent Search", body: "ICA" },
      { name: "International Economics Olympiad (IEO)", body: "SOF" }
    ]
  },
  {
    name: "Arts / Humanities",
    icon: Palette,
    description: "Offers a broad study of human culture, society, and history. Leads to diverse careers in civil services, law, media, and more.",
     subjects: {
      core: ["History", "Political Science", "Geography", "English"],
      electives: ["Sociology", "Psychology", "Economics", "Home Science", "Fine Arts"]
    },
    exams: [
       { name: "National Level Social Science Exhibition", body: "NCERT" },
       { name: "Geography Olympiad (GeoGenius)", body: "iGeO" },
       { name: "History Olympiad", body: "International History Olympiad" }
    ]
  }
];


// Data for Post +2 Students (Undergraduates and beyond)

export const post12thPaths = {
    science: {
        courses: [
            { name: "BE/B.Tech", link: "https://www.careers360.com/courses/b-tech-bachelor-of-technology", specializations: ["Computer Science", "Mechanical", "Electrical", "Civil", "IT", "Aerospace"] },
            { name: "Bachelor of Architecture (B.Arch)", link: "https://www.careers360.com/courses/b-arch-bachelor-of-architecture" },
            { name: "BSc (Science)", link: "https://collegedunia.com/courses/bachelor-of-science-bsc", specializations: ["Physics", "Chemistry", "Mathematics", "Botany", "Zoology"] },
            { name: "BCA (IT & Software)", link: "https://www.careers360.com/courses/bca-bachelor-of-computer-applications" },
            { name: "MBBS", link: "https://collegedunia.com/courses/bachelor-of-medicine-bachelor-of-surgery-mbbs" },
            { name: "Bachelor of Pharmacy (B.Pharma)", link: "https://www.careers360.com/courses/b-pharm-bachelor-of-pharmacy" }
        ],
        exams: [
            { name: "JEE Main & Advanced", description: "For Engineering (IITs, NITs)", link: "https://jeemain.nta.nic.in/" },
            { name: "NEET UG", description: "For Medical and Dental", link: "https://exams.nta.ac.in/NEET/" },
            { name: "NATA", description: "For Architecture", link: "https://www.nata.in/" },
            { name: "CUET", description: "For Central Universities", link: "https://cuet.samarth.ac.in/" },
            { name: "NEST", description: "For Science Education & Research", link: "https://www.nestexam.in/" },
        ]
    },
    commerce: {
        courses: [
            { name: "BCom (Hons)", link: "https://collegedunia.com/courses/bachelor-of-commerce-bcom-hons" },
            { name: "BCom (General)", link: "https://www.careers360.com/courses/bcom-bachelor-of-commerce" },
            { name: "BBA/BMS", link: "https://www.careers360.com/courses/bba-bachelor-of-business-administration", specializations: ["Finance", "Marketing", "Human Resources"] },
            { name: "Chartered Accountancy (CA)", link: "https://www.icai.org/" },
            { name: "Company Secretary (CS)", link: "https://www.icsi.edu/" }
        ],
        exams: [
            { name: "CA Foundation", description: "For Chartered Accountancy", link: "https://www.icai.org/" },
            { name: "CS Executive Entrance Test (CSEET)", description: "For Company Secretary", link: "https://www.icsi.edu/" },
            { name: "CUET", description: "For Central Universities", link: "https://cuet.samarth.ac.in/" },
        ]
    },
    arts: {
        courses: [
            { name: "BA (Humanities & Social Sciences)", link: "https://www.careers360.com/courses/bachelor-of-arts-ba", specializations: ["History", "Political Science", "Sociology", "Psychology", "Economics"] },
            { name: "BA in Arts (Fine/Visual/Performing)", link: "https://collegedunia.com/courses/bachelor-of-arts-ba-fine-arts" },
            { name: "BDes in Design", link: "https://www.careers360.com/courses/b-des-bachelor-of-design", specializations: ["Fashion Design", "Product Design", "Graphic Design"] },
            { name: "BA LLB (Integrated Law)", link: "https://www.careers360.com/courses/ba-llb-dual-degree" },
            { name: "Bachelor of Journalism & Mass Communication (BJMC)", link: "https://collegedunia.com/courses/bachelor-of-journalism-and-mass-communication-bjmc" },
            { name: "BHM in Hospitality & Travel", link: "https://www.careers360.com/courses/bhm-bachelor-of-hotel-management" },
        ],
        exams: [
            { name: "CLAT, AILET, LSAT", description: "For Law Admissions", link: "https://consortiumofnlus.ac.in/" },
            { name: "NID/NIFT/UCEED", description: "For Design Admissions", link: "https://admissions.nid.edu/" },
            { name: "NCHMCT JEE", description: "For Hospitality Admissions", link: "https://nchmjee.nta.nic.in/" },
            { name: "CUET", description: "For Central Universities", link: "https://cuet.samarth.ac.in/" },
        ]
    }
};


export const colleges = [
  {
    id: 1,
    name: "Indian Institute of Technology Bombay",
    location: "Mumbai, Maharashtra",
    ranking: 3,
    fees: 228000,
    cutOff: "JEE Advanced",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Sports", "Medical"],
    programs: ["B.Tech", "B.Des", "Dual Degree (B.Tech+M.Tech)"],
    image: "https://picsum.photos/600/400?random=1",
    "data-ai-hint": "tech institute",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.9696957813736!2d72.9135081148914!3d19.10901598706915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c7f353a55555%3A0xdd2427f7b34b86c!2sIndian%20Institute%20of%20Technology%20Bombay!5e0!3m2!1sen!2sin!4v1700000000007"
  },
  {
    id: 2,
    name: "Indian Institute of Technology Delhi",
    location: "New Delhi, Delhi",
    ranking: 2,
    fees: 235000,
    cutOff: "JEE Advanced",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Sports", "Incubation Cell"],
    programs: ["B.Tech", "Dual Degree (B.Tech+M.Tech)"],
    image: "https://picsum.photos/600/400?random=2",
    "data-ai-hint": "modern university",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.349195657152!2d77.18973681508097!3d28.55929298244851!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1df6f5f5f5f5%3A0x2c1b979512345678!2sIndian%20Institute%20of%20Technology%20Delhi!5e0!3m2!1sen!2sin!4v1700000000010"
  },
  {
    id: 3,
    name: "Indian Institute of Technology Madras",
    location: "Chennai, Tamil Nadu",
    ranking: 1,
    fees: 220000,
    cutOff: "JEE Advanced",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Research Park"],
    programs: ["B.Tech", "Dual Degree", "B.S", "M.Sc"],
    image: "https://picsum.photos/600/400?random=3",
    "data-ai-hint": "research park",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.618641778938!2d80.2295624148222!3d12.99628049084003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52670000000001%3A0x1b8cd33a61f8f537!2sIndian%20Institute%20of%20Technology%20Madras!5e0!3m2!1sen!2sin!4v1700000000008"
  },
  {
    id: 4,
    name: "All India Institute of Medical Sciences, Delhi",
    location: "New Delhi, Delhi",
    ranking: 1,
    fees: 6875,
    cutOff: "NEET UG",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Hospital"],
    programs: ["MBBS", "B.Sc (Hons) Nursing", "B.Sc Paramedical"],
    image: "https://picsum.photos/600/400?random=4",
    "data-ai-hint": "hospital building",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.702951163457!2d77.2064978150814!3d28.57865298243915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce27d8fffffff%3A0x28da5e5108f95a43!2sAll%20India%20Institute%20of%20Medical%20Sciences%2C%20New%20Delhi!5e0!3m2!1sen!2sin!4v1700000000011"
  },
  {
    id: 5,
    name: "University of Delhi",
    location: "New Delhi, Delhi",
    ranking: 11,
    fees: 20000,
    cutOff: "CUET",
    medium: "English, Hindi",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Sports"],
    programs: ["B.Sc.", "B.Com.", "B.A.", "B.A. (Hons)"],
    image: "https://picsum.photos/600/400?random=5",
    "data-ai-hint": "university campus",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14002.52766324673!2d77.2029517444319!3d28.67087958448984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd068ae3ef1d%3A0x8673321494a8785!2sUniversity%20of%20Delhi!5e0!3m2!1sen!2sin!4v1700000000001"
  },
  {
    id: 6,
    name: "Banaras Hindu University",
    location: "Varanasi, Uttar Pradesh",
    ranking: 5,
    fees: 15000,
    cutOff: "CUET",
    medium: "English, Hindi",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Hospital"],
    programs: ["B.Sc.", "B.A.", "B.Com.", "B.Tech"],
    image: "https://picsum.photos/600/400?random=6",
    "data-ai-hint": "historic university",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115408.35829910419!2d82.89801014335937!3d25.26767570000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e322364211111%3A0x51a6699335d5756a!2sBanaras%20Hindu%20University!5e0!3m2!1sen!2sin!4v1700000000003"
  },
  {
    id: 7,
    name: "Jadavpur University",
    location: "Kolkata, West Bengal",
    ranking: 4,
    fees: 10000,
    cutOff: "WBJEE",
    medium: "English, Bengali",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi"],
    programs: ["B.E.", "B.A.", "B.Sc.", "B.Pharm"],
    image: "https://picsum.photos/600/400?random=7",
    "data-ai-hint": "university building",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.452792336338!2d88.3683838154124!3d22.52488318520845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02713f2ff1123f%3A0x675a8947ac527c9!2sJadavpur%20University!5e0!3m2!1sen!2sin!4v1700000000009"
  },
  {
    id: 8,
    name: "National Law School of India University",
    location: "Bengaluru, Karnataka",
    ranking: 1,
    fees: 375000,
    cutOff: "CLAT",
    medium: "English",
    facilities: ["Hostel", "Library", "Wi-Fi", "Moot Court Hall"],
    programs: ["B.A. LL.B (Hons.)", "LL.M."],
    image: "https://picsum.photos/600/400?random=8",
    "data-ai-hint": "law school",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.196316275817!2d77.5024458148218!3d12.95932499086438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3f2a74c2d3b5%3A0x1d49e89791b869a8!2sNational%20Law%20School%20of%20India%20University!5e0!3m2!1sen!2sin!4v1700000000012"
  },
  {
    id: 9,
    name: "Hindu College",
    location: "New Delhi, Delhi",
    ranking: 2,
    fees: 25000,
    cutOff: "CUET",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Sports"],
    programs: ["B.A. (Hons)", "B.Sc (Hons)", "B.Com (Hons)"],
    image: "https://picsum.photos/600/400?random=9",
    "data-ai-hint": "college building",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.198920198888!2d77.2105128150838!3d28.6837889823963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd9d88888889%3A0x6a0dce8d88888888!2sHindu%20College!5e0!3m2!1sen!2sin!4v1700000000013"
  },
  {
    id: 10,
    name: "St. Stephen's College",
    location: "New Delhi, Delhi",
    ranking: 4,
    fees: 42000,
    cutOff: "CUET + Interview",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Chapel"],
    programs: ["B.A.", "B.Sc.", "B.A. (Hons)", "B.Sc (Hons)"],
    image: "https://picsum.photos/600/400?random=10",
    "data-ai-hint": "historic college",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.245842858597!2d77.21147811508375!3d28.68241098239695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd9e1f57788d%3A0x1d3f9b29a4e3bde8!2sSt.%20Stephen's%20College!5e0!3m2!1sen!2sin!4v1700000000014"
  },
   {
    id: 11,
    name: "National Institute of Technology Tiruchirappalli",
    location: "Tiruchirappalli, Tamil Nadu",
    ranking: 9,
    fees: 150000,
    cutOff: "JEE Main",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Sports"],
    programs: ["B.Tech", "B.Arch"],
    image: "https://picsum.photos/600/400?random=11",
    "data-ai-hint": "tech campus",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.471556942857!2d78.7099498147983!3d10.8517208922699!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf5e6a9a99e9b%3A0x63c5a752252a1d2f!2sNational%20Institute%20of%20Technology%2C%20Tiruchirappalli!5e0!3m2!1sen!2sin!4v1700000000015"
  },
  {
    id: 12,
    name: "Indian Institute of Science",
    location: "Bengaluru, Karnataka",
    ranking: 1,
    fees: 18000,
    cutOff: "JEE Main/Advanced, NEET",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Sports"],
    programs: ["B.S. (Research)", "Integrated M.Sc."],
    image: "https://picsum.photos/600/400?random=12",
    "data-ai-hint": "science institute",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.2798157745776!2d77.5649988148225!3d13.0177778908253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae17d7b325b5fb%3A0x6567568589c3140!2sIndian%20Institute%20of%20Science!5e0!3m2!1sen!2sin!4v1700000000016"
  },
  {
    id: 13,
    name: "Jawaharlal Nehru University",
    location: "New Delhi, Delhi",
    ranking: 10,
    fees: 1350,
    cutOff: "CUET",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Cafeteria"],
    programs: ["B.A. (Hons) Foreign Languages", "Integrated M.Sc."],
    image: "https://picsum.photos/600/400?random=13",
    "data-ai-hint": "university protest",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.428739987823!2d77.16524381508092!3d28.55683998244933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1df6f5f5f5f5%3A0x2c1b979512345678!2sJawaharlal%20Nehru%20University!5e0!3m2!1sen!2sin!4v1700000000017"
  },
  {
    id: 14,
    name: "Indian Institute of Technology Kanpur",
    location: "Kanpur, Uttar Pradesh",
    ranking: 4,
    fees: 229200,
    cutOff: "JEE Advanced",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Aerodrome"],
    programs: ["B.Tech", "B.S.", "Dual Degree"],
    image: "https://picsum.photos/600/400?random=14",
    "data-ai-hint": "institute campus",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3571.494793444053!2d80.2312218150359!3d26.47154498331998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c37d656333333%3A0x25143f635a964253!2sIndian%20Institute%20of%20Technology%20Kanpur!5e0!3m2!1sen!2sin!4v1700000000018"
  },
  {
    id: 15,
    name: "Indian Institute of Technology Kharagpur",
    location: "Kharagpur, West Bengal",
    ranking: 6,
    fees: 224000,
    cutOff: "JEE Advanced",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Hospital"],
    programs: ["B.Tech", "B.Arch", "Dual Degree"],
    image: "https://picsum.photos/600/400?random=15",
    "data-ai-hint": "campus building",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3690.669866878951!2d87.3094898154133!3d22.32832998530937!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1d441dfffffffd%3A0x5a21bce4bce376a7!2sIndian%20Institute%20of%20Technology%20Kharagpur!5e0!3m2!1sen!2sin!4v1700000000019"
  },
  {
    id: 16,
    name: "Christian Medical College",
    location: "Vellore, Tamil Nadu",
    ranking: 3,
    fees: 153000,
    cutOff: "NEET UG",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Hospital"],
    programs: ["MBBS", "B.Sc Nursing", "BPT"],
    image: "https://picsum.photos/600/400?random=16",
    "data-ai-hint": "medical college",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.42398506541!2d79.1557458148216!3d12.9449299908734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bad47a36f78f9ff%3A0x1d21e8d8869f829!2sChristian%20Medical%20College%20Vellore!5e0!3m2!1sen!2sin!4v1700000000020"
  },
  {
    id: 17,
    name: "Miranda House",
    location: "New Delhi, Delhi",
    ranking: 1,
    fees: 19800,
    cutOff: "CUET",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Cafeteria"],
    programs: ["B.A. (Hons)", "B.Sc (Hons)"],
    image: "https://picsum.photos/600/400?random=17",
    "data-ai-hint": "womens college",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.198920198888!2d77.2105128150838!3d28.6837889823963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd9d88888889%3A0x6a0dce8d88888888!2sMiranda%20House!5e0!3m2!1sen!2sin!4v1700000000021"
  },
  {
    id: 18,
    name: "Loyola College",
    location: "Chennai, Tamil Nadu",
    ranking: 7,
    fees: 21000,
    cutOff: "Merit-based",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Sports"],
    programs: ["B.A.", "B.Sc", "B.Com", "B.Voc"],
    image: "https://picsum.photos/600/400?random=18",
    "data-ai-hint": "college campus",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.678985160862!2d80.2319983148229!3d13.0563459907999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5266144aaaaaab%3A0x89f8d5ed4f601e3c!2sLoyola%20College!5e0!3m2!1sen!2sin!4v1700000000022"
  },
  {
    id: 19,
    name: "Shri Ram College of Commerce",
    location: "New Delhi, Delhi",
    ranking: 1,
    fees: 30000,
    cutOff: "CUET",
    medium: "English",
    facilities: ["Hostel", "Library", "Wi-Fi", "Sports", "Auditorium"],
    programs: ["B.Com (Hons)", "B.A. (Hons) Economics"],
    image: "https://picsum.photos/600/400?random=19",
    "data-ai-hint": "commerce college",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.198920198888!2d77.2105128150838!3d28.6837889823963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd9d88888889%3A0x6a0dce8d88888888!2sShri%20Ram%20College%20of%20Commerce!5e0!3m2!1sen!2sin!4v1700000000023"
  },
  {
    id: 20,
    name: "Lady Shri Ram College for Women",
    location: "New Delhi, Delhi",
    ranking: 5,
    fees: 21000,
    cutOff: "CUET",
    medium: "English",
    facilities: ["Hostel", "Library", "Labs", "Wi-Fi", "Cafeteria"],
    programs: ["B.A. (Hons)", "B.Com (Hons)", "B.Sc (Hons)"],
    image: "https://picsum.photos/600/400?random=20",
    "data-ai-hint": "women college building",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.702951163457!2d77.2064978150814!3d28.57865298243915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce27d8fffffff%3A0x28da5e5108f95a43!2sLady%20Shri%20Ram%20College%20for%20Women!5e0!3m2!1sen!2sin!4v1700000000024"
  }
];



export const timelineEvents = [
    {
        id: 1,
        title: "Common University Entrance Test (CUET) Application",
        date: "2024-08-15",
        description: "Application window for CUET-UG opens. Ensure all documents are ready.",
        type: "application",
        icon: FileText
    },
    {
        id: 2,
        title: "National Scholarship Portal (NSP) Opens",
        date: "2024-09-01",
        description: "Central and State government scholarships are available. Check eligibility criteria.",
        type: "scholarship",
        icon: DollarSign
    },
    {
        id: 3,
        title: "Delhi University - First Cut-off List",
        date: "2024-09-20",
        description: "First admission list for undergraduate courses will be released. Check college websites.",
        type: "admission",
        icon: Landmark
    },
     {
        id: 4,
        title: "JEE Advanced Registration",
        date: "2024-09-25",
        description: "Registration for JEE Advanced begins for eligible candidates who cleared JEE Main.",
        type: "application",
        icon: FileText
    },
    {
        id: 5,
        title: "Last Day for NSP Scholarship Application",
        date: "2024-10-30",
        description: "Final day to submit applications for all scholarships on the National Scholarship Portal.",
        type: "scholarship",
        icon: DollarSign
    },
     {
        id: 6,
        title: "University of Mumbai - Admission Counselling",
        date: "2024-11-05",
        description: "Counselling sessions for various undergraduate programs commence.",
        type: "admission",
        icon: Landmark
    },
    {
        id: 7,
        title: "NEET UG 2024 Exam",
        date: "2024-05-05",
        description: "The National Eligibility cum Entrance Test for undergraduate medical courses.",
        type: "exam",
        icon: HeartPulse
    },
    {
        id: 8,
        title: "CLAT 2025 Exam Date",
        date: "2024-12-01",
        description: "Common Law Admission Test for admission to National Law Universities.",
        type: "exam",
        icon: Gavel
    }
];

export const subjects = ["Physics", "Chemistry", "Mathematics", "Biology", "History", "Geography", "Economics", "Political Science", "Accountancy", "Business Studies"];
export const gradeLevels = ["11th Grade", "12th Grade", "Undergraduate"];
export const learningStyles = ["Visual", "Auditory", "Kinesthetic", "Reading/Writing"];

export const mentors = [
  {
    id: 1,
    name: "Aditya Sharma",
    title: "Senior Software Engineer",
    company: "Google",
    bio: "Aditya is a seasoned software engineer with over 10 years of experience in building scalable systems. He is passionate about mentoring young talent and helping them navigate the tech industry.",
    expertise: ["System Design", "Cloud Computing", "Career Growth in Tech"],
    image: "https://picsum.photos/200/200?random=11",
    "data-ai-hint": "professional headshot man"
  },
  {
    id: 2,
    name: "Priya Singh",
    title: "Product Manager",
    company: "Microsoft",
    bio: "Priya has a knack for understanding user needs and translating them into successful products. She has launched several high-impact features and enjoys sharing her product management knowledge.",
    expertise: ["Product Strategy", "User Research", "Agile Methodologies"],
    image: "https://picsum.photos/200/200?random=12",
    "data-ai-hint": "professional headshot woman"
  },
  {
    id: 3,
    name: "Rahul Verma",
    title: "Data Scientist",
    company: "Amazon",
    bio: "Rahul specializes in machine learning and data analytics. He is driven by data and is always exploring new ways to extract meaningful insights. He can guide students interested in a data-centric career.",
    expertise: ["Machine Learning", "Data Visualization", "Python"],
    image: "https://picsum.photos/200/200?random=13",
    "data-ai-hint": "professional headshot tech"
  },
  {
    id: 4,
    name: "Sneha Reddy",
    title: "Chartered Accountant",
    company: "Deloitte",
    bio: "Sneha is a qualified CA with extensive experience in auditing and taxation. She provides practical advice for students aspiring to build a career in finance and accounting.",
    expertise: ["Auditing", "Corporate Finance", "Taxation"],
    image: "https://picsum.photos/200/200?random=14",
    "data-ai-hint": "professional corporate woman"
  },
  {
    id: 5,
    name: "Vikram Kumar",
    title: "Marketing Director",
    company: "Procter & Gamble",
    bio: "Vikram is a marketing veteran with a deep understanding of brand building and digital marketing. He loves to mentor students on creating compelling marketing campaigns.",
    expertise: ["Brand Management", "Digital Marketing", "Consumer Behavior"],
    image: "https://picsum.photos/200/200?random=15",
    "data-ai-hint": "marketing director"
  },
  {
    id: 6,
    name: "Anjali Mehta",
    title: "Journalist",
    company: "The Times of India",
    bio: "Anjali has been a journalist for over 15 years, covering everything from politics to human-interest stories. She is a strong advocate for ethical journalism and can guide aspiring writers.",
    expertise: ["Investigative Journalism", "Content Writing", "Media Ethics"],
    image: "https://picsum.photos/200/200?random=16",
    "data-ai-hint": "journalist woman"
  }
];
```

---

### File: `src/lib/firebase.ts`

```ts
// src/lib/firebase.ts
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
```

---

### File: `src/lib/utils.ts`

```ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

---

### File: `src/services/userData.ts`

```ts
'use server';

import { db } from '@/lib/firebase';
import { doc, setDoc, getDoc, serverTimestamp, Timestamp } from 'firebase/firestore';

// Function to save any type of assessment results for a user
export async function saveUserAssessment(userId: string, assessmentType: 'stream' | 'career', data: any) {
  if (!userId) {
    throw new Error('User is not authenticated.');
  }
  const userDocRef = doc(db, 'users', userId, 'assessments', assessmentType);
  await setDoc(userDocRef, { ...data, completedAt: serverTimestamp() }, { merge: true });
}

// Function to get assessment results for a user
export async function getUserAssessment(userId: string, assessmentType: 'stream' | 'career') {
  if (!userId) {
    throw new Error('User is not authenticated.');
  }
  const userDocRef = doc(db, 'users', userId, 'assessments', assessmentType);
  const docSnap = await getDoc(userDocRef);

  if (docSnap.exists()) {
    const data = docSnap.data();
    // Ensure Firestore Timestamp is handled correctly
    if (data.completedAt && data.completedAt instanceof Timestamp) {
        return { ...data, completedAt: data.completedAt.toDate() };
    }
    return data;
  } else {
    return null;
  }
}

// Function to save a generated roadmap for a user
export async function saveUserRoadmap(userId: string, goal: string, data: any) {
    if (!userId) {
        throw new Error('User is not authenticated.');
    }
    // We use a static ID to simplify retrieval. This assumes one active roadmap per user.
    const roadmapDocRef = doc(db, 'users', userId, 'roadmaps', 'user_roadmap');
    await setDoc(roadmapDocRef, { ...data, goal, createdAt: serverTimestamp() }, { merge: true });
}

// Function to get a specific roadmap for a user
export async function getUserRoadmap(userId: string, goal: string) {
    if (!userId) {
        throw new Error('User is not authenticated.');
    }
    // We use a static ID to retrieve the user's latest roadmap.
    const roadmapDocRef = doc(db, 'users', userId, 'roadmaps', 'user_roadmap');
    const docSnap = await getDoc(roadmapDocRef);

    if (docSnap.exists()) {
        const roadmapData = docSnap.data();
        // Ensure the fetched roadmap is for the requested goal.
        if (roadmapData.goal === goal) {
             if (roadmapData.createdAt && roadmapData.createdAt instanceof Timestamp) {
                return { ...roadmapData, createdAt: roadmapData.createdAt.toDate() };
            }
            return roadmapData;
        }
    }
    return null;
}
```

---

After you have created all these files and folders, just run `npm install` and then `npm run dev`. Your project will be running locally