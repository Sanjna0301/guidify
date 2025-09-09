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
    "dev": "next dev --turbopack -p 9002",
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
  milestones: z.array(StudyMilestoneSchema).describe('A list of 5-7 key study milestones leading up to the goal.'),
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

Start with a broad topic review and get more specific, ending with a final review and a relaxation reminder right before the end date.
For a goal like "Prepare for B.Tech in Computer Science," milestones could include strengthening fundamentals in Physics/Math, practicing mock entrance exams, researching colleges, and working on application essays.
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
  prompt: `You are an expert career counselor specializing in guiding 10th-grade students in India towards the right academic stream. Analyze the following student assessment answers to recommend the most suitable stream (Science, Commerce, Arts/Humanities) for their +1 and +2 studies.

Your analysis must be comprehensive. Evaluate each category and use the insights to formulate a weighted recommendation.

**Student's Assessment Data:**

**1. Interests:**
{{#each interests}}
- Q: {{question}}
  A: {{answer}}
{{/each}}

**2. Aptitude:**
{{#each aptitude}}
- Q: {{question}}
  A: {{answer}}
{{/each}}

**3. Personality:**
{{#each personality}}
- Q: {{question}}
  A: {{answer}}
{{/each}}

**4. Learning Style:**
{{#each learningStyle}}
- Q: {{question}}
  A: {{answer}}
{{/each}}

**5. Career Preferences:**
{{#each careerPreferences}}
- Q: {{question}}
  A: {{answer}}
{{/each}}

**Analysis and Recommendation Task:**

1.  **Scoring:** Based on the answers, provide a score from 0 to 100 for each of the three main streams: Science, Commerce, and Arts. A high score in Science suggests strong logical reasoning, interest in technical subjects, and problem-solving skills. A high score in Commerce indicates an aptitude for numbers, business acumen, and analytical thinking. A high score in Arts points to creativity, strong communication skills, and an interest in societal and cultural topics.
2.  **Primary Recommendation:** Identify the stream with the highest score as the primary recommendation. Provide a detailed, personalized reasoning for this choice, directly referencing the student's answers from all five categories. List suggested core and elective subjects for this stream and at least 5 potential career paths.
3.  **Secondary Recommendation:** Identify the stream with the second-highest score and present it as a viable alternative. Briefly explain why it could also be a good fit.
4.  **Actionable Next Steps:** Provide 3-4 clear, actionable next steps for the student. For example: "Talk to a senior studying in the Science stream," "Try a free online introductory course in programming," or "Visit a career fair to explore different professions."

Your response must be structured according to the provided output schema. Be encouraging and supportive in your tone.`,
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
    potentialCareers: z.array(z.string()).describe('A list of potential career paths related to this stream.'),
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
        const result = await getUserAssessment(userId, assessmentType);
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
        const result = await getUserRoadmap(userId, goal);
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

### File: `src/app/dashboard/career-paths/page.tsx`

```tsx
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from '@/components/ui/badge';
import { streams, post12thPaths } from "@/lib/data";
import { BookOpen, Trophy, Microscope, Briefcase, Palette, ArrowUpRight, ExternalLink } from "lucide-react";
import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

function Pre12thContent() {
    return (
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
            {streams.map((stream) => (
                <Card key={stream.name} className="shadow-sm hover:shadow-lg transition-shadow flex flex-col">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                                <stream.icon className="h-6 w-6" />
                            </div>
                            <div>
                                <CardTitle className="text-xl">{stream.name}</CardTitle>
                                <CardDescription>{stream.description}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4 flex-grow">
                        <div>
                            <h4 className="font-semibold text-sm mb-2"><BookOpen className="inline mr-1.5 h-4 w-4"/>Subjects</h4>
                            <p className="text-xs text-muted-foreground mb-2">Core subjects are mandatory, choose from electives.</p>
                             <div className="flex flex-wrap gap-2">
                                {stream.subjects.core.map((s) => <Badge key={s} variant="default">{s}</Badge>)}
                                {stream.subjects.electives.map((s) => <Badge key={s} variant="secondary">{s}</Badge>)}
                            </div>
                        </div>
                         <div>
                            <h4 className="font-semibold text-sm mb-2"><Trophy className="inline mr-1.5 h-4 w-4"/>Competitive Exams</h4>
                             <p className="text-xs text-muted-foreground mb-2">Exams you can take during 11th & 12th.</p>
                             <ul className="space-y-1.5">
                                {stream.exams.map(exam => (
                                    <li key={exam.name} className="text-sm text-foreground/90">{exam.name} <span className="text-xs text-muted-foreground">({exam.body})</span></li>
                                ))}
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}

function Post12thContent() {
    return (
        <div className="space-y-8">
            <Card className="shadow-md">
                <CardHeader>
                     <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-green-600 flex-shrink-0">
                            <Microscope className="h-6 w-6" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl text-green-700 dark:text-green-400">Courses after 12th for Science Students</CardTitle>
                            <CardDescription>Explore engineering, medical, and pure science degrees.</CardDescription>
                        </div>
                     </div>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible defaultValue="item-1">
                        <AccordionItem value="item-1">
                            <AccordionTrigger className="text-lg font-semibold">Popular Courses</AccordionTrigger>
                            <AccordionContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
                                {post12thPaths.science.courses.map(course => (
                                    <Card key={course.name} className="p-4 flex flex-col justify-between">
                                       <div>
                                            <Link href={course.link} target="_blank" className="font-semibold hover:underline flex items-center justify-between">
                                                {course.name}
                                                <ExternalLink className="h-4 w-4 text-muted-foreground" />
                                            </Link>
                                            {course.specializations && (
                                                <div className="mt-2 flex flex-wrap gap-1">
                                                    {course.specializations.map(spec => (
                                                        <Badge key={spec} variant="outline" className="text-xs">{spec}</Badge>
                                                    ))}
                                                </div>
                                            )}
                                       </div>
                                    </Card>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                             <AccordionTrigger className="text-lg font-semibold">Stream-Specific Entrance Exams</AccordionTrigger>
                             <AccordionContent className="pt-4 space-y-4">
                                {post12thPaths.science.exams.map(exam => (
                                    <div key={exam.name} className="p-3 rounded-md bg-muted/50 flex justify-between items-center">
                                        <div>
                                            <h4 className="font-semibold">{exam.name}</h4>
                                            <p className="text-sm text-muted-foreground">{exam.description}</p>
                                        </div>
                                        <Button asChild size="sm" variant="ghost">
                                             <Link href={exam.link} target="_blank">
                                                <ExternalLink className="h-4 w-4" />
                                                <span className="sr-only">Learn More</span>
                                            </Link>
                                        </Button>
                                    </div>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>

            <Card className="shadow-md">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 flex-shrink-0">
                            <Briefcase className="h-6 w-6" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl text-blue-700 dark:text-blue-400">Courses after 12th for Commerce Students</CardTitle>
                            <CardDescription>Discover degrees in finance, accounting, and business management.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible defaultValue="item-1">
                        <AccordionItem value="item-1">
                            <AccordionTrigger className="text-lg font-semibold">Popular Courses</AccordionTrigger>
                             <AccordionContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
                                {post12thPaths.commerce.courses.map(course => (
                                     <Card key={course.name} className="p-4 flex flex-col justify-between">
                                       <div>
                                            <Link href={course.link} target="_blank" className="font-semibold hover:underline flex items-center justify-between">
                                                {course.name}
                                                <ExternalLink className="h-4 w-4 text-muted-foreground" />
                                            </Link>
                                            {course.specializations && (
                                                <div className="mt-2 flex flex-wrap gap-1">
                                                    {course.specializations.map(spec => (
                                                        <Badge key={spec} variant="outline" className="text-xs">{spec}</Badge>
                                                    ))}
                                                </div>
                                            )}
                                       </div>
                                    </Card>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                             <AccordionTrigger className="text-lg font-semibold">Stream-Specific Entrance Exams</AccordionTrigger>
                            <AccordionContent className="pt-4 space-y-4">
                                {post12thPaths.commerce.exams.map(exam => (
                                    <div key={exam.name} className="p-3 rounded-md bg-muted/50 flex justify-between items-center">
                                        <div>
                                            <h4 className="font-semibold">{exam.name}</h4>
                                            <p className="text-sm text-muted-foreground">{exam.description}</p>
                                        </div>
                                         <Button asChild size="sm" variant="ghost">
                                             <Link href={exam.link} target="_blank">
                                                <ExternalLink className="h-4 w-4" />
                                                <span className="sr-only">Learn More</span>
                                            </Link>
                                        </Button>
                                    </div>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>

             <Card className="shadow-md">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-600 flex-shrink-0">
                            <Palette className="h-6 w-6" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl text-orange-700 dark:text-orange-400">Courses after 12th for Arts Students</CardTitle>
                            <CardDescription>Explore diverse careers in humanities, design, media, and hospitality.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible defaultValue="item-1">
                        <AccordionItem value="item-1">
                            <AccordionTrigger className="text-lg font-semibold">Popular Courses</AccordionTrigger>
                             <AccordionContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
                                {post12thPaths.arts.courses.map(course => (
                                     <Card key={course.name} className="p-4 flex flex-col justify-between">
                                       <div>
                                            <Link href={course.link} target="_blank" className="font-semibold hover:underline flex items-center justify-between">
                                                {course.name}
                                                <ExternalLink className="h-4 w-4 text-muted-foreground" />
                                            </Link>
                                            {course.specializations && (
                                                <div className="mt-2 flex flex-wrap gap-1">
                                                    {course.specializations.map(spec => (
                                                        <Badge key={spec} variant="outline" className="text-xs">{spec}</Badge>
                                                    ))}
                                                </div>
                                            )}
                                       </div>
                                    </Card>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                             <AccordionTrigger className="text-lg font-semibold">Stream-Specific Entrance Exams</AccordionTrigger>
                            <AccordionContent className="pt-4 space-y-4">
                                {post12thPaths.arts.exams.map(exam => (
                                     <div key={exam.name} className="p-3 rounded-md bg-muted/50 flex justify-between items-center">
                                        <div>
                                            <h4 className="font-semibold">{exam.name}</h4>
                                            <p className="text-sm text-muted-foreground">{exam.description}</p>
                                        </div>
                                         <Button asChild size="sm" variant="ghost">
                                             <Link href={exam.link} target="_blank">
                                                <ExternalLink className="h-4 w-4" />
                                                <span className="sr-only">Learn More</span>
                                            </Link>
                                        </Button>
                                    </div>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>

        </div>
    )
}


export default function CareerPathsPage() {
  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tight">Course-to-Career Path Explorer</h1>
        <p className="text-muted-foreground">Discover academic streams, degrees, and the career opportunities they unlock.</p>
      </div>

      <Tabs defaultValue="post-12th" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-lg mx-auto">
          <TabsTrigger value="pre-12th">For 10th Grade Students</TabsTrigger>
          <TabsTrigger value="post-12th">For 12th Grade & Undergrads</TabsTrigger>
        </TabsList>
        <TabsContent value="pre-12th" className="mt-6">
          <Pre12thContent />
        </TabsContent>
        <TabsContent value="post-12th" className="mt-6">
          <Post12thContent />
        </TabsContent>
      </Tabs>
    </div>
  );
}
```

---

### File: `src/app/dashboard/colleges/page.tsx`

```tsx
'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { colleges as allColleges } from '@/lib/data';
import { fetchCampusTour } from '@/app/actions';
import { MapPin, Search, Bot, Wand2, Loader2, School, Map, Filter, ArrowUpDown } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { EmptyState } from '@/components/ui/empty-state';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

type College = typeof allColleges[0];
type SortKey = 'name_asc' | 'name_desc' | 'fees_asc' | 'fees_desc' | 'rank_asc' | 'rank_desc';


const allPrograms = [...new Set(allColleges.flatMap(c => c.programs))];
const allFacilities = [...new Set(allColleges.flatMap(c => c.facilities))];

export default function CollegesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isTourLoading, setIsTourLoading] = useState(false);
  const [tourScript, setTourScript] = useState<string | null>(null);
  const [currentCollege, setCurrentCollege] = useState<string | null>(null);
  const { toast } = useToast();

  const [selectedProgram, setSelectedProgram] = useState('all');
  const [selectedFacility, setSelectedFacility] = useState('all');
  const [sortKey, setSortKey] = useState<SortKey>('rank_asc');

  const filteredAndSortedColleges = useMemo(() => {
    let colleges = allColleges.filter(college =>
      (college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      college.location.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedProgram === 'all' || college.programs.includes(selectedProgram)) &&
      (selectedFacility === 'all' || college.facilities.includes(selectedFacility))
    );

    colleges.sort((a, b) => {
        switch (sortKey) {
            case 'name_asc': return a.name.localeCompare(b.name);
            case 'name_desc': return b.name.localeCompare(a.name);
            case 'fees_asc': return a.fees - b.fees;
            case 'fees_desc': return b.fees - a.fees;
            case 'rank_asc': return a.ranking - b.ranking;
            case 'rank_desc': return b.ranking - a.ranking;
            default: return 0;
        }
    });

    return colleges;
  }, [searchTerm, selectedProgram, selectedFacility, sortKey]);
  
  const handleTakeTour = async (collegeName: string) => {
    setIsTourLoading(true);
    setCurrentCollege(collegeName);
    setTourScript(null);
    const response = await fetchCampusTour({ collegeName });
    setIsTourLoading(false);

    if (response.success && response.data) {
      setTourScript(response.data.tourScript);
    } else {
       toast({
        variant: "destructive",
        title: "An error occurred",
        description: response.error || "Could not fetch the tour. Please try again.",
      });
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Government Colleges Directory</h1>
        <p className="text-muted-foreground">Find information about government colleges across India.</p>
      </div>

      <Card className="p-4 sm:p-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div className="lg:col-span-2 space-y-2">
                <Label htmlFor='search-college'>Search College</Label>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        id="search-college"
                        type="text"
                        placeholder="Search by college name or location..."
                        className="w-full pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>
            <div className="space-y-2">
                 <Label>Filter by Program</Label>
                 <Select value={selectedProgram} onValueChange={setSelectedProgram}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="All Programs" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Programs</SelectItem>
                        {allPrograms.map(prog => <SelectItem key={prog} value={prog}>{prog}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
             <div className="space-y-2">
                 <Label>Filter by Facility</Label>
                 <Select value={selectedFacility} onValueChange={setSelectedFacility}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="All Facilities" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Facilities</SelectItem>
                        {allFacilities.map(fac => <SelectItem key={fac} value={fac}>{fac}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
             <div className="lg:col-start-4 space-y-2">
                 <Label>Sort By</Label>
                 <Select value={sortKey} onValueChange={(value) => setSortKey(value as SortKey)}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Sort by..." />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="rank_asc">Ranking: Low to High</SelectItem>
                        <SelectItem value="rank_desc">Ranking: High to Low</SelectItem>
                        <SelectItem value="name_asc">Name: A to Z</SelectItem>
                        <SelectItem value="name_desc">Name: Z to A</SelectItem>
                        <SelectItem value="fees_asc">Fees: Low to High</SelectItem>
                        <SelectItem value="fees_desc">Fees: High to Low</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
      </Card>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredAndSortedColleges.length > 0 ? (
          filteredAndSortedColleges.map((college) => (
            <Card key={college.id} className="overflow-hidden shadow-sm hover:shadow-lg transition-shadow flex flex-col">
              <div className="relative h-48 w-full">
                <Image
                  src={college.image}
                  alt={college.name}
                  fill
                  className="object-cover"
                  data-ai-hint={college['data-ai-hint']}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <CardHeader>
                <CardTitle>{college.name}</CardTitle>
                <p className="text-sm text-muted-foreground flex items-center gap-1"><MapPin className="h-4 w-4" />{college.location}</p>
                 <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1">
                    <span>Rank: #{college.ranking}</span>
                    <span>Fees: ₹{college.fees.toLocaleString()}/year</span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex flex-wrap gap-2">
                  {college.programs.slice(0, 4).map((prog) => (
                    <Badge key={prog} variant="secondary">{prog}</Badge>
                  ))}
                  {college.programs.length > 4 && <Badge variant="secondary">+{college.programs.length - 4} more</Badge>}
                </div>
              </CardContent>
              <CardFooter>
                <Dialog onOpenChange={() => { setTourScript(null); setCurrentCollege(null); }}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full">View Details</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[600px] md:max-w-[800px] lg:max-w-4xl">
                    <DialogHeader>
                      <DialogTitle className="text-2xl">{college.name}</DialogTitle>
                      <DialogDescription><MapPin className="inline h-4 w-4 mr-1"/>{college.location}</DialogDescription>
                    </DialogHeader>
                    <div className="grid md:grid-cols-2 gap-8 py-4">
                      <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <p className="font-semibold">NIRF Ranking:</p><p>#{college.ranking}</p>
                            <p className="font-semibold">Avg. Annual Fees:</p><p>₹{college.fees.toLocaleString()}</p>
                            <p className="font-semibold">Admission / Cut-off:</p><p>{college.cutOff}</p>
                            <p className="font-semibold">Medium of Instruction:</p><p>{college.medium}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Available Programs:</h4>
                            <div className="flex flex-wrap gap-2">
                              {college.programs.map((prog) => (
                                <Badge key={prog} variant="outline">{prog}</Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Facilities:</h4>
                            <div className="flex flex-wrap gap-2">
                              {college.facilities.map((facility) => (
                                <Badge key={facility} variant="outline">{facility}</Badge>
                              ))}
                            </div>
                          </div>
                          <Separator />
                          <div className="space-y-4">
                              {tourScript && currentCollege === college.name && (
                                <div className="p-4 bg-muted/50 rounded-lg space-y-3">
                                      <h4 className="font-semibold flex items-center gap-2"><Bot className="h-5 w-5 text-primary"/>AI Campus Tour</h4>
                                      <p className="text-sm text-foreground/90 whitespace-pre-wrap leading-relaxed">{tourScript}</p>
                                </div>
                              )}
                              <Button className="w-full" onClick={() => handleTakeTour(college.name)} disabled={isTourLoading && currentCollege === college.name}>
                                  {isTourLoading && currentCollege === college.name ? (
                                      <Loader2 className="animate-spin" />
                                  ) : (
                                      <Wand2 />
                                  )}
                                  {isTourLoading && currentCollege === college.name ? 'Our AI guide is getting ready...' : 'Take AI-Powered Tour'}
                              </Button>
                          </div>
                      </div>
                      <div className="space-y-4">
                         <h4 className="font-semibold flex items-center gap-2"><Map className="h-5 w-5 text-primary"/>Campus Map</h4>
                         <div className="aspect-video w-full rounded-lg overflow-hidden border">
                           <iframe
                              src={college.googleMapsEmbedUrl}
                              width="100%"
                              height="100%"
                              style={{ border: 0 }}
                              allowFullScreen={false}
                              loading="lazy"
                              referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                         </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardFooter>
            </Card>
          ))
        ) : (
            <EmptyState icon={School} title="No Colleges Found" description="No colleges matched your search or filters. Try a different query." />
        )}
      </div>
    </div>
  );
}
```

---

### File: `src/app/dashboard/flashcards/page.tsx`

```tsx
import { FlashcardGenerator } from "@/components/flashcards/flashcard-generator";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Layers } from "lucide-react";

export default function FlashcardsPage() {
    return (
        <div className="max-w-4xl mx-auto">
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Layers className="h-8 w-8" />
                    </div>
                    <CardTitle className="text-3xl font-bold">AI Flashcard Generator</CardTitle>
                    <CardDescription>
                        Enter any topic, and our AI will create a set of flashcards to help you study.
                    </CardDescription>
                </CardHeader>
                <FlashcardGenerator />
            </Card>
        </div>
    );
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
  CalendarDays,
  Menu,
  User,
  LogOut,
  ChevronDown,
  Layers,
  Users,
  UsersRound,
  Sparkles,
  School,
  Palette,
  Check,
  CalendarCheck,
  Bot,
  Loader2,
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
  SidebarTrigger,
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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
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
  { href: "/dashboard/study-materials", icon: BookOpen, label: "Study Materials" },
  { href: "/dashboard/flashcards", icon: Layers, label: "Flashcards" },
  { href: "/dashboard/mentors", icon: Users, label: "Mentors" },
  { href: "/dashboard/study-buddies", icon: UsersRound, label: "Study Buddies" },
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

### File: `src/app/dashboard/mentors/page.tsx`

```tsx
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { mentors as allMentors } from '@/lib/data';
import { Search, Send, CheckCircle, Users } from 'lucide-react';
import { EmptyState } from '@/components/ui/empty-state';

export default function MentorsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMentor, setSelectedMentor] = useState<(typeof allMentors)[0] | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [messageSent, setMessageSent] = useState(false);
  const { toast } = useToast();

  const filteredMentors = allMentors.filter(mentor =>
    mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mentor.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mentor.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mentor.expertise.some(e => e.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleRequestChat = (mentor: (typeof allMentors)[0]) => {
    setSelectedMentor(mentor);
    setMessageSent(false);
    setDialogOpen(true);
  };
  
  const handleSendMessage = () => {
    // In a real app, this would send the message.
    // For now, we'll just show a confirmation.
    setMessageSent(true);
    toast({
        title: "Request Sent!",
        description: `Your request for a chat with ${selectedMentor?.name} has been sent.`,
        duration: 5000,
    });
  }
  

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Mentorship Connection</h1>
        <p className="text-muted-foreground">Find and connect with professionals in your field of interest.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search by name, title, company, or expertise..."
          className="w-full max-w-2xl pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredMentors.length > 0 ? (
          filteredMentors.map((mentor) => (
            <Card key={mentor.id} className="flex flex-col shadow-sm hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center gap-4">
                <Avatar className="h-16 w-16 border-2 border-primary">
                  <AvatarImage src={mentor.image} alt={mentor.name} data-ai-hint={mentor['data-ai-hint']} />
                  <AvatarFallback>{mentor.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-xl">{mentor.name}</CardTitle>
                  <CardDescription>{mentor.title} at {mentor.company}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <p className="text-sm text-muted-foreground">{mentor.bio}</p>
                <div>
                  <h4 className="font-semibold text-sm mb-2">Expertise:</h4>
                  <div className="flex flex-wrap gap-2">
                    {mentor.expertise.map((skill) => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" onClick={() => handleRequestChat(mentor)}>
                  <Send className="mr-2 h-4 w-4" />
                  Request a Chat
                </Button>
              </CardFooter>
            </Card>
          ))
        ) : (
            <EmptyState icon={Users} title="No Mentors Found" description="No mentors matched your search. Try searching for a different role or expertise." />
        )}
      </div>
      
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
            <DialogHeader>
                <DialogTitle className="text-2xl">Connect with {selectedMentor?.name}</DialogTitle>
                <DialogDescription>
                    Send a message to request a virtual coffee chat.
                </DialogDescription>
            </DialogHeader>
            {messageSent ? (
                <div className="flex flex-col items-center justify-center space-y-4 py-8">
                    <CheckCircle className="h-16 w-16 text-green-500" />
                    <h3 className="text-xl font-bold">Request Sent!</h3>
                    <p className="text-muted-foreground text-center">You will be notified when {selectedMentor?.name} responds.</p>
                    <Button onClick={() => setDialogOpen(false)}>Close</Button>
                </div>
            ) : (
                <div className="space-y-4 py-4">
                    <Textarea 
                        readOnly
                        rows={5}
                        value={`Hi ${selectedMentor?.name},\n\nI'm a student exploring a career in [Your Field of Interest] and I'm very impressed by your experience. I would be grateful for the opportunity to connect for a brief virtual coffee chat to learn more about your journey and insights.\n\nThank you for your time and consideration.\n\nBest,\n[Your Name]`}
                    />
                    <p className="text-xs text-muted-foreground">You can customize this message before sending.</p>
                    <Button className="w-full" onClick={handleSendMessage}>
                        <Send className="mr-2 h-4 w-4" />
                        Send Connection Request
                    </Button>
                </div>
            )}
        </DialogContent>
      </Dialog>
    </div>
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

### File: `src/app/dashboard/premium/page.tsx`

```tsx
'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";

const premiumFeatures = [
  "In-depth career reports",
  "Personalized one-on-one AI tutoring sessions",
  "Advanced progress analytics",
  "Priority access to new features",
  "Unlimited flashcard sets",
  "Exclusive access to top-tier mentors",
];

export default function PremiumPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annually">("monthly");

  return (
    <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="hidden md:block">
                <div className="bg-gradient-to-br from-primary to-accent/80 p-8 rounded-2xl shadow-2xl text-primary-foreground transform -rotate-3">
                     <h2 className="text-3xl font-bold mb-4">Unlock Your Full Potential</h2>
                    <p className="text-lg opacity-90">
                        Join Guidify Premium to get exclusive access to tools and resources that will accelerate your academic and career journey.
                    </p>
                </div>
            </div>

            <Card className="shadow-2xl">
                <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold">Guidify Premium</CardTitle>
                <CardDescription>Supercharge your learning experience.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                <div className="flex items-center justify-center space-x-4">
                    <Label htmlFor="billing-cycle" className={billingCycle === 'monthly' ? 'text-foreground' : 'text-muted-foreground'}>Monthly</Label>
                    <Switch 
                        id="billing-cycle" 
                        checked={billingCycle === 'annually'}
                        onCheckedChange={(checked) => setBillingCycle(checked ? 'annually' : 'monthly')}
                    />
                    <Label htmlFor="billing-cycle" className={billingCycle === 'annually' ? 'text-foreground' : 'text-muted-foreground'}>Annually</Label>
                    <Badge variant="secondary">Save 20%</Badge>
                </div>

                <div className="text-center">
                    {billingCycle === 'monthly' ? (
                        <p><span className="text-4xl font-extrabold">$9.99</span><span className="text-muted-foreground">/month</span></p>
                    ) : (
                        <p><span className="text-4xl font-extrabold">$99</span><span className="text-muted-foreground">/year</span></p>
                    )}
                </div>
                <ul className="space-y-3">
                    {premiumFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                    </li>
                    ))}
                </ul>
                </CardContent>
                 <CardFooter className="flex flex-col gap-2">
                    <Button className="w-full" size="lg">Upgrade to Premium</Button>
                     <Button variant="outline" className="w-full">Start 7-day free trial</Button>
                </CardFooter>
            </Card>
        </div>
    </div>
  );
}
```

---

### File: `src/app/dashboard/profile/page.tsx`

```tsx
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { User as UserIcon, Mail, Phone, GraduationCap, Save } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { gradeLevels } from '@/lib/data';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { auth } from '@/lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

const profileSchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters long.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, 'Please enter a valid phone number.').optional().or(z.literal('')),
  gradeLevel: z.string().min(1, 'Please select your grade level.'),
});

type ProfileFormData = z.infer<typeof profileSchema>;

function ProfileSkeleton() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
         <div className="flex items-center gap-6">
            <Skeleton className="h-24 w-24 rounded-full" />
            <div className='space-y-2'>
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-5 w-64" />
            </div>
         </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2"><Skeleton className="h-5 w-24" /><Skeleton className="h-10 w-full" /></div>
            <div className="space-y-2"><Skeleton className="h-5 w-24" /><Skeleton className="h-10 w-full" /></div>
            <div className="space-y-2"><Skeleton className="h-5 w-24" /><Skeleton className="h-10 w-full" /></div>
            <div className="space-y-2"><Skeleton className="h-5 w-24" /><Skeleton className="h-10 w-full" /></div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end border-t pt-6">
         <Skeleton className="h-10 w-32" />
      </CardFooter>
    </Card>
  )
}

export default function ProfilePage() {
  const { toast } = useToast();
  const [user, loading] = useAuthState(auth);

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      gradeLevel: '12th Grade',
    },
  });
  
  useEffect(() => {
    if (user) {
      form.reset({
        fullName: user.displayName || '',
        email: user.email || '',
        phone: user.phoneNumber || '',
        gradeLevel: form.getValues('gradeLevel') || '12th Grade',
      });
    }
  }, [user, form]);


  const onSubmit = (data: ProfileFormData) => {
    console.log(data);
    toast({
      title: 'Profile Updated!',
      description: 'Your personal information has been saved successfully.',
    });
  };
  
  if (loading) {
    return <div className="max-w-4xl mx-auto"><ProfileSkeleton /></div>
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Card className="shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-6">
                <div className="relative">
                    <Avatar className="h-24 w-24 border-4 border-primary/20">
                        <AvatarImage src={user?.photoURL || undefined} alt="User Avatar"/>
                        <AvatarFallback>{user?.displayName?.charAt(0) || 'U'}</AvatarFallback>
                    </Avatar>
                    <Button size="sm" className="absolute bottom-0 right-0 rounded-full h-8 w-8 p-0">
                        <UserIcon className="h-4 w-4" />
                    </Button>
                </div>
                <div>
                    <CardTitle className="text-3xl font-bold">Your Profile</CardTitle>
                    <CardDescription>View and edit your personal details below.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                        <div className="relative">
                            <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input placeholder="e.g., Ananya Sharma" {...field} className="pl-10" />
                        </div>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <div className="relative">
                              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                              <Input type="email" placeholder="e.g., student@guidify.com" {...field} className="pl-10" readOnly />
                          </div>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Phone Number (Optional)</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input type="tel" placeholder="e.g., +919876543210" {...field} className="pl-10" />
                          </div>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="gradeLevel"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Class / Grade Level</FormLabel>
                         <div className="relative">
                            <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                    <SelectTrigger className="pl-10">
                                    <SelectValue placeholder="Select your grade level" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {gradeLevels.map((s) => (
                                    <SelectItem key={s} value={s}>
                                        {s}
                                    </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end border-t pt-6">
              <Button type="submit">
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </div>
  );
}
```

---

### File: `src/app/dashboard/recommendations/career-college-selector/page.tsx`

```tsx
'use client';

import { CareerCollegeSelectorAssessment } from '@/components/recommendations/career-college-selector-assessment';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GraduationCap, Loader2 } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/lib/firebase';
import { fetchUserAssessment } from '@/app/actions';

export default function CareerCollegeSelectorPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [user, authLoading] = useAuthState(auth);

  const [results, setResults] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (authLoading) {
      setIsLoading(true);
      return;
    }
    if (!user) {
      router.push('/login');
      return;
    }

    const resultsData = searchParams.get('results');
    if (resultsData) {
      try {
        setResults(JSON.parse(decodeURIComponent(resultsData)));
        setIsLoading(false);
      } catch (e) {
        console.error("Failed to parse results from URL", e);
        router.push('/dashboard/recommendations/career-college-selector');
      }
    } else {
      const loadSavedResults = async () => {
        setIsLoading(true);
        const response = await fetchUserAssessment(user.uid, 'career');
        if (response.success && response.data) {
          setResults(response.data);
        } else {
          setResults(null);
        }
        setIsLoading(false);
      };
      loadSavedResults();
    }
  }, [user, authLoading, router, searchParams]);

  const handleAssessmentComplete = (data: any) => {
    const resultsString = JSON.stringify(data);
    setResults(data);
    router.push(`/dashboard/recommendations/career-college-selector?results=${encodeURIComponent(resultsString)}`);
  };

  const handleReset = () => {
    setResults(null);
    router.push('/dashboard/recommendations/career-college-selector');
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <GraduationCap className="h-8 w-8" />
            </div>
          <CardTitle className="text-3xl font-bold">Career & College Selector Assessment</CardTitle>
          <CardDescription>
             {isLoading
              ? 'Loading your assessment...'
              : results 
                ? 'Your personalized career and college report is ready.' 
                : 'Answer 25 questions to find the ideal college courses and career paths for you after 12th grade.'}
          </CardDescription>
        </CardHeader>
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        ) : (
          <CareerCollegeSelectorAssessment 
            results={results}
            onComplete={handleAssessmentComplete}
            onReset={handleReset}
          />
        )}
      </Card>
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
import { ArrowRight, Microscope, GraduationCap, PenTool, Lightbulb } from 'lucide-react';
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

### File: `src/app/dashboard/recommendations/stream-selector/page.tsx`

```tsx
'use client';

import { StreamSelectorAssessment } from '@/components/recommendations/stream-selector-assessment';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Microscope, Loader2 } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/lib/firebase';
import { fetchUserAssessment } from '@/app/actions';

export default function StreamSelectorPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [user, authLoading] = useAuthState(auth);
  
  const [results, setResults] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // This effect runs when the user or auth state changes.
    // It checks if there's a result in the URL, if not, it tries to fetch from the DB.
    if (authLoading) {
      setIsLoading(true);
      return;
    }
    if (!user) {
      router.push('/login');
      return;
    }

    const resultsData = searchParams.get('results');
    if (resultsData) {
      try {
        setResults(JSON.parse(decodeURIComponent(resultsData)));
        setIsLoading(false);
      } catch (e) {
        console.error("Failed to parse results from URL", e);
        router.push('/dashboard/recommendations/stream-selector');
      }
    } else {
      // No results in URL, try fetching from Firestore
      const loadSavedResults = async () => {
        setIsLoading(true);
        const response = await fetchUserAssessment(user.uid, 'stream');
        if (response.success && response.data) {
          setResults(response.data);
        } else {
          // No saved data, so we'll show the assessment form
          setResults(null);
        }
        setIsLoading(false);
      };
      loadSavedResults();
    }
  }, [user, authLoading, router, searchParams]);

  const handleAssessmentComplete = (data: any) => {
    const resultsString = JSON.stringify(data);
    setResults(data);
    // Pushing to URL allows for sharing/bookmarking results, but the primary persistence is DB.
    router.push(`/dashboard/recommendations/stream-selector?results=${encodeURIComponent(resultsString)}`);
  };
  
  const handleReset = () => {
    setResults(null);
    router.push('/dashboard/recommendations/stream-selector');
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Microscope className="h-8 w-8" />
            </div>
          <CardTitle className="text-3xl font-bold">Stream Selector Assessment</CardTitle>
          <CardDescription>
            {isLoading 
              ? 'Loading your assessment...' 
              : results 
                ? 'Your personalized stream report is ready!' 
                : 'Answer 25 questions to discover the best academic stream for you after 10th grade.'}
          </CardDescription>
        </CardHeader>
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        ) : (
          <StreamSelectorAssessment 
              results={results}
              onComplete={handleAssessmentComplete}
              onReset={handleReset}
          />
        )}
      </Card>
    </div>
  );
}
```

---

### File: `src/app/dashboard/roadmap/page.tsx`

```tsx
'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { createStudySchedule, fetchUserRoadmap } from '@/app/actions';
import type { GenerateStudyScheduleOutput } from '@/ai/flows/generate-study-schedule';
import { useToast } from '@/hooks/use-toast';
import { CalendarCheck, Loader2, Sparkles, AlertTriangle, FileQuestion } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import Link from 'next/link';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/lib/firebase';

function RoadmapContent() {
  const searchParams = useSearchParams();
  const goal = searchParams.get('goal');
  const [user, authLoading] = useAuthState(auth);
  
  const [isLoading, setIsLoading] = useState(true);
  const [schedule, setSchedule] = useState<GenerateStudyScheduleOutput | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (authLoading) {
      return;
    }
    if (!user || !goal) {
      setIsLoading(false);
      return;
    }

    const generateOrFetchRoadmap = async () => {
      setIsLoading(true);
      setSchedule(null);

      // First, try to fetch an existing roadmap
      const fetchResponse = await fetchUserRoadmap(user.uid, goal);
      if (fetchResponse.success && fetchResponse.data) {
        setSchedule(fetchResponse.data as GenerateStudyScheduleOutput);
        setIsLoading(false);
        return;
      }

      // If no roadmap exists, generate a new one
      const response = await createStudySchedule(user.uid, { goal });
      setIsLoading(false);

      if (response.success && response.data) {
        setSchedule(response.data);
      } else {
        toast({
          variant: 'destructive',
          title: 'An error occurred',
          description: response.error || 'Could not generate the roadmap. Please try again.',
        });
      }
    };

    generateOrFetchRoadmap();
  }, [goal, toast, user, authLoading]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground">Your personal roadmap is being crafted by our AI...</p>
      </div>
    );
  }

  if (!goal) {
     return (
      <Card className="shadow-lg text-center">
        <CardHeader>
           <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                <FileQuestion className="h-8 w-8" />
            </div>
            <CardTitle className="text-2xl">No Goal Specified</CardTitle>
            <CardDescription>
                To generate a roadmap, you first need to complete a recommendation assessment.
            </CardDescription>
        </CardHeader>
        <CardContent>
           <Button asChild>
            <Link href="/dashboard/recommendations">
                Go to Recommendations
            </Link>
           </Button>
        </CardContent>
      </Card>
    );
  }

  if (!schedule) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
        <AlertTriangle className="h-10 w-10 text-destructive" />
        <h2 className="text-xl font-semibold">Could not generate roadmap</h2>
        <p className="text-muted-foreground">There was an error creating your roadmap. Please try again.</p>
        <Button variant="outline" asChild>
            <Link href={`/dashboard/roadmap?goal=${encodeURIComponent(goal)}`}>
                Retry Generation
            </Link>
        </Button>
      </div>
    );
  }
  
  const sortedMilestones = [...schedule.milestones].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="mt-2">
      <h2 className="text-2xl font-bold text-center mb-2 flex items-center justify-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          Your Personalized Roadmap
      </h2>
      <p className="text-muted-foreground text-center mb-8">Follow these milestones for your goal: "{goal}"</p>
      <div className="relative pt-4">
        <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
        {sortedMilestones.map((event, index) => {
          const Icon = (LucideIcons as any)[event.icon] || LucideIcons.BookOpen;
          const isOdd = index % 2 !== 0;
          return (
            <div key={index} className={cn(
              "relative mb-8 flex w-full items-center",
              isOdd ? "flex-row-reverse" : ""
            )}>
              <div className="w-5/12">
                <Card className={cn("shadow-sm hover:shadow-md transition-shadow", isOdd ? "text-right" : "text-left")}>
                  <CardHeader className={cn("pb-2", isOdd && "items-end")}>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(event.date), 'PPP')}
                    </p>
                    <CardTitle className="text-lg">{event.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{event.description}</CardDescription>
                  </CardContent>
                </Card>
              </div>
              <div className="z-10 flex items-center order-1 bg-primary shadow-xl w-10 h-10 rounded-full">
                <Icon className="h-5 w-5 text-primary-foreground mx-auto" />
              </div>
              <div className="w-5/12"></div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default function RoadmapPage() {
    return (
        <div className="max-w-4xl mx-auto">
             <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <CalendarCheck className="h-8 w-8" />
                    </div>
                <CardTitle className="text-3xl font-bold">Personalized Roadmap</CardTitle>
                <CardDescription>An AI-generated timeline to guide you towards your academic goals.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Suspense fallback={<div className="flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
                        <RoadmapContent />
                    </Suspense>
                </CardContent>
            </Card>
        </div>
    )
}
```

---

### File: `src/app/dashboard/study-buddies/page.tsx`

```tsx
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { studyBuddies as allBuddies } from '@/lib/data';
import { Search, MapPin, BookOpen, UserPlus, UsersRound } from 'lucide-react';
import { EmptyState } from '@/components/ui/empty-state';

export default function StudyBuddiesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const filteredBuddies = allBuddies.filter(buddy =>
    buddy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    buddy.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    buddy.subjects.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleConnect = (name: string) => {
    toast({
        title: "Connection Request Sent!",
        description: `Your request to connect with ${name} has been sent.`,
        duration: 5000,
    });
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Find Study Buddies</h1>
        <p className="text-muted-foreground">Connect with other students who share your subjects and interests.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search by name, location, or subject..."
          className="w-full max-w-2xl pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredBuddies.length > 0 ? (
          filteredBuddies.map((buddy) => (
            <Card key={buddy.id} className="flex flex-col shadow-sm hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center gap-4">
                <Avatar className="h-16 w-16 border-2 border-primary">
                  <AvatarImage src={buddy.image} alt={buddy.name} data-ai-hint={buddy['data-ai-hint']} />
                  <AvatarFallback>{buddy.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-xl">{buddy.name}</CardTitle>
                  <CardDescription className="flex items-center gap-1.5 text-sm">
                      <MapPin className="h-4 w-4" /> {buddy.location}
                  </CardDescription>
                  <CardDescription className="flex items-center gap-1.5 text-sm mt-1">
                      <BookOpen className="h-4 w-4" /> {buddy.grade}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <p className="text-sm text-muted-foreground">{buddy.bio}</p>
                <div>
                  <h4 className="font-semibold text-sm mb-2">Subjects:</h4>
                  <div className="flex flex-wrap gap-2">
                    {buddy.subjects.map((skill) => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" onClick={() => handleConnect(buddy.name)}>
                  <UserPlus className="mr-2 h-4 w-4" />
                  Connect
                </Button>
              </CardFooter>
            </Card>
          ))
        ) : (
            <EmptyState icon={UsersRound} title="No Study Buddies Found" description="No one matched your search. Try searching for a different subject or location." />
        )}
      </div>
    </div>
  );
}
```

---

### File: `src/app/dashboard/study-materials/page.tsx`

```tsx
import { SuggestionForm } from "@/components/study-materials/suggestion-form";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BookOpenCheck } from "lucide-react";

export default function StudyMaterialsPage() {
    return (
        <div className="max-w-4xl mx-auto">
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <BookOpenCheck className="h-8 w-8" />
                    </div>
                    <CardTitle className="text-3xl font-bold">AI Study Material Suggestions</CardTitle>
                    <CardDescription>
                        Tell us what you're studying, and our AI will find the best learning resources for you.
                    </CardDescription>
                </CardHeader>
                <SuggestionForm />
            </Card>
        </div>
    );
}
```

---

### File: `src/app/dashboard/timeline/page.tsx`

```tsx
'use client';
import { Suspense } from 'react';
import RoadmapPage from '../roadmap/page';

// This component is now deprecated and just forwards to the new roadmap page.
// This is to ensure old bookmarks or links don't break.
// We can remove this file in the future.
export default function TimelinePage() {
  return (
    <Suspense>
      <RoadmapPage />
    </Suspense>
  );
}
```

---

### File: `src/app/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 222 47% 97%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary-hsl: 217 91% 60%;
    --primary-foreground-hsl: 210 40% 98%;
    /* --primary: hsl(var(--primary-hsl)); */
    /* --primary-foreground: hsl(var(--primary-foreground-hsl)); */
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 222.2 84% 4.9%;
    --radius: 0.75rem;
    --chart-1: 12 76% 61%;
    --chart-2: 173 58% 39%;
    --chart-3: 197 37% 24%;
    --chart-4: 43 74% 66%;
    --chart-5: 27 87% 67%;
    --sidebar-background: 222 47% 97%;
    --sidebar-foreground: 222.2 84% 4.9%;
    --sidebar-primary: hsl(var(--primary-hsl));
    --sidebar-primary-foreground: hsl(var(--primary-foreground-hsl));
    --sidebar-accent: 210 40% 96.1%;
    --sidebar-accent-foreground: 222.2 47.4% 11.2%;
    --sidebar-border: 214.3 31.8% 91.4%;
    --sidebar-ring: 222.2 84% 4.9%;
  }
 
  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary-hsl: 217.2 91.2% 59.8%;
    --primary-foreground-hsl: 210 40% 98%;
    /* --primary: hsl(var(--primary-hsl)); */
    /* --primary-foreground: hsl(var(--primary-foreground-hsl)); */
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 212.7 26.8% 83.9%;
    --chart-1: 220 70% 50%;
    --chart-2: 160 60% 45%;
    --chart-3: 30 80% 55%;
    --chart-4: 280 65% 60%;
    --chart-5: 340 75% 55%;
    --sidebar-background: 222.2 84% 4.9%;
    --sidebar-foreground: 210 40% 98%;
    --sidebar-primary: hsl(var(--primary-hsl));
    --sidebar-primary-foreground: hsl(var(--primary-foreground-hsl));
    --sidebar-accent: 217.2 32.6% 17.5%;
    --sidebar-accent-foreground: 210 40% 98%;
    --sidebar-border: 217.2 32.6% 17.5%;
    --sidebar-ring: 212.7 26.8% 83.9%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}

@layer utilities {
  .perspective-1000 {
    perspective: 1000px;
  }
  .transform-style-preserve-3d {
    transform-style: preserve-3d;
  }
  .backface-hidden {
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
  }
  .transform-rotate-y-180 {
    transform: rotateY(180deg);
  }
}
```

---

### File: `src/app/layout.tsx`

```tsx
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { Inter as FontSans } from "next/font/google";
import { ThemeProvider } from '@/components/ui/theme-provider';

export const metadata: Metadata = {
  title: 'Guidify',
  description: 'Your personal guide to a brighter future.',
};

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          fontSans.variable
          )}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
```

---

### File: `src/app/login/page.tsx`

```tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Lock, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/ui/logo';
import { auth } from '@/lib/firebase';
import { GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';


export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState('student@guidify.com');
  const [password, setPassword] = useState('password');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
       toast({
        title: "Login Successful",
        description: "Welcome back to Guidify!",
      });
      router.push('/dashboard');
    } catch (error: any) {
       toast({
        variant: "destructive",
        title: "Login Failed",
        description: error.message || "Invalid email or password. Please try again.",
      });
    } finally {
        setIsLoading(false);
    }
  }

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast({
        title: "Login Successful",
        description: "Welcome back to Guidify!",
      });
      router.push('/dashboard');
    } catch (error) {
      console.error("Google login error", error);
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Could not log you in with Google. Please try again.",
      });
    } finally {
        setIsGoogleLoading(false);
    }
  };

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <Logo className="mb-4" />
            <h1 className="text-3xl font-bold">Login</h1>
            <p className="text-balance text-muted-foreground">
              Enter your email below to login to your account
            </p>
          </div>
          <form onSubmit={handleEmailLogin}>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <Link
                    href="/forgot-password"
                    className="ml-auto inline-block text-sm underline"
                  >
                    Forgot your password?
                  </Link>
                </div>
                <Input 
                    id="password" 
                    type="password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading || isGoogleLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Login
              </Button>
              <Button variant="outline" className="w-full" onClick={handleGoogleLogin} disabled={isLoading || isGoogleLoading} type="button">
                {isGoogleLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Login with Google
              </Button>
            </div>
          </form>
          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="underline">
              Sign up
            </Link>
          </div>
        </div>
      </div>
      <div className="hidden bg-muted lg:block">
        <Image
          src="https://picsum.photos/1200/800"
          alt="Image"
          width="1920"
          height="1080"
          className="h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
          data-ai-hint="happy students"
        />
      </div>
    </div>
  )
}
```

---

### File: `src/app/page.tsx`

```tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/ui/logo';
import { ArrowRight, BookOpen, Compass, GraduationCap, School, Users, Palette } from 'lucide-react';
import { ThemeToggle, ThemeCustomizer } from '@/components/ui/theme-provider';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";


const features = [
  {
    icon: Compass,
    title: 'Personalized Guidance',
    description: 'Our AI-powered assessments help you discover the perfect stream, college, and career path based on your unique strengths and interests.',
  },
  {
    icon: School,
    title: 'College & Career Explorer',
    description: 'Access a comprehensive directory of colleges and explore detailed career paths, from required degrees to job prospects.',
  },
  {
    icon: BookOpen,
    title: 'AI-Powered Study Tools',
    description: 'Generate flashcards, get study material suggestions, and create personalized roadmaps to achieve your academic goals.',
  },
  {
    icon: Users,
    title: 'Connect & Grow',
    description: 'Find mentors in your desired field and connect with study buddies to collaborate and learn together.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 },
};


export default function WelcomePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 flex h-20 items-center justify-between border-b bg-background/80 px-4 md:px-8 backdrop-blur-sm">
        <Logo />
        <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-2"
        >
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
               <Button variant="ghost" size="icon" aria-label="Customize theme">
                  <Palette className="h-6 w-6" />
               </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
               <ThemeCustomizer />
            </DropdownMenuContent>
          </DropdownMenu>

          <ThemeToggle />
          <Button variant="ghost" asChild className="transition-all hover:shadow-[0_0_15px_hsl(var(--primary-hsl))]">
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild className="transition-all hover:shadow-[0_0_15px_hsl(var(--primary-hsl))]">
            <Link href="/signup">Get Started</Link>
          </Button>
        </motion.div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[70vh] md:h-[80vh] flex items-center justify-center text-center px-4">
           <div className="absolute inset-0 z-0 bg-gradient-to-br from-[var(--gradient-from)] via-[var(--gradient-via)] to-[var(--gradient-to)]" />
           <div className="absolute inset-0 z-10 bg-background/30 dark:bg-black/30" />
           <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="relative z-20 space-y-6"
           >
              <motion.h1 
                variants={itemVariants}
                className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white"
              >
                Your Personal Guide to a Brighter Future
              </motion.h1>
              <motion.p 
                variants={itemVariants}
                className="max-w-3xl mx-auto text-lg md:text-xl text-white/90"
              >
                Guidify combines AI-powered tools and comprehensive resources to help you navigate your academic and career journey with confidence.
              </motion.p>
              <motion.div variants={itemVariants}>
                <Button size="lg" asChild>
                  <Link href="/signup">
                    Start Your Journey for Free <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </motion.div>
           </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 md:py-24 px-4 bg-secondary/50">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Everything You Need to Succeed</h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                From personalized recommendations to powerful study tools, Guidify has you covered.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="text-center shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full bg-card">
                    <CardHeader>
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                          <feature.icon className="h-8 w-8" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                      <CardDescription className="mt-2">{feature.description}</CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

       {/* Footer */}
      <footer className="py-8 border-t bg-muted/40">
        <div className="container mx-auto text-center text-muted-foreground flex flex-col sm:flex-row justify-between items-center gap-4">
           <Logo />
          <p className="text-sm">&copy; {new Date().getFullYear()} Guidify. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
```

---

### File: `src/app/signup/page.tsx`

```tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { User, Mail, Lock, GraduationCap, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/ui/logo';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { gradeLevels } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

export default function SignupPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gradeLevel, setGradeLevel] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gradeLevel) {
        toast({
            variant: "destructive",
            title: "Validation Error",
            description: "Please select your grade level.",
        });
        return;
    }
    setIsLoading(true);
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        await updateProfile(user, {
            displayName: fullName,
        });
        
        // In a real app, you would also save the gradeLevel to a database like Firestore
        // associated with the user's UID (user.uid).

        toast({
            title: "Account Created!",
            description: "Welcome to Guidify! You are now being redirected.",
        });

        router.push('/dashboard');

    } catch (error: any) {
        let errorMessage = "An unknown error occurred.";
        if (error.code === 'auth/email-already-in-use') {
            errorMessage = "This email is already registered. Please login instead.";
        } else if (error.code === 'auth/weak-password') {
            errorMessage = "The password is too weak. Please choose a stronger password.";
        }
        toast({
            variant: "destructive",
            title: "Sign-up Failed",
            description: errorMessage,
        });
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen w-full flex-col lg:flex-row bg-background">
      <div className="flex flex-1 items-center justify-center p-6 lg:p-8">
         <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full max-w-md"
          >
          <Card className="shadow-2xl lg:shadow-none lg:border-none lg:bg-transparent">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold">Create an Account</CardTitle>
              <CardDescription>Join Guidify and start your journey today.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={handleSignUp}>
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                        id="fullName" 
                        type="text" 
                        placeholder="Ananya Sharma" 
                        className="pl-10" 
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                    />
                  </div>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                        id="email" 
                        type="email" 
                        placeholder="name@example.com" 
                        className="pl-10" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                    <Label>Class / Grade Level</Label>
                     <div className="relative">
                        <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Select onValueChange={setGradeLevel} value={gradeLevel}>
                            <SelectTrigger className="pl-10">
                            <SelectValue placeholder="Select your grade level" />
                            </SelectTrigger>
                            <SelectContent>
                                {gradeLevels.map((s) => (
                                <SelectItem key={s} value={s}>
                                    {s}
                                </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                        id="password" 
                        type="password" 
                        placeholder="••••••••" 
                        className="pl-10" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full text-lg" size="lg" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Sign Up"}
                </Button>
              </form>
              <div className="mt-6 text-center text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link href="/login" className="font-semibold text-primary hover:underline">
                  Sign in
                </Link>
              </div>
            </CardContent>
          </Card>
          </motion.div>
      </div>
       <div className="relative hidden flex-1 items-center justify-center bg-gradient-to-br from-blue-100 via-teal-50 to-purple-100 dark:from-blue-900/20 dark:via-teal-900/10 dark:to-purple-900/20 p-10 text-primary-foreground lg:flex">
             <div className="relative z-10 flex flex-col items-center text-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Logo />
                </motion.div>
                <h1 className="mt-6 text-4xl font-bold text-foreground">Your Future Awaits</h1>
                <p className="mt-2 max-w-sm text-foreground/80">
                    Discover your path, connect with mentors, and achieve your academic goals with Guidify.
                </p>
            </div>
        </div>
    </div>
  );
}
```

---

### File: `src/components/ai-tutor.tsx`

```tsx
'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, User, Send, Loader2, Sparkles } from "lucide-react";
import { askAiTutor } from "@/app/actions";
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type Message = {
    role: 'user' | 'model';
    content: string;
};

export function AiTutor({ isDialog = false }: { isDialog?: boolean }) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleSendMessage = async () => {
        if (!input.trim()) return;

        const userMessage: Message = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        const response = await askAiTutor({
            question: input,
            history: messages
        });

        setIsLoading(false);

        if (response.success && response.data) {
            const modelMessage: Message = { role: 'model', content: response.data.answer };
            setMessages(prev => [...prev, modelMessage]);
        } else {
            toast({
                variant: 'destructive',
                title: 'An error occurred',
                description: response.error || 'The AI Tutor could not respond. Please try again.',
            });
            // Optional: remove the user message if the API call fails
            setMessages(prev => prev.slice(0, prev.length -1));
        }
    };

    const TutorContainer = isDialog ? React.Fragment : Card;
    const containerProps = isDialog ? {} : { className: "flex flex-col h-[410px]" };

    return (
        <TutorContainer {...containerProps}>
            {!isDialog && (
                 <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Sparkles className="h-6 w-6" />
                        </div>
                        <div>
                            <CardTitle className="text-xl">AI Tutor</CardTitle>
                            <CardDescription>Ask me anything about your studies!</CardDescription>
                        </div>
                    </div>
                </CardHeader>
            )}
           
            <CardContent className={cn("flex-grow overflow-hidden flex flex-col", isDialog && "p-6")}>
                <ScrollArea className="flex-grow pr-4 -mr-4">
                    <div className="space-y-4">
                        {messages.length === 0 && (
                            <div className="text-center text-muted-foreground py-8">
                                <p>Examples:</p>
                                <p className="text-sm">"Explain Newton's First Law"</p>
                                <p className="text-sm">"What are the main causes of WWII?"</p>
                                <p className="text-sm">"Summarize the plot of Macbeth"</p>
                            </div>
                        )}
                        {messages.map((message, index) => (
                            <div key={index} className={cn(
                                "flex items-start gap-3",
                                message.role === 'user' ? "justify-end" : "justify-start"
                            )}>
                                {message.role === 'model' && <Bot className="h-6 w-6 text-primary flex-shrink-0" />}
                                <div className={cn(
                                    "p-3 rounded-lg max-w-sm",
                                    message.role === 'user' ? "bg-primary text-primary-foreground" : "bg-muted"
                                )}>
                                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                </div>
                                {message.role === 'user' && <User className="h-6 w-6 text-muted-foreground flex-shrink-0" />}
                            </div>
                        ))}
                         {isLoading && (
                            <div className="flex items-start gap-3 justify-start">
                                <Bot className="h-6 w-6 text-primary flex-shrink-0" />
                                <div className="p-3 rounded-lg bg-muted">
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                </div>
                            </div>
                        )}
                    </div>
                </ScrollArea>
            </CardContent>
            <CardFooter className={cn("border-t pt-4", isDialog && "p-6")}>
                <div className="flex w-full items-center space-x-2">
                    <Input
                        id="message"
                        placeholder="Type your question..."
                        className="flex-1"
                        autoComplete="off"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if(e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSendMessage();
                            }
                        }}
                    />
                    <Button type="submit" size="icon" onClick={handleSendMessage} disabled={isLoading}>
                        <Send className="h-4 w-4" />
                        <span className="sr-only">Send</span>
                    </Button>
                </div>
            </CardFooter>
        </TutorContainer>
    );
}
```

---

### File: `src/components/flashcards/flashcard-generator.tsx`

```tsx
'use client';

import { useState, useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { CardContent, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { Loader2, Sparkles, RefreshCw, CheckCircle, PartyPopper } from 'lucide-react';
import { createFlashcards } from '@/app/actions';
import type { GenerateFlashcardsOutput } from '@/ai/flows/generate-flashcards';
import { useToast } from '@/hooks/use-toast';


const formSchema = z.object({
  topic: z.string().min(3, 'Please enter a valid topic.'),
});

type FormData = z.infer<typeof formSchema>;

function Flashcard({ question, answer }: { question: string; answer: string }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="perspective-1000 h-full w-full cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
      <motion.div
        className="relative h-full w-full transform-style-preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Front of the card */}
        <div className="absolute backface-hidden flex h-full w-full items-center justify-center rounded-lg border bg-card p-6 text-card-foreground shadow-md">
          <p className="text-xl font-semibold text-center">{question}</p>
        </div>

        {/* Back of the card */}
        <div className="absolute backface-hidden flex h-full w-full items-center justify-center rounded-lg border bg-primary p-6 text-primary-foreground shadow-md transform-rotate-y-180">
          <p className="text-lg text-center">{answer}</p>
        </div>
      </motion.div>
    </div>
  );
}


export function FlashcardGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<GenerateFlashcardsOutput | null>(null);
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  const { toast } = useToast();

  const methods = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: '',
    },
  });

  const processForm = async (data: FormData) => {
    setIsLoading(true);
    setResults(null);
    const response = await createFlashcards(data);
    setIsLoading(false);

    if (response.success && response.data) {
      setResults(response.data);
    } else {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: response.error || "Could not generate flashcards. Please try again.",
      });
    }
  };
  
  const resetForm = () => {
    setResults(null);
    methods.reset();
  }

  useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])


  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(processForm)}>
        {!results && !isLoading && (
        <CardContent className="p-6">
           <FormField
              control={methods.control}
              name="topic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Topic</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., The Solar System, World War II, React Hooks" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        </CardContent>
        )}

        {isLoading && (
            <div className="flex flex-col items-center justify-center p-12 gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-lg text-muted-foreground">Our AI is creating your flashcards...</p>
            </div>
        )}

        <AnimatePresence>
        {results && (
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-6 space-y-6"
            >
                 <div className="text-center p-6 bg-green-500/10 rounded-lg">
                     <PartyPopper className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-green-700 dark:text-green-400">
                        Your Flashcards are Ready!
                    </h3>
                    <p className="text-muted-foreground text-sm mt-1">Great job! Click a card to flip it over and start studying.</p>
                </div>
                 <Carousel setApi={setApi} className="w-full">
                    <CarouselContent>
                    {results.flashcards.map((card, index) => (
                        <CarouselItem key={index}>
                            <div className="p-1 h-64">
                                <Flashcard question={card.question} answer={card.answer} />
                            </div>
                        </CarouselItem>
                    ))}
                    </CarouselContent>
                    <CarouselPrevious className="hidden md:flex" />
                    <CarouselNext className="hidden md:flex" />
                </Carousel>
                <div className="py-2 text-center text-sm text-muted-foreground">
                    Card {current} of {count}
                </div>
            </motion.div>
        )}
        </AnimatePresence>

        <CardFooter className="flex justify-end pt-6 border-t">
            {results ? (
                 <Button type="button" variant="outline" onClick={resetForm}>
                    <RefreshCw className="mr-2 h-4 w-4" /> Create New Set
                 </Button>
            ) : (
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Generate Flashcards
                </Button>
            )}
        </CardFooter>
      </form>
    </FormProvider>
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
import { Loader2, Sparkles, ArrowLeft, ArrowRight, BookOpen, BarChart, FileText, CheckCircle, BrainCircuit, Goal, Briefcase, TrendingUp, CalendarCheck, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const questions = {
  academicInterests: [
    { id: 'AI1', q: 'Which of these subjects did you enjoy most in 12th grade?', o: ['Physics & Math', 'Biology & Chemistry', 'Accounts & Economics', 'History & Political Science'] },
    { id: 'AI2', q: 'You prefer courses that are:', o: ['Highly theoretical and research-oriented', 'Practical and project-based', 'A mix of theory and practical application', 'Focused on a specific creative skill'] },
    { id: 'AI3', q: 'When studying, you enjoy:', o: ['Solving complex mathematical equations', 'Understanding biological processes', 'Analyzing business case studies', 'Interpreting literature and historical texts'] },
    { id: 'AI4', q: 'Which topic sounds most interesting for a deep-dive project?', o: ['Artificial Intelligence', 'Human Genetics', 'Global Economic Policies', 'Modern Art Movements'] },
    { id: 'AI5', q: 'You are more drawn to:', o: ['Logical systems and programming', 'Understanding the human body and mind', 'The dynamics of markets and organizations', 'Creative writing and communication'] },
  ],
  skillsAssessment: [
    { id: 'SA1', q: 'Which of these skills is your strongest?', o: ['Problem-solving and analytical thinking', 'Communication and public speaking', 'Leadership and team management', 'Creativity and innovation'] },
    { id: 'SA2', q: 'You are comfortable with:', o: ['Working with complex data sets', 'Writing long essays and reports', 'Presenting in front of a large audience', 'Building or designing something from scratch'] },
    { id: 'SA3', q: 'People often tell you that you are:', o: ['A great listener and empathetic', 'Very organized and detail-oriented', 'A natural leader', 'A creative thinker'] },
    { id: 'SA4', q: 'You find it easy to:', o: ['Learn new software and tech tools', 'Understand different people\'s perspectives', 'Negotiate and persuade others', 'Work with your hands to create something'] },
    { id: 'SA5', q: 'Which task would you be best at?', o: ['Debugging a computer program', 'Mediating a conflict between two people', 'Organizing a large event', 'Designing a logo for a new brand'] },
  ],
  careerGoals: [
    { id: 'CG1', q: 'What is your primary career motivation?', o: ['High earning potential', 'Job security and stability', 'Making a difference in the world', 'Work-life balance'] },
    { id: 'CG2', q: 'In 10 years, you see yourself as:', o: ['A technical expert in a specific field', 'A manager leading a large team', 'An entrepreneur running your own business', 'A freelancer with a flexible schedule'] },
    { id: 'CG3', q: 'You are more interested in a career that offers:', o: ['A clear path for advancement', 'Opportunities for continuous learning', 'A chance to be creative and independent', 'A way to help others directly'] },
    { id: 'CG4', q: 'Which industry excites you the most?', o: ['Technology and IT', 'Healthcare and Medicine', 'Finance and Business', 'Media and Entertainment'] },
    { id: 'CG5', q: 'A "successful" career to you means:', o: ['Achieving a high-level position', 'Becoming financially independent', 'Doing work that you are passionate about', 'Gaining recognition and respect from peers'] },
  ],
  workEnvironment: [
    { id: 'WE1', q: 'You prefer a work environment that is:', o: ['Fast-paced and dynamic', 'Calm and structured', 'Collaborative and team-oriented', 'Independent and autonomous'] },
    { id: 'WE2', q: 'You would rather work in:', o: ['A large multinational corporation', 'A small, innovative startup', 'A government or public sector organization', 'A non-profit or social enterprise'] },
    { id: 'WE3', q: 'Your ideal workspace is:', o: ['A traditional office setting', 'A remote/work-from-home setup', 'A creative studio or workshop', 'A laboratory or research facility'] },
    { id: 'WE4', q: 'You thrive in a job that involves:', o: ['Solving predictable problems with known solutions', 'Tackling new and unforeseen challenges', 'Interacting with clients and customers', 'Deep, focused individual work'] },
    { id: 'WE5', q: 'You value a company culture that emphasizes:', o: ['Innovation and risk-taking', 'Tradition and stability', 'Teamwork and social connection', 'Employee well-being and flexibility'] },
  ],
  futureAspirations: [
    { id: 'FA1', q: 'Are you interested in pursuing higher education (Masters, PhD) after your bachelors?', o: ['Yes, definitely', 'Maybe, after some work experience', 'Unlikely, I want to start working right away', 'I\'m not sure'] },
    { id: 'FA2', q: 'How important is it for you to have a globally recognized degree?', o: ['Very important, I might work abroad', 'Somewhat important', 'Not important, as long as I have the skills', 'I haven\'t thought about it'] },
    { id: 'FA3', q: 'You are willing to spend how many years in college for your primary qualification?', o: ['3 years (e.g., B.A., B.Sc., B.Com)', '4 years (e.g., B.Tech, B.E.)', '5+ years (e.g., integrated Masters, MBBS)', '1-2 years (e.g., Diploma)'] },
    { id: 'FA4', q: 'Your dream is to:', o: ['Invent something new', 'Lead a large company', 'Create a masterpiece (art, music, film)', 'Solve a major social problem'] },
    { id: 'FA5', q: 'Which statement resonates with you most?', o: ['"I want to be an expert in my field."', '"I want to build a successful business."', '"I want to express my creativity."', '"I want to help build a better society."'] },
  ],
};

const allQuestions = [
    ...questions.academicInterests,
    ...questions.skillsAssessment,
    ...questions.careerGoals,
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
  { id: 'careerGoals', title: 'Career Goals', icon: Goal },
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

                <div className="text-center pt-4 space-x-4">
                    <Button onClick={onReset} variant="outline">
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Take Assessment Again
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
            careerGoals: formatAnswers(questions.careerGoals),
            workEnvironment: formatAnswers(questions.workEnvironment),
            futureAspirations: formatAnswers(questions.futureAspirations),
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
                                            <FormLabel className="text-base">{q.q}</FormLabel>
                                            <FormControl>
                                                <RadioGroup
                                                onValueChange={field.onChange}
                                                defaultValue={field.value}
                                                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                                                >
                                                {q.o.map(option => (
                                                     <FormItem key={option} className="flex items-center space-x-3 space-y-0">
                                                        <FormControl>
                                                            <RadioGroupItem value={option} />
                                                        </FormControl>
                                                        <FormLabel className="font-normal text-sm">{option}</FormLabel>
                                                    </FormItem>
                                                ))}
                                                </RadioGroup>
                                            </FormControl>
                                            <FormMessage />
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
import { Loader2, Sparkles, ArrowLeft, ArrowRight, BookOpen, BarChart, FileText, CheckCircle, BrainCircuit, Goal, UserCircle, CalendarCheck, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';

const questions = {
  interests: [
    { id: 'I1', q: 'Which subject do you enjoy studying the most?', o: ['Science (Physics, Chemistry, Biology)', 'Mathematics', 'Social Studies (History, Geography)', 'Languages (English, Hindi, etc.)'] },
    { id: 'I2', q: 'In your free time, you are most likely to be found:', o: ['Building or tinkering with things', 'Reading a book or writing', 'Participating in a debate or group discussion', 'Drawing, painting, or playing music'] },
    { id: 'I3', q: 'You are fascinated by:', o: ['How technology works', 'Economic trends and business news', 'Human behavior and culture', 'The natural world and scientific discoveries'] },
    { id: 'I4', q: 'If you were to watch a documentary, you would choose one about:', o: ['A historical event', 'A new scientific breakthrough', 'The stock market', 'An artist or musician'] },
    { id: 'I5', q: 'Which of these activities sounds most appealing?', o: ['Solving complex logical puzzles', 'Analyzing a piece of literature', 'Creating a business plan for a startup', 'Conducting a science experiment'] },
  ],
  aptitude: [
    { id: 'A1', q: 'When faced with a complex problem, you first:', o: ['Break it down into smaller, logical steps', 'Brainstorm creative and unconventional solutions', 'Discuss it with others to get different perspectives', 'Research what has been done before'] },
    { id: 'A2', q: 'You find it easiest to work with:', o: ['Numbers and data', 'Words and ideas', 'People and teams', 'Visuals and patterns'] },
    { id: 'A3', q: 'Which skill comes more naturally to you?', o: ['Critical thinking and analysis', 'Empathy and understanding others', 'Strategic planning and organizing', 'Creative expression'] },
    { id: 'A4', q: 'You are good at:', o: ['Remembering facts and figures', 'Finding patterns and connections', 'Persuading or convincing others', 'Following a set of instructions precisely'] },
    { id: 'A5', q: 'When learning something new, you prefer:', o: ['Hands-on practice and experiments', 'Reading textbooks and theoretical material', 'Watching videos and live demonstrations', 'Group discussions and debates'] },
  ],
  personality: [
    { id: 'P1', q: 'In a group project, you usually take the role of:', o: ['The leader who organizes the tasks', 'The researcher who gathers information', 'The creative who comes up with ideas', 'The peacemaker who ensures everyone works together'] },
    { id: 'P2', q: 'You consider yourself to be more:', o: ['Practical and realistic', 'Imaginative and idealistic', 'Analytical and objective', 'Spontaneous and adaptable'] },
    { id: 'P3', q: 'You feel most energized when:', o: ['Working alone on a focused task', 'Collaborating with a team', 'Presenting your ideas to others', 'Exploring a new, unstructured topic'] },
    { id: 'P4', q: 'When making decisions, you rely more on:', o: ['Logic and facts', 'Your intuition and feelings', 'Advice from trusted people', 'Past experiences'] },
    { id: 'P5', q: 'Which word best describes you?', o: ['Curious', 'Organized', 'Expressive', 'Methodical'] },
  ],
  learningStyle: [
    { id: 'L1', q: 'You learn best by:', o: ['Seeing diagrams and charts (Visual)', 'Listening to lectures and podcasts (Auditory)', 'Doing hands-on activities (Kinesthetic)', 'Reading and writing notes (Reading/Writing)'] },
    { id: 'L2', q: 'When you assemble a new gadget, you:', o: ['Follow the visual diagrams in the manual', 'Have someone explain the steps to you', 'Jump right in and figure it out by doing', 'Read the instruction manual cover to cover first'] },
    { id: 'L3', q: 'To remember a phone number, you would:', o: ['Visualize the numbers in your head', 'Say it out loud repeatedly', 'Write it down multiple times', 'Associate the numbers with a pattern on a keypad'] },
    { id: 'L4', q: 'In a classroom, you pay most attention to:', o: ['The teacher\'s body language and demonstrations', 'The words the teacher is saying', 'The notes written on the board', 'The activity you are currently doing'] },
    { id: 'L5', q: 'You prefer a teacher who:', o: ['Uses a lot of visual aids', 'Leads engaging discussions', 'Gives practical assignments', 'Provides detailed handouts and readings'] },
  ],
  careerPreferences: [
    { id: 'C1', q: 'Ideally, you would like a career that involves:', o: ['Innovation and creating new things', 'Helping and serving people', 'Managing and leading teams', 'Analyzing information and solving problems'] },
    { id: 'C2', q: 'Which work environment sounds most appealing?', o: ['A quiet office or library', 'A bustling, collaborative workspace', 'A laboratory or research facility', 'Out in the field or traveling'] },
    { id: 'C3', q: 'You are most motivated by:', o: ['Financial success and stability', 'Making a positive impact on society', 'Intellectual challenges and learning', 'Creative freedom and self-expression'] },
    { id: 'C4', q: 'You prefer tasks that are:', o: ['Structured and predictable', 'Varied and unpredictable', 'Challenging and require deep thinking', 'Creative and allow for interpretation'] },
    { id: 'C5', q: 'In the future, you see yourself as:', o: ['An expert in a specialized field', 'An entrepreneur or business owner', 'A creative artist or writer', 'A social activist or community leader'] },
  ],
};

const allQuestions = [
    ...questions.interests,
    ...questions.aptitude,
    ...questions.personality,
    ...questions.learningStyle,
    ...questions.careerPreferences,
];

const formSchema = z.object(
    Object.fromEntries(allQuestions.map(q => [q.id, z.string({ required_error: 'Please select an answer.' })]))
);

type FormData = z.infer<typeof formSchema>;

const steps = [
  { id: 'interests', title: 'Your Interests', icon: Sparkles },
  { id: 'aptitude', title: 'Your Aptitude', icon: BrainCircuit },
  { id: 'personality', title: 'Your Personality', icon: UserCircle },
  { id: 'learningStyle', title: 'Your Learning Style', icon: BookOpen },
  { id: 'careerPreferences', title: 'Career Preferences', icon: Goal },
];

function ResultsDisplay({ data, onReset }: { data: StreamRecommendationOutput, onReset: () => void }) {
    const router = useRouter();
    const [user] = useAuthState(auth);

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

                <div className="text-center pt-4">
                    <Button onClick={onReset} variant="outline">
                        <RefreshCw className="mr-2 h-4 w-4"/>
                        Take Assessment Again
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
            learningStyle: formatAnswers(questions.learningStyle),
            careerPreferences: formatAnswers(questions.careerPreferences),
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
                                            <FormLabel className="text-base">{q.q}</FormLabel>
                                            <FormControl>
                                                <RadioGroup
                                                onValueChange={field.onChange}
                                                defaultValue={field.value}
                                                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                                                >
                                                {q.o.map(option => (
                                                     <FormItem key={option} className="flex items-center space-x-3 space-y-0">
                                                        <FormControl>
                                                            <RadioGroupItem value={option} />
                                                        </FormControl>
                                                        <FormLabel className="font-normal text-sm">{option}</FormLabel>
                                                    </FormItem>
                                                ))}
                                                </RadioGroup>
                                            </FormControl>
                                            <FormMessage />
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

### File: `src/components/study-materials/suggestion-form.tsx`

```tsx
"use client";

import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Sparkles, ExternalLink, RefreshCw } from 'lucide-react';
import { getStudySuggestions } from '@/app/actions';
import type { StudyMaterialSuggestionsOutput } from '@/ai/flows/ai-study-material-suggestions';
import { useToast } from '@/hooks/use-toast';
import { subjects, gradeLevels, learningStyles } from '@/lib/data';

const formSchema = z.object({
  subject: z.string().min(1, 'Please select a subject.'),
  gradeLevel: z.string().min(1, 'Please select a grade level.'),
  learningStyle: z.string().min(1, 'Please select a learning style.'),
});

type FormData = z.infer<typeof formSchema>;

export function SuggestionForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<StudyMaterialSuggestionsOutput | null>(null);
  const { toast } = useToast();

  const methods = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const processForm = async (data: FormData) => {
    setIsLoading(true);
    setResults(null);
    const response = await getStudySuggestions(data);
    setIsLoading(false);

    if (response.success && response.data) {
      setResults(response.data);
    } else {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: response.error || "Could not fetch suggestions. Please try again.",
      });
    }
  };
  
  const resetForm = () => {
    setResults(null);
    methods.reset();
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(processForm)}>
        {!results && (
        <CardContent className="p-6 grid gap-6 md:grid-cols-3">
          <FormField
            control={methods.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Subject</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger><SelectValue placeholder="Select a subject" /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {subjects.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={methods.control}
            name="gradeLevel"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Grade Level</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger><SelectValue placeholder="Select a grade level" /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {gradeLevels.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={methods.control}
            name="learningStyle"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Learning Style</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger><SelectValue placeholder="Select a learning style" /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {learningStyles.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </CardContent>
        )}

        {isLoading && (
            <div className="flex flex-col items-center justify-center p-12 gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-lg text-muted-foreground">Finding the best materials for you...</p>
            </div>
        )}

        {results && (
            <div className="p-6">
                 <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold flex items-center justify-center gap-2">
                        <Sparkles className="h-6 w-6 text-primary" />
                        Suggested Study Materials
                    </h3>
                </div>
                <motion.div 
                    className="grid gap-4 md:grid-cols-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, transition: { staggerChildren: 0.1 } }}
                >
                    {results.suggestedMaterials.map((material, index) => (
                        <motion.div key={index} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                            <Card className="shadow-sm h-full hover:shadow-md transition-shadow">
                                <CardHeader>
                                    <CardTitle className="text-lg flex justify-between items-start">
                                        {material.title}
                                        {material.url && (
                                            <Button variant="ghost" size="icon" asChild>
                                                <Link href={material.url} target="_blank">
                                                    <ExternalLink className="h-4 w-4 text-muted-foreground" />
                                                </Link>
                                            </Button>
                                        )}
                                    </CardTitle>
                                    <CardDescription className="capitalize font-medium text-primary">{material.type}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">{material.description}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        )}

        <CardFooter className="flex justify-end pt-6">
            {results ? (
                 <Button type="button" variant="outline" onClick={resetForm}>
                    <RefreshCw /> Search Again
                 </Button>
            ) : (
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? <Loader2 className="animate-spin" /> : <Sparkles />}
                    Get Suggestions
                </Button>
            )}
        </CardFooter>
      </form>
    </FormProvider>
  );
}
```

---

### File: `src/hooks/use-mobile.tsx`

```tsx
import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}
```

---

### File: `src/hooks/use-toast.ts`

```ts
"use client"

// Inspired by react-hot-toast library
import * as React from "react"

import type {
  ToastActionElement,
  ToastProps,
} from "@/components/ui/toast"

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000000

type ToasterToast = ToastProps & {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: ToastActionElement
}

const actionTypes = {
  ADD_TOAST: "ADD_TOAST",
  UPDATE_TOAST: "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST: "REMOVE_TOAST",
} as const

let count = 0

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString()
}

type ActionType = typeof actionTypes

type Action =
  | {
      type: ActionType["ADD_TOAST"]
      toast: ToasterToast
    }
  | {
      type: ActionType["UPDATE_TOAST"]
      toast: Partial<ToasterToast>
    }
  | {
      type: ActionType["DISMISS_TOAST"]
      toastId?: ToasterToast["id"]
    }
  | {
      type: ActionType["REMOVE_TOAST"]
      toastId?: ToasterToast["id"]
    }

interface State {
  toasts: ToasterToast[]
}

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>()

const addToRemoveQueue = (toastId: string) => {
  if (toastTimeouts.has(toastId)) {
    return
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId)
    dispatch({
      type: "REMOVE_TOAST",
      toastId: toastId,
    })
  }, TOAST_REMOVE_DELAY)

  toastTimeouts.set(toastId, timeout)
}

export const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      }

    case "UPDATE_TOAST":
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.toast.id ? { ...t, ...action.toast } : t
        ),
      }

    case "DISMISS_TOAST": {
      const { toastId } = action

      // ! Side effects ! - This could be extracted into a dismissToast() action,
      // but I'll keep it here for simplicity
      if (toastId) {
        addToRemoveQueue(toastId)
      } else {
        state.toasts.forEach((toast) => {
          addToRemoveQueue(toast.id)
        })
      }

      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === toastId || toastId === undefined
            ? {
                ...t,
                open: false,
              }
            : t
        ),
      }
    }
    case "REMOVE_TOAST":
      if (action.toastId === undefined) {
        return {
          ...state,
          toasts: [],
        }
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      }
  }
}

const listeners: Array<(state: State) => void> = []

let memoryState: State = { toasts: [] }

function dispatch(action: Action) {
  memoryState = reducer(memoryState, action)
  listeners.forEach((listener) => {
    listener(memoryState)
  })
}

type Toast = Omit<ToasterToast, "id">

function toast({ ...props }: Toast) {
  const id = genId()

  const update = (props: ToasterToast) =>
    dispatch({
      type: "UPDATE_TOAST",
      toast: { ...props, id },
    })
  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id })

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss()
      },
    },
  })

  return {
    id: id,
    dismiss,
    update,
  }
}

function useToast() {
  const [state, setState] = React.useState<State>(memoryState)

  React.useEffect(() => {
    listeners.push(setState)
    return () => {
      const index = listeners.indexOf(setState)
      if (index > -1) {
        listeners.splice(index, 1)
      }
    }
  }, [state])

  return {
    ...state,
    toast,
    dismiss: (toastId?: string) => dispatch({ type: "DISMISS_TOAST", toastId }),
  }
}

export { useToast, toast }
```

---

### File: `src/lib/data.ts`

```ts
import { GraduationCap, Briefcase, Building, FileText, FlaskConical, Landmark, DollarSign, Brain, Palette, Calculator, BookOpen, Microscope, BookCopy, HeartPulse, Gavel, Paintbrush, Hotel } from "lucide-react";
import type { LucideIcon } from 'lucide-react';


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

export const studyBuddies = [
  {
    id: 1,
    name: "Rohan Gupta",
    location: "New Delhi, Delhi",
    grade: "12th Grade",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    bio: "Aspiring engineer, loves solving complex problems. Looking for a study partner to crack the competitive exams. Let's learn and grow together!",
    image: "https://picsum.photos/200/200?random=21",
    "data-ai-hint": "indian student male"
  },
  {
    id: 2,
    name: "Aisha Khan",
    location: "Mumbai, Maharashtra",
    grade: "Undergraduate - B.Com",
    subjects: ["Accountancy", "Economics", "Business Studies"],
    bio: "Future finance whiz! I enjoy discussing economic theories and analyzing company accounts. Let's team up for group studies and case discussions.",
    image: "https://picsum.photos/200/200?random=22",
    "data-ai-hint": "indian student female"
  },
  {
    id: 3,
    name: "Siddharth Menon",
    location: "Chennai, Tamil Nadu",
    grade: "12th Grade",
    subjects: ["Biology", "Chemistry"],
    bio: "Passionate about medicine and biology. I make detailed notes and love to teach concepts to others to strengthen my own understanding.",
    image: "https://picsum.photos/200/200?random=23",
    "data-ai-hint": "student with books"
  },
  {
    id: 4,
    name: "Ishita Patel",
    location: "Ahmedabad, Gujarat",
    grade: "11th Grade",
    subjects: ["History", "Political Science", "Geography"],
    bio: "Humanities enthusiast who loves debates and discussions. Looking for someone to explore historical events and political systems with.",
    image: "https://picsum.photos/200/200?random=24",
    "data-ai-hint": "female student smiling"
  },
  {
    id: 5,
    name: "Karan Singh",
    location: "Kolkata, West Bengal",
    grade: "Undergraduate - B.A. English",
    subjects: ["English Literature", "History"],
    bio: "A bookworm who enjoys analyzing literature. Looking for a buddy to discuss classic novels and historical contexts. Coffee and books are a perfect combo!",
    image: "https://picsum.photos/200/200?random=25",
    "data-ai-hint": "male student library"
  },
  {
    id: 6,
    name: "Neha Sharma",
    location: "New Delhi, Delhi",
    grade: "12th Grade",
    subjects: ["Mathematics", "Physics"],
    bio: "Mathlete and physics geek. I believe in practice and solving as many problems as possible. Need a partner for late-night study sessions.",
    image: "https://picsum.photos/200/200?random=26",
    "data-ai-hint": "student studying"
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
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';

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
    return docSnap.data();
  } else {
    return null;
  }
}

// Function to save a generated roadmap for a user
export async function saveUserRoadmap(userId: string, goal: string, data: any) {
    if (!userId) {
        throw new Error('User is not authenticated.');
    }
    const roadmapDocRef = doc(db, 'users', userId, 'roadmaps', goal);
    await setDoc(roadmapDocRef, { ...data, goal, createdAt: serverTimestamp() }, { merge: true });
}

// Function to get a specific roadmap for a user
export async function getUserRoadmap(userId: string, goal: string) {
    if (!userId) {
        throw new Error('User is not authenticated.');
    }
    const roadmapDocRef = doc(db, 'users', userId, 'roadmaps', goal);
    const docSnap = await getDoc(roadmapDocRef);

    if (docSnap.exists()) {
        return docSnap.data();
    } else {
        return null;
    }
}
```

---

### File: `tailwind.config.ts`

```ts
import type {Config} from 'tailwindcss';
const { fontFamily } = require("tailwindcss/defaultTheme")

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary-hsl))',
          foreground: 'hsl(var(--primary-foreground-hsl))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        shimmer: {
          '0%, 100%': { transform: 'translateX(-100%)' },
          '50%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'shimmer': 'shimmer 2.5s infinite linear',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
```

---

### File: `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

---

### File: `src/components/ui/accordion.tsx`

```tsx
"use client"

import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

const Accordion = AccordionPrimitive.Root

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn("border-b", className)}
    {...props}
  />
))
AccordionItem.displayName = "AccordionItem"

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
))
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn("pb-4 pt-0", className)}>{children}</div>
  </AccordionPrimitive.Content>
))

AccordionContent.displayName = AccordionPrimitive.Content.displayName

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
```

---

### File: `src/components/ui/alert-dialog.tsx`

```tsx
"use client"

import * as React from "react"
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

const AlertDialog = AlertDialogPrimitive.Root

const AlertDialogTrigger = AlertDialogPrimitive.Trigger

const AlertDialogPortal = AlertDialogPrimitive.Portal

const AlertDialogOverlay = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Overlay
    className={cn(
      "fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    {...props}
    ref={ref}
  />
))
AlertDialogOverlay.displayName = AlertDialogPrimitive.Overlay.displayName

const AlertDialogContent = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content>
>(({ className, ...props }, ref) => (
  <AlertDialogPortal>
    <AlertDialogOverlay />
    <AlertDialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className
      )}
      {...props}
    />
  </AlertDialogPortal>
))
AlertDialogContent.displayName = AlertDialogPrimitive.Content.displayName

const AlertDialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-2 text-center sm:text-left",
      className
    )}
    {...props}
  />
)
AlertDialogHeader.displayName = "AlertDialogHeader"

const AlertDialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className
    )}
    {...props}
  />
)
AlertDialogFooter.displayName = "AlertDialogFooter"

const AlertDialogTitle = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Title
    ref={ref}
    className={cn("text-lg font-semibold", className)}
    {...props}
  />
))
AlertDialogTitle.displayName = AlertDialogPrimitive.Title.displayName

const AlertDialogDescription = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
AlertDialogDescription.displayName =
  AlertDialogPrimitive.Description.displayName

const AlertDialogAction = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Action>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Action>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Action
    ref={ref}
    className={cn(buttonVariants(), className)}
    {...props}
  />
))
AlertDialogAction.displayName = AlertDialogPrimitive.Action.displayName

const AlertDialogCancel = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Cancel>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Cancel>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Cancel
    ref={ref}
    className={cn(
      buttonVariants({ variant: "outline" }),
      "mt-2 sm:mt-0",
      className
    )}
    {...props}
  />
))
AlertDialogCancel.displayName = AlertDialogPrimitive.Cancel.displayName

export {
  AlertDialog,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
}
```

---

### File: `src/components/ui/alert.tsx`

```tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const alertVariants = cva(
  "relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground",
        destructive:
          "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant, ...props }, ref) => (
  <div
    ref={ref}
    role="alert"
    className={cn(alertVariants({ variant }), className)}
    {...props}
  />
))
Alert.displayName = "Alert"

const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn("mb-1 font-medium leading-none tracking-tight", className)}
    {...props}
  />
))
AlertTitle.displayName = "AlertTitle"

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm [&_p]:leading-relaxed", className)}
    {...props}
  />
))
AlertDescription.displayName = "AlertDescription"

export { Alert, AlertTitle, AlertDescription }
```

---

### File: `src/components/ui/avatar.tsx`

```tsx
"use client"

import * as React from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar"

import { cn } from "@/lib/utils"

const Avatar = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Root
    ref={ref}
    className={cn(
      "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
      className
    )}
    {...props}
  />
))
Avatar.displayName = AvatarPrimitive.Root.displayName

const AvatarImage = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Image>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image
    ref={ref}
    className={cn("aspect-square h-full w-full", className)}
    {...props}
  />
))
AvatarImage.displayName = AvatarPrimitive.Image.displayName

const AvatarFallback = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Fallback>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    className={cn(
      "flex h-full w-full items-center justify-center rounded-full bg-muted",
      className
    )}
    {...props}
  />
))
AvatarFallback.displayName = AvatarPrimitive.Fallback.displayName

export { Avatar, AvatarImage, AvatarFallback }
```

---

### File: `src/components/ui/badge.tsx`

```tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
```

---

### File: `src/components/ui/button.tsx`

```tsx
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
```

---

### File: `src/components/ui/calendar.tsx`

```tsx
"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker } from "react-day-picker"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
        month: "space-y-4",
        caption: "flex justify-center pt-1 relative items-center",
        caption_label: "text-sm font-medium",
        nav: "space-x-1 flex items-center",
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
        ),
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        table: "w-full border-collapse space-y-1",
        head_row: "flex",
        head_cell:
          "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
        row: "flex w-full mt-2",
        cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "h-9 w-9 p-0 font-normal aria-selected:opacity-100"
        ),
        day_range_end: "day-range-end",
        day_selected:
          "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
        day_today: "bg-accent text-accent-foreground",
        day_outside:
          "day-outside text-muted-foreground aria-selected:bg-accent/50 aria-selected:text-muted-foreground",
        day_disabled: "text-muted-foreground opacity-50",
        day_range_middle:
          "aria-selected:bg-accent aria-selected:text-accent-foreground",
        day_hidden: "invisible",
        ...classNames,
      }}
      components={{
        IconLeft: ({ className, ...props }) => (
          <ChevronLeft className={cn("h-4 w-4", className)} {...props} />
        ),
        IconRight: ({ className, ...props }) => (
          <ChevronRight className={cn("h-4 w-4", className)} {...props} />
        ),
      }}
      {...props}
    />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
```

---

### File: `src/components/ui/card.tsx`

```tsx
import * as React from "react"

import { cn } from "@/lib/utils"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border bg-card text-card-foreground shadow-sm",
      className
    )}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-2xl font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
```

---

### File: `src/components/ui/carousel.tsx`

```tsx
"use client"

import * as React from "react"
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselOptions = UseCarouselParameters[0]
type CarouselPlugin = UseCarouselParameters[1]

type CarouselProps = {
  opts?: CarouselOptions
  plugins?: CarouselPlugin
  orientation?: "horizontal" | "vertical"
  setApi?: (api: CarouselApi) => void
}

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]
  api: ReturnType<typeof useEmblaCarousel>[1]
  scrollPrev: () => void
  scrollNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
} & CarouselProps

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />")
  }

  return context
}

const Carousel = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & CarouselProps
>(
  (
    {
      orientation = "horizontal",
      opts,
      setApi,
      plugins,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const [carouselRef, api] = useEmblaCarousel(
      {
        ...opts,
        axis: orientation === "horizontal" ? "x" : "y",
      },
      plugins
    )
    const [canScrollPrev, setCanScrollPrev] = React.useState(false)
    const [canScrollNext, setCanScrollNext] = React.useState(false)

    const onSelect = React.useCallback((api: CarouselApi) => {
      if (!api) {
        return
      }

      setCanScrollPrev(api.canScrollPrev())
      setCanScrollNext(api.canScrollNext())
    }, [])

    const scrollPrev = React.useCallback(() => {
      api?.scrollPrev()
    }, [api])

    const scrollNext = React.useCallback(() => {
      api?.scrollNext()
    }, [api])

    const handleKeyDown = React.useCallback(
      (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault()
          scrollPrev()
        } else if (event.key === "ArrowRight") {
          event.preventDefault()
          scrollNext()
        }
      },
      [scrollPrev, scrollNext]
    )

    React.useEffect(() => {
      if (!api || !setApi) {
        return
      }

      setApi(api)
    }, [api, setApi])

    React.useEffect(() => {
      if (!api) {
        return
      }

      onSelect(api)
      api.on("reInit", onSelect)
      api.on("select", onSelect)

      return () => {
        api?.off("select", onSelect)
      }
    }, [api, onSelect])

    return (
      <CarouselContext.Provider
        value={{
          carouselRef,
          api: api,
          opts,
          orientation:
            orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
          scrollPrev,
          scrollNext,
          canScrollPrev,
          canScrollNext,
        }}
      >
        <div
          ref={ref}
          onKeyDownCapture={handleKeyDown}
          className={cn("relative", className)}
          role="region"
          aria-roledescription="carousel"
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    )
  }
)
Carousel.displayName = "Carousel"

const CarouselContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { carouselRef, orientation } = useCarousel()

  return (
    <div ref={carouselRef} className="overflow-hidden">
      <div
        ref={ref}
        className={cn(
          "flex",
          orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
          className
        )}
        {...props}
      />
    </div>
  )
})
CarouselContent.displayName = "CarouselContent"

const CarouselItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { orientation } = useCarousel()

  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="slide"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "pl-4" : "pt-4",
        className
      )}
      {...props}
    />
  )
})
CarouselItem.displayName = "CarouselItem"

const CarouselPrevious = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, variant = "outline", size = "icon", ...props }, ref) => {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()

  return (
    <Button
      ref={ref}
      variant={variant}
      size={size}
      className={cn(
        "absolute  h-8 w-8 rounded-full",
        orientation === "horizontal"
          ? "-left-12 top-1/2 -translate-y-1/2"
          : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      {...props}
    >
      <ArrowLeft className="h-4 w-4" />
      <span className="sr-only">Previous slide</span>
    </Button>
  )
})
CarouselPrevious.displayName = "CarouselPrevious"

const CarouselNext = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, variant = "outline", size = "icon", ...props }, ref) => {
  const { orientation, scrollNext, canScrollNext } = useCarousel()

  return (
    <Button
      ref={ref}
      variant={variant}
      size={size}
      className={cn(
        "absolute h-8 w-8 rounded-full",
        orientation === "horizontal"
          ? "-right-12 top-1/2 -translate-y-1/2"
          : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <ArrowRight className="h-4 w-4" />
      <span className="sr-only">Next slide</span>
    </Button>
  )
})
CarouselNext.displayName = "CarouselNext"

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
}
```

---

### File: `src/components/ui/chart.tsx`

```tsx
"use client"

import * as React from "react"
import * as RechartsPrimitive from "recharts"

import { cn } from "@/lib/utils"

// Format: { THEME_NAME: CSS_SELECTOR }
const THEMES = { light: "", dark: ".dark" } as const

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactNode
    icon?: React.ComponentType
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<keyof typeof THEMES, string> }
  )
}

type ChartContextProps = {
  config: ChartConfig
}

const ChartContext = React.createContext<ChartContextProps | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)

  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />")
  }

  return context
}

const ChartContainer = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    config: ChartConfig
    children: React.ComponentProps<
      typeof RechartsPrimitive.ResponsiveContainer
    >["children"]
  }
>(({ id, className, children, config, ...props }, ref) => {
  const uniqueId = React.useId()
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        ref={ref}
        className={cn(
          "flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-none [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-sector]:outline-none [&_.recharts-surface]:outline-none",
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
})
ChartContainer.displayName = "Chart"

const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  const colorConfig = Object.entries(config).filter(
    ([, config]) => config.theme || config.color
  )

  if (!colorConfig.length) {
    return null
  }

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(
            ([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
  .map(([key, itemConfig]) => {
    const color =
      itemConfig.theme?.[theme as keyof typeof itemConfig.theme] ||
      itemConfig.color
    return color ? `  --color-${key}: ${color};` : null
  })
  .join("\n")}
}
`
          )
          .join("\n"),
      }}
    />
  )
}

const ChartTooltip = RechartsPrimitive.Tooltip

const ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof RechartsPrimitive.Tooltip> &
    React.ComponentProps<"div"> & {
      hideLabel?: boolean
      hideIndicator?: boolean
      indicator?: "line" | "dot" | "dashed"
      nameKey?: string
      labelKey?: string
    }
>(
  (
    {
      active,
      payload,
      className,
      indicator = "dot",
      hideLabel = false,
      hideIndicator = false,
      label,
      labelFormatter,
      labelClassName,
      formatter,
      color,
      nameKey,
      labelKey,
    },
    ref
  ) => {
    const { config } = useChart()

    const tooltipLabel = React.useMemo(() => {
      if (hideLabel || !payload?.length) {
        return null
      }

      const [item] = payload
      const key = `${labelKey || item.dataKey || item.name || "value"}`
      const itemConfig = getPayloadConfigFromPayload(config, item, key)
      const value =
        !labelKey && typeof label === "string"
          ? config[label as keyof typeof config]?.label || label
          : itemConfig?.label

      if (labelFormatter) {
        return (
          <div className={cn("font-medium", labelClassName)}>
            {labelFormatter(value, payload)}
          </div>
        )
      }

      if (!value) {
        return null
      }

      return <div className={cn("font-medium", labelClassName)}>{value}</div>
    }, [
      label,
      labelFormatter,
      payload,
      hideLabel,
      labelClassName,
      config,
      labelKey,
    ])

    if (!active || !payload?.length) {
      return null
    }

    const nestLabel = payload.length === 1 && indicator !== "dot"

    return (
      <div
        ref={ref}
        className={cn(
          "grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl",
          className
        )}
      >
        {!nestLabel ? tooltipLabel : null}
        <div className="grid gap-1.5">
          {payload.map((item, index) => {
            const key = `${nameKey || item.name || item.dataKey || "value"}`
            const itemConfig = getPayloadConfigFromPayload(config, item, key)
            const indicatorColor = color || item.payload.fill || item.color

            return (
              <div
                key={item.dataKey}
                className={cn(
                  "flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground",
                  indicator === "dot" && "items-center"
                )}
              >
                {formatter && item?.value !== undefined && item.name ? (
                  formatter(item.value, item.name, item, index, item.payload)
                ) : (
                  <>
                    {itemConfig?.icon ? (
                      <itemConfig.icon />
                    ) : (
                      !hideIndicator && (
                        <div
                          className={cn(
                            "shrink-0 rounded-[2px] border-[--color-border] bg-[--color-bg]",
                            {
                              "h-2.5 w-2.5": indicator === "dot",
                              "w-1": indicator === "line",
                              "w-0 border-[1.5px] border-dashed bg-transparent":
                                indicator === "dashed",
                              "my-0.5": nestLabel && indicator === "dashed",
                            }
                          )}
                          style={
                            {
                              "--color-bg": indicatorColor,
                              "--color-border": indicatorColor,
                            } as React.CSSProperties
                          }
                        />
                      )
                    )}
                    <div
                      className={cn(
                        "flex flex-1 justify-between leading-none",
                        nestLabel ? "items-end" : "items-center"
                      )}
                    >
                      <div className="grid gap-1.5">
                        {nestLabel ? tooltipLabel : null}
                        <span className="text-muted-foreground">
                          {itemConfig?.label || item.name}
                        </span>
                      </div>
                      {item.value && (
                        <span className="font-mono font-medium tabular-nums text-foreground">
                          {item.value.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>
    )
  }
)
ChartTooltipContent.displayName = "ChartTooltip"

const ChartLegend = RechartsPrimitive.Legend

const ChartLegendContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> &
    Pick<RechartsPrimitive.LegendProps, "payload" | "verticalAlign"> & {
      hideIcon?: boolean
      nameKey?: string
    }
>(
  (
    { className, hideIcon = false, payload, verticalAlign = "bottom", nameKey },
    ref
  ) => {
    const { config } = useChart()

    if (!payload?.length) {
      return null
    }

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center justify-center gap-4",
          verticalAlign === "top" ? "pb-3" : "pt-3",
          className
        )}
      >
        {payload.map((item) => {
          const key = `${nameKey || item.dataKey || "value"}`
          const itemConfig = getPayloadConfigFromPayload(config, item, key)

          return (
            <div
              key={item.value}
              className={cn(
                "flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground"
              )}
            >
              {itemConfig?.icon && !hideIcon ? (
                <itemConfig.icon />
              ) : (
                <div
                  className="h-2 w-2 shrink-0 rounded-[2px]"
                  style={{
                    backgroundColor: item.color,
                  }}
                />
              )}
              {itemConfig?.label}
            </div>
          )
        })}
      </div>
    )
  }
)
ChartLegendContent.displayName = "ChartLegend"

// Helper to extract item config from a payload.
function getPayloadConfigFromPayload(
  config: ChartConfig,
  payload: unknown,
  key: string
) {
  if (typeof payload !== "object" || payload === null) {
    return undefined
  }

  const payloadPayload =
    "payload" in payload &&
    typeof payload.payload === "object" &&
    payload.payload !== null
      ? payload.payload
      : undefined

  let configLabelKey: string = key

  if (
    key in payload &&
    typeof payload[key as keyof typeof payload] === "string"
  ) {
    configLabelKey = payload[key as keyof typeof payload] as string
  } else if (
    payloadPayload &&
    key in payloadPayload &&
    typeof payloadPayload[key as keyof typeof payloadPayload] === "string"
  ) {
    configLabelKey = payloadPayload[
      key as keyof typeof payloadPayload
    ] as string
  }

  return configLabelKey in config
    ? config[configLabelKey]
    : config[key as keyof typeof config]
}

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
}
```

---

### File: `src/components/ui/checkbox.tsx`

```tsx
"use client"

import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      "peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
      className
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator
      className={cn("flex items-center justify-center text-current")}
    >
      <Check className="h-4 w-4" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
))
Checkbox.displayName = CheckboxPrimitive.Root.displayName

export { Checkbox }
```

---

### File: `src/components/ui/collapsible.tsx`

```tsx
"use client"

import * as CollapsiblePrimitive from "@radix-ui/react-collapsible"

const Collapsible = CollapsiblePrimitive.Root

const CollapsibleTrigger = CollapsiblePrimitive.CollapsibleTrigger

const CollapsibleContent = CollapsiblePrimitive.CollapsibleContent

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
```

---

### File: `src/components/ui/dialog.tsx`

```tsx
"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

const Dialog = DialogPrimitive.Root

const DialogTrigger = DialogPrimitive.Trigger

const DialogPortal = DialogPrimitive.Portal

const DialogClose = DialogPrimitive.Close

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    {...props}
  />
))
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className
      )}
      {...props}
    >
      {children}
      <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
))
DialogContent.displayName = DialogPrimitive.Content.displayName

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      className
    )}
    {...props}
  />
)
DialogHeader.displayName = "DialogHeader"

const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className
    )}
    {...props}
  />
)
DialogFooter.displayName = "DialogFooter"

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "text-lg font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
))
DialogTitle.displayName = DialogPrimitive.Title.displayName

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
DialogDescription.displayName = DialogPrimitive.Description.displayName

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
}
```

---

### File: `src/components/ui/dropdown-menu.tsx`

```tsx
"use client"

import * as React from "react"
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu"
import { Check, ChevronRight, Circle } from "lucide-react"

import { cn } from "@/lib/utils"

const DropdownMenu = DropdownMenuPrimitive.Root

const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger

const DropdownMenuGroup = DropdownMenuPrimitive.Group

const DropdownMenuPortal = DropdownMenuPrimitive.Portal

const DropdownMenuSub = DropdownMenuPrimitive.Sub

const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup

const DropdownMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> & {
    inset?: boolean
  }
>(({ className, inset, children, ...props }, ref) => (
  <DropdownMenuPrimitive.SubTrigger
    ref={ref}
    className={cn(
      "flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
      inset && "pl-8",
      className
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto" />
  </DropdownMenuPrimitive.SubTrigger>
))
DropdownMenuSubTrigger.displayName =
  DropdownMenuPrimitive.SubTrigger.displayName

const DropdownMenuSubContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.SubContent
    ref={ref}
    className={cn(
      "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className
    )}
    {...props}
  />
))
DropdownMenuSubContent.displayName =
  DropdownMenuPrimitive.SubContent.displayName

const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )}
      {...props}
    />
  </DropdownMenuPrimitive.Portal>
))
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName

const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
      inset && "pl-8",
      className
    )}
    {...props}
  />
))
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName

const DropdownMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <DropdownMenuPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    )}
    checked={checked}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.CheckboxItem>
))
DropdownMenuCheckboxItem.displayName =
  DropdownMenuPrimitive.CheckboxItem.displayName

const DropdownMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <DropdownMenuPrimitive.RadioItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <Circle className="h-2 w-2 fill-current" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.RadioItem>
))
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName

const DropdownMenuLabel = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Label
    ref={ref}
    className={cn(
      "px-2 py-1.5 text-sm font-semibold",
      inset && "pl-8",
      className
    )}
    {...props}
  />
))
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName

const DropdownMenuSeparator = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator
    ref={ref}
    className={cn("-mx-1 my-1 h-px bg-muted", className)}
    {...props}
  />
))
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName

const DropdownMenuShortcut = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span
      className={cn("ml-auto text-xs tracking-widest opacity-60", className)}
      {...props}
    />
  )
}
DropdownMenuShortcut.displayName = "DropdownMenuShortcut"

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
}
```

---

### File: `src/components/ui/empty-state.tsx`

```tsx
import { cn } from "@/lib/utils";
import { LucideIcon, SearchX } from "lucide-react";

interface EmptyStateProps {
    icon?: LucideIcon;
    title?: string;
    description?: string;
    className?: string;
}

export function EmptyState({ 
    icon: Icon = SearchX, 
    title = "No Results Found", 
    description = "Your search did not return any results. Please try a different query.",
    className 
}: EmptyStateProps) {
  return (
    <div className={cn("col-span-full flex flex-col items-center justify-center py-16 px-4 text-center", className)}>
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-6">
            <Icon className="h-10 w-10 text-primary" />
        </div>
      <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
      <p className="mt-2 text-lg text-muted-foreground">{description}</p>
    </div>
  );
}
```

---

### File: `src/components/ui/form.tsx`

```tsx
"use client"

import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { Slot } from "@radix-ui/react-slot"
import {
  Controller,
  FormProvider,
  useFormContext,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

const Form = FormProvider

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = {
  name: TName
}

const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue
)

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  )
}

const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext)
  const itemContext = React.useContext(FormItemContext)
  const { getFieldState, formState } = useFormContext()

  const fieldState = getFieldState(fieldContext.name, formState)

  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>")
  }

  const { id } = itemContext

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  }
}

type FormItemContextValue = {
  id: string
}

const FormItemContext = React.createContext<FormItemContextValue>(
  {} as FormItemContextValue
)

const FormItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const id = React.useId()

  return (
    <FormItemContext.Provider value={{ id }}>
      <div ref={ref} className={cn("space-y-2", className)} {...props} />
    </FormItemContext.Provider>
  )
})
FormItem.displayName = "FormItem"

const FormLabel = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => {
  const { error, formItemId } = useFormField()

  return (
    <Label
      ref={ref}
      className={cn(error && "text-destructive", className)}
      htmlFor={formItemId}
      {...props}
    />
  )
})
FormLabel.displayName = "FormLabel"

const FormControl = React.forwardRef<
  React.ElementRef<typeof Slot>,
  React.ComponentPropsWithoutRef<typeof Slot>
>(({ ...props }, ref) => {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField()

  return (
    <Slot
      ref={ref}
      id={formItemId}
      aria-describedby={
        !error
          ? `${formDescriptionId}`
          : `${formDescriptionId} ${formMessageId}`
      }
      aria-invalid={!!error}
      {...props}
    />
  )
})
FormControl.displayName = "FormControl"

const FormDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  const { formDescriptionId } = useFormField()

  return (
    <p
      ref={ref}
      id={formDescriptionId}
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
})
FormDescription.displayName = "FormDescription"

const FormMessage = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => {
  const { error, formMessageId } = useFormField()
  const body = error ? String(error?.message ?? "") : children

  if (!body) {
    return null
  }

  return (
    <p
      ref={ref}
      id={formMessageId}
      className={cn("text-sm font-medium text-destructive", className)}
      {...props}
    >
      {body}
    </p>
  )
})
FormMessage.displayName = "FormMessage"

export {
  useFormField,
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
}
```

---

### File: `src/components/ui/input.tsx`

```tsx
import * as React from "react"

import { cn } from "@/lib/utils"

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
```

---

### File: `src/components/ui/label.tsx`

```tsx
"use client"

import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const labelVariants = cva(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
)

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> &
    VariantProps<typeof labelVariants>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(labelVariants(), className)}
    {...props}
  />
))
Label.displayName = LabelPrimitive.Root.displayName

export { Label }
```

---

### File: `src/components/ui/logo.tsx`

```tsx
import { cn } from "@/lib/utils";
import { GraduationCap } from "lucide-react";

export function Logo({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex items-center justify-center gap-2", className)} {...props}>
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md">
        <GraduationCap className="h-6 w-6" />
      </div>
      <span className="text-xl font-bold tracking-tight text-foreground">Guidify</span>
    </div>
  );
}
```

---

### File: `src/components/ui/menubar.tsx`

```tsx
"use client"

import * as React from "react"
import * as MenubarPrimitive from "@radix-ui/react-menubar"
import { Check, ChevronRight, Circle } from "lucide-react"

import { cn } from "@/lib/utils"

function MenubarMenu({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Menu>) {
  return <MenubarPrimitive.Menu {...props} />
}

function MenubarGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Group>) {
  return <MenubarPrimitive.Group {...props} />
}

function MenubarPortal({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Portal>) {
  return <MenubarPrimitive.Portal {...props} />
}

function MenubarRadioGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioGroup>) {
  return <MenubarPrimitive.RadioGroup {...props} />
}

function MenubarSub({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Sub>) {
  return <MenubarPrimitive.Sub data-slot="menubar-sub" {...props} />
}

const Menubar = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Root>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Root
    ref={ref}
    className={cn(
      "flex h-10 items-center space-x-1 rounded-md border bg-background p-1",
      className
    )}
    {...props}
  />
))
Menubar.displayName = MenubarPrimitive.Root.displayName

const MenubarTrigger = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Trigger
    ref={ref}
    className={cn(
      "flex cursor-default select-none items-center rounded-sm px-3 py-1.5 text-sm font-medium outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
      className
    )}
    {...props}
  />
))
MenubarTrigger.displayName = MenubarPrimitive.Trigger.displayName

const MenubarSubTrigger = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.SubTrigger> & {
    inset?: boolean
  }
>(({ className, inset, children, ...props }, ref) => (
  <MenubarPrimitive.SubTrigger
    ref={ref}
    className={cn(
      "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
      inset && "pl-8",
      className
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto h-4 w-4" />
  </MenubarPrimitive.SubTrigger>
))
MenubarSubTrigger.displayName = MenubarPrimitive.SubTrigger.displayName

const MenubarSubContent = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.SubContent
    ref={ref}
    className={cn(
      "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className
    )}
    {...props}
  />
))
MenubarSubContent.displayName = MenubarPrimitive.SubContent.displayName

const MenubarContent = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Content>
>(
  (
    { className, align = "start", alignOffset = -4, sideOffset = 8, ...props },
    ref
  ) => (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.Content
        ref={ref}
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        className={cn(
          "z-50 min-w-[12rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          className
        )}
        {...props}
      />
    </MenubarPrimitive.Portal>
  )
)
MenubarContent.displayName = MenubarPrimitive.Content.displayName

const MenubarItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Item> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => (
  <MenubarPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      inset && "pl-8",
      className
    )}
    {...props}
  />
))
MenubarItem.displayName = MenubarPrimitive.Item.displayName

const MenubarCheckboxItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <MenubarPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    )}
    checked={checked}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <MenubarPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </MenubarPrimitive.ItemIndicator>
    </span>
    {children}
  </MenubarPrimitive.CheckboxItem>
))
MenubarCheckboxItem.displayName = MenubarPrimitive.CheckboxItem.displayName

const MenubarRadioItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <MenubarPrimitive.RadioItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <MenubarPrimitive.ItemIndicator>
        <Circle className="h-2 w-2 fill-current" />
      </MenubarPrimitive.ItemIndicator>
    </span>
    {children}
  </MenubarPrimitive.RadioItem>
))
MenubarRadioItem.displayName = MenubarPrimitive.RadioItem.displayName

const MenubarLabel = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Label> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => (
  <MenubarPrimitive.Label
    ref={ref}
    className={cn(
      "px-2 py-1.5 text-sm font-semibold",
      inset && "pl-8",
      className
    )}
    {...props}
  />
))
MenubarLabel.displayName = MenubarPrimitive.Label.displayName

const MenubarSeparator = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Separator
    ref={ref}
    className={cn("-mx-1 my-1 h-px bg-muted", className)}
    {...props}
  />
))
MenubarSeparator.displayName = MenubarPrimitive.Separator.displayName

const MenubarShortcut = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}
MenubarShortcut.displayname = "MenubarShortcut"

export {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarLabel,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarPortal,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarGroup,
  MenubarSub,
  MenubarShortcut,
}
```

---

### File: `src/components/ui/popover.tsx`

```tsx
"use client"

import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"

import { cn } from "@/lib/utils"

const Popover = PopoverPrimitive.Root

const PopoverTrigger = PopoverPrimitive.Trigger

const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({ className, align = "center", sideOffset = 4, ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(
        "z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )}
      {...props}
    />
  </PopoverPrimitive.Portal>
))
PopoverContent.displayName = PopoverPrimitive.Content.displayName

export { Popover, PopoverTrigger, PopoverContent }
```

---

### File: `src/components/ui/progress.tsx`

```tsx
"use client"

import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"

import { cn } from "@/lib/utils"

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(({ className, value, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn(
      "relative h-2 w-full overflow-hidden rounded-full bg-secondary",
      className
    )}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className="h-full w-full flex-1 bg-primary transition-all duration-500 ease-out"
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
))
Progress.displayName = ProgressPrimitive.Root.displayName

export { Progress }
```

---

### File: `src/components/ui/radio-group.tsx`

```tsx
"use client"

import * as React from "react"
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group"
import { Circle } from "lucide-react"

import { cn } from "@/lib/utils"

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ className, ...props }, ref) => {
  return (
    <RadioGroupPrimitive.Root
      className={cn("grid gap-2", className)}
      {...props}
      ref={ref}
    />
  )
})
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>
>(({ className, ...props }, ref) => {
  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      className={cn(
        "aspect-square h-4 w-4 rounded-full border border-primary text-primary ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
        <Circle className="h-2.5 w-2.5 fill-current text-current" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
})
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName

export { RadioGroup, RadioGroupItem }
```

---

### File: `src/components/ui/scroll-area.tsx`

```tsx
"use client"

import * as React from "react"
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area"

import { cn } from "@/lib/utils"

const ScrollArea = React.forwardRef<
  React.ElementRef<typeof ScrollAreaPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <ScrollAreaPrimitive.Root
    ref={ref}
    className={cn("relative overflow-hidden", className)}
    {...props}
  >
    <ScrollAreaPrimitive.Viewport className="h-full w-full rounded-[inherit]">
      {children}
    </ScrollAreaPrimitive.Viewport>
    <ScrollBar />
    <ScrollAreaPrimitive.Corner />
  </ScrollAreaPrimitive.Root>
))
ScrollArea.displayName = ScrollAreaPrimitive.Root.displayName

const ScrollBar = React.forwardRef<
  React.ElementRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>,
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>
>(({ className, orientation = "vertical", ...props }, ref) => (
  <ScrollAreaPrimitive.ScrollAreaScrollbar
    ref={ref}
    orientation={orientation}
    className={cn(
      "flex touch-none select-none transition-colors",
      orientation === "vertical" &&
        "h-full w-2.5 border-l border-l-transparent p-[1px]",
      orientation === "horizontal" &&
        "h-2.5 flex-col border-t border-t-transparent p-[1px]",
      className
    )}
    {...props}
  >
    <ScrollAreaPrimitive.ScrollAreaThumb className="relative flex-1 rounded-full bg-border" />
  </ScrollAreaPrimitive.ScrollAreaScrollbar>
))
ScrollBar.displayName = ScrollAreaPrimitive.ScrollAreaScrollbar.displayName

export { ScrollArea, ScrollBar }
```

---

### File: `src/components/ui/select.tsx`

```tsx
"use client"

import * as React from "react"
import * as SelectPrimitive from "@radix-ui/react-select"
import { Check, ChevronDown, ChevronUp } from "lucide-react"

import { cn } from "@/lib/utils"

const Select = SelectPrimitive.Root

const SelectGroup = SelectPrimitive.Group

const SelectValue = SelectPrimitive.Value

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      className
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <ChevronDown className="h-4 w-4 opacity-50" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
))
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName

const SelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn(
      "flex cursor-default items-center justify-center py-1",
      className
    )}
    {...props}
  >
    <ChevronUp className="h-4 w-4" />
  </SelectPrimitive.ScrollUpButton>
))
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName

const SelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn(
      "flex cursor-default items-center justify-center py-1",
      className
    )}
    {...props}
  >
    <ChevronDown className="h-4 w-4" />
  </SelectPrimitive.ScrollDownButton>
))
SelectScrollDownButton.displayName =
  SelectPrimitive.ScrollDownButton.displayName

const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        position === "popper" &&
          "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        className
      )}
      position={position}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.Viewport
        className={cn(
          "p-1",
          position === "popper" &&
            "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      <SelectScrollDownButton />
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
))
SelectContent.displayName = SelectPrimitive.Content.displayName

const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    className={cn("py-1.5 pl-8 pr-2 text-sm font-semibold", className)}
    {...props}
  />
))
SelectLabel.displayName = SelectPrimitive.Label.displayName

const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </SelectPrimitive.ItemIndicator>
    </span>

    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
))
SelectItem.displayName = SelectPrimitive.Item.displayName

const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cn("-mx-1 my-1 h-px bg-muted", className)}
    {...props}
  />
))
SelectSeparator.displayName = SelectPrimitive.Separator.displayName

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
}
```

---

### File: `src/components/ui/separator.tsx`

```tsx
"use client"

import * as React from "react"
import * as SeparatorPrimitive from "@radix-ui/react-separator"

import { cn } from "@/lib/utils"

const Separator = React.forwardRef<
  React.ElementRef<typeof SeparatorPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>
>(
  (
    { className, orientation = "horizontal", decorative = true, ...props },
    ref
  ) => (
    <SeparatorPrimitive.Root
      ref={ref}
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border",
        orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
        className
      )}
      {...props}
    />
  )
)
Separator.displayName = SeparatorPrimitive.Root.displayName

export { Separator }
```

---

### File: `src/components/ui/sheet.tsx`

```tsx
"use client"

import * as React from "react"
import * as SheetPrimitive from "@radix-ui/react-dialog"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

const Sheet = SheetPrimitive.Root

const SheetTrigger = SheetPrimitive.Trigger

const SheetClose = SheetPrimitive.Close

const SheetPortal = SheetPrimitive.Portal

const SheetOverlay = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Overlay
    className={cn(
      "fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    {...props}
    ref={ref}
  />
))
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName

const sheetVariants = cva(
  "fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
  {
    variants: {
      side: {
        top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
        bottom:
          "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
        left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
        right:
          "inset-y-0 right-0 h-full w-3/4  border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm",
      },
    },
    defaultVariants: {
      side: "right",
    },
  }
)

interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof SheetPrimitive.Content>,
    VariantProps<typeof sheetVariants> {}

const SheetContent = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Content>,
  SheetContentProps
>(({ side = "right", className, children, ...props }, ref) => (
  <SheetPortal>
    <SheetOverlay />
    <SheetPrimitive.Content
      ref={ref}
      className={cn(sheetVariants({ side }), className)}
      {...props}
    >
      {children}
      <SheetPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </SheetPrimitive.Close>
    </SheetPrimitive.Content>
  </SheetPortal>
))
SheetContent.displayName = SheetPrimitive.Content.displayName

const SheetHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-2 text-center sm:text-left",
      className
    )}
    {...props}
  />
)
SheetHeader.displayName = "SheetHeader"

const SheetFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className
    )}
    {...props}
  />
)
SheetFooter.displayName = "SheetFooter"

const SheetTitle = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Title>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Title
    ref={ref}
    className={cn("text-lg font-semibold text-foreground", className)}
    {...props}
  />
))
SheetTitle.displayName = SheetPrimitive.Title.displayName

const SheetDescription = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Description>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
SheetDescription.displayName = SheetPrimitive.Description.displayName

export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
```

---

### File: `src/components/ui/sidebar.tsx`

```tsx
"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { VariantProps, cva } from "class-variance-authority"
import { PanelLeft } from "lucide-react"

import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const SIDEBAR_COOKIE_NAME = "sidebar_state"
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = "16rem"
const SIDEBAR_WIDTH_MOBILE = "18rem"
const SIDEBAR_WIDTH_ICON = "3rem"
const SIDEBAR_KEYBOARD_SHORTCUT = "b"

type SidebarContext = {
  state: "expanded" | "collapsed"
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggleSidebar: () => void
}

const SidebarContext = React.createContext<SidebarContext | null>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.")
  }

  return context
}

const SidebarProvider = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    defaultOpen?: boolean
    open?: boolean
    onOpenChange?: (open: boolean) => void
  }
>(
  (
    {
      defaultOpen = true,
      open: openProp,
      onOpenChange: setOpenProp,
      className,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const isMobile = useIsMobile()
    const [openMobile, setOpenMobile] = React.useState(false)

    // This is the internal state of the sidebar.
    // We use openProp and setOpenProp for control from outside the component.
    const [_open, _setOpen] = React.useState(defaultOpen)
    const open = openProp ?? _open
    const setOpen = React.useCallback(
      (value: boolean | ((value: boolean) => boolean)) => {
        const openState = typeof value === "function" ? value(open) : value
        if (setOpenProp) {
          setOpenProp(openState)
        } else {
          _setOpen(openState)
        }

        // This sets the cookie to keep the sidebar state.
        document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
      },
      [setOpenProp, open]
    )

    // Helper to toggle the sidebar.
    const toggleSidebar = React.useCallback(() => {
      return isMobile
        ? setOpenMobile((open) => !open)
        : setOpen((open) => !open)
    }, [isMobile, setOpen, setOpenMobile])

    // Adds a keyboard shortcut to toggle the sidebar.
    React.useEffect(() => {
      const handleKeyDown = (event: KeyboardEvent) => {
        if (
          event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
          (event.metaKey || event.ctrlKey)
        ) {
          event.preventDefault()
          toggleSidebar()
        }
      }

      window.addEventListener("keydown", handleKeyDown)
      return () => window.removeEventListener("keydown", handleKeyDown)
    }, [toggleSidebar])

    // We add a state so that we can do data-state="expanded" or "collapsed".
    // This makes it easier to style the sidebar with Tailwind classes.
    const state = open ? "expanded" : "collapsed"

    const contextValue = React.useMemo<SidebarContext>(
      () => ({
        state,
        open,
        setOpen,
        isMobile,
        openMobile,
        setOpenMobile,
        toggleSidebar,
      }),
      [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]
    )

    return (
      <SidebarContext.Provider value={contextValue}>
        <TooltipProvider delayDuration={0}>
          <div
            style={
              {
                "--sidebar-width": SIDEBAR_WIDTH,
                "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
                ...style,
              } as React.CSSProperties
            }
            className={cn(
              "group/sidebar-wrapper flex min-h-svh w-full has-[[data-variant=inset]]:bg-sidebar",
              className
            )}
            ref={ref}
            {...props}
          >
            {children}
          </div>
        </TooltipProvider>
      </SidebarContext.Provider>
    )
  }
)
SidebarProvider.displayName = "SidebarProvider"

const Sidebar = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    side?: "left" | "right"
    variant?: "sidebar" | "floating" | "inset"
    collapsible?: "offcanvas" | "icon" | "none"
  }
>(
  (
    {
      side = "left",
      variant = "sidebar",
      collapsible = "offcanvas",
      className,
      children,
      ...props
    },
    ref
  ) => {
    const { isMobile, state, openMobile, setOpenMobile } = useSidebar()

    if (collapsible === "none") {
      return (
        <div
          className={cn(
            "flex h-full w-[--sidebar-width] flex-col bg-sidebar text-sidebar-foreground",
            className
          )}
          ref={ref}
          {...props}
        >
          {children}
        </div>
      )
    }

    if (isMobile) {
      return (
        <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
          <SheetContent
            data-sidebar="sidebar"
            data-mobile="true"
            className="w-[--sidebar-width] bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden"
            style={
              {
                "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
              } as React.CSSProperties
            }
            side={side}
          >
            <div className="flex h-full w-full flex-col">{children}</div>
          </SheetContent>
        </Sheet>
      )
    }

    return (
      <div
        ref={ref}
        className="group peer hidden md:block text-sidebar-foreground"
        data-state={state}
        data-collapsible={state === "collapsed" ? collapsible : ""}
        data-variant={variant}
        data-side={side}
      >
        {/* This is what handles the sidebar gap on desktop */}
        <div
          className={cn(
            "duration-200 relative h-svh w-[--sidebar-width] bg-transparent transition-[width] ease-linear",
            "group-data-[collapsible=offcanvas]:w-0",
            "group-data-[side=right]:rotate-180",
            variant === "floating" || variant === "inset"
              ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4))]"
              : "group-data-[collapsible=icon]:w-[--sidebar-width-icon]"
          )}
        />
        <div
          className={cn(
            "duration-200 fixed inset-y-0 z-10 hidden h-svh w-[--sidebar-width] transition-[left,right,width] ease-linear md:flex",
            side === "left"
              ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]"
              : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
            // Adjust the padding for floating and inset variants.
            variant === "floating" || variant === "inset"
              ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4)_+2px)]"
              : "group-data-[collapsible=icon]:w-[--sidebar-width-icon] group-data-[side=left]:border-r group-data-[side=right]:border-l",
            className
          )}
          {...props}
        >
          <div
            data-sidebar="sidebar"
            className="flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow"
          >
            {children}
          </div>
        </div>
      </div>
    )
  }
)
Sidebar.displayName = "Sidebar"

const SidebarTrigger = React.forwardRef<
  React.ElementRef<typeof Button>,
  React.ComponentProps<typeof Button>
>(({ className, onClick, ...props }, ref) => {
  const { toggleSidebar } = useSidebar()

  return (
    <Button
      ref={ref}
      data-sidebar="trigger"
      variant="ghost"
      size="icon"
      className={cn("h-7 w-7", className)}
      onClick={(event) => {
        onClick?.(event)
        toggleSidebar()
      }}
      {...props}
    >
      <PanelLeft />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  )
})
SidebarTrigger.displayName = "SidebarTrigger"

const SidebarRail = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button">
>(({ className, ...props }, ref) => {
  const { toggleSidebar } = useSidebar()

  return (
    <button
      ref={ref}
      data-sidebar="rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      className={cn(
        "absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-sidebar-border group-data-[side=left]:-right-4 group-data-[side=right]:left-0 sm:flex",
        "[[data-side=left]_&]:cursor-w-resize [[data-side=right]_&]:cursor-e-resize",
        "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
        "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full group-data-[collapsible=offcanvas]:hover:bg-sidebar",
        "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
        "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
        className
      )}
      {...props}
    />
  )
})
SidebarRail.displayName = "SidebarRail"

const SidebarInset = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"main">
>(({ className, ...props }, ref) => {
  return (
    <main
      ref={ref}
      className={cn(
        "relative flex min-h-svh flex-1 flex-col bg-background",
        "peer-data-[variant=inset]:min-h-[calc(100svh-theme(spacing.4))] md:peer-data-[variant=inset]:m-2 md:peer-data-[state=collapsed]:peer-data-[variant=inset]:ml-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow",
        className
      )}
      {...props}
    />
  )
})
SidebarInset.displayName = "SidebarInset"

const SidebarInput = React.forwardRef<
  React.ElementRef<typeof Input>,
  React.ComponentProps<typeof Input>
>(({ className, ...props }, ref) => {
  return (
    <Input
      ref={ref}
      data-sidebar="input"
      className={cn(
        "h-8 w-full bg-background shadow-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
        className
      )}
      {...props}
    />
  )
})
SidebarInput.displayName = "SidebarInput"

const SidebarHeader = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="header"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  )
})
SidebarHeader.displayName = "SidebarHeader"

const SidebarFooter = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="footer"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  )
})
SidebarFooter.displayName = "SidebarFooter"

const SidebarSeparator = React.forwardRef<
  React.ElementRef<typeof Separator>,
  React.ComponentProps<typeof Separator>
>(({ className, ...props }, ref) => {
  return (
    <Separator
      ref={ref}
      data-sidebar="separator"
      className={cn("mx-2 w-auto bg-sidebar-border", className)}
      {...props}
    />
  )
})
SidebarSeparator.displayName = "SidebarSeparator"

const SidebarContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="content"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
        className
      )}
      {...props}
    />
  )
})
SidebarContent.displayName = "SidebarContent"

const SidebarGroup = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="group"
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  )
})
SidebarGroup.displayName = "SidebarGroup"

const SidebarGroupLabel = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & { asChild?: boolean }
>(({ className, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "div"

  return (
    <Comp
      ref={ref}
      data-sidebar="group-label"
      className={cn(
        "duration-200 flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 outline-none ring-sidebar-ring transition-[margin,opa] ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
        className
      )}
      {...props}
    />
  )
})
SidebarGroupLabel.displayName = "SidebarGroupLabel"

const SidebarGroupAction = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & { asChild?: boolean }
>(({ className, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      ref={ref}
      data-sidebar="group-action"
      className={cn(
        "absolute right-3 top-3.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        // Increases the hit area of the button on mobile.
        "after:absolute after:-inset-2 after:md:hidden",
        "group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  )
})
SidebarGroupAction.displayName = "SidebarGroupAction"

const SidebarGroupContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-sidebar="group-content"
    className={cn("w-full text-sm", className)}
    {...props}
  />
))
SidebarGroupContent.displayName = "SidebarGroupContent"

const SidebarMenu = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<"ul">
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    data-sidebar="menu"
    className={cn("flex w-full min-w-0 flex-col gap-1", className)}
    {...props}
  />
))
SidebarMenu.displayName = "SidebarMenu"

const SidebarMenuItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<"li">
>(({ className, ...props }, ref) => (
  <li
    ref={ref}
    data-sidebar="menu-item"
    className={cn("group/menu-item relative", className)}
    {...props}
  />
))
SidebarMenuItem.displayName = "SidebarMenuItem"

const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none ring-sidebar-ring transition-all duration-300 ease-in-out hover:shadow-[0_0_15px_hsl(var(--primary-hsl))] focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!p-2 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        outline:
          "bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]",
      },
      size: {
        default: "h-8 text-sm",
        sm: "h-7 text-xs",
        lg: "h-12 text-sm group-data-[collapsible=icon]:!p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const SidebarMenuButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean
    isActive?: boolean
    tooltip?: string | React.ComponentProps<typeof TooltipContent>
  } & VariantProps<typeof sidebarMenuButtonVariants>
>(
  (
    {
      asChild = false,
      isActive = false,
      variant = "default",
      size = "default",
      tooltip,
      className,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button"
    const { isMobile, state } = useSidebar()

    const button = (
      <Comp
        ref={ref}
        data-sidebar="menu-button"
        data-size={size}
        data-active={isActive}
        className={cn(sidebarMenuButtonVariants({ variant, size }), className)}
        {...props}
      />
    )

    if (!tooltip) {
      return button
    }

    if (typeof tooltip === "string") {
      tooltip = {
        children: tooltip,
      }
    }

    return (
      <Tooltip>
        <TooltipTrigger asChild>{button}</TooltipTrigger>
        <TooltipContent
          side="right"
          align="center"
          hidden={state !== "collapsed" || isMobile}
          {...tooltip}
        />
      </Tooltip>
    )
  }
)
SidebarMenuButton.displayName = "SidebarMenuButton"

const SidebarMenuAction = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean
    showOnHover?: boolean
  }
>(({ className, asChild = false, showOnHover = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      ref={ref}
      data-sidebar="menu-action"
      className={cn(
        "absolute right-1 top-1.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 peer-hover/menu-button:text-sidebar-accent-foreground [&>svg]:size-4 [&>svg]:shrink-0",
        // Increases the hit area of the button on mobile.
        "after:absolute after:-inset-2 after:md:hidden",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        showOnHover &&
          "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 peer-data-[active=true]/menu-button:text-sidebar-accent-foreground md:opacity-0",
        className
      )}
      {...props}
    />
  )
})
SidebarMenuAction.displayName = "SidebarMenuAction"

const SidebarMenuBadge = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-sidebar="menu-badge"
    className={cn(
      "absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums text-sidebar-foreground select-none pointer-events-none",
      "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground",
      "peer-data-[size=sm]/menu-button:top-1",
      "peer-data-[size=default]/menu-button:top-1.5",
      "peer-data-[size=lg]/menu-button:top-2.5",
      "group-data-[collapsible=icon]:hidden",
      className
    )}
    {...props}
  />
))
SidebarMenuBadge.displayName = "SidebarMenuBadge"

const SidebarMenuSkeleton = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    showIcon?: boolean
  }
>(({ className, showIcon = false, ...props }, ref) => {
  // Random width between 50 to 90%.
  const width = React.useMemo(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`
  }, [])

  return (
    <div
      ref={ref}
      data-sidebar="menu-skeleton"
      className={cn("rounded-md h-8 flex gap-2 px-2 items-center", className)}
      {...props}
    >
      {showIcon && (
        <Skeleton
          className="size-4 rounded-md"
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className="h-4 flex-1 max-w-[--skeleton-width]"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  )
})
SidebarMenuSkeleton.displayName = "SidebarMenuSkeleton"

const SidebarMenuSub = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<"ul">
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    data-sidebar="menu-sub"
    className={cn(
      "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5",
      "group-data-[collapsible=icon]:hidden",
      className
    )}
    {...props}
  />
))
SidebarMenuSub.displayName = "SidebarMenuSub"

const SidebarMenuSubItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<"li">
>(({ ...props }, ref) => <li ref={ref} {...props} />)
SidebarMenuSubItem.displayName = "SidebarMenuSubItem"

const SidebarMenuSubButton = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentProps<"a"> & {
    asChild?: boolean
    size?: "sm" | "md"
    isActive?: boolean
  }
>(({ asChild = false, size = "md", isActive, className, ...props }, ref) => {
  const Comp = asChild ? Slot : "a"

  return (
    <Comp
      ref={ref}
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      className={cn(
        "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground outline-none ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground",
        "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground",
        size === "sm" && "text-xs",
        size === "md" && "text-sm",
        "group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  )
})
SidebarMenuSubButton.displayName = "SidebarMenuSubButton"

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
}
```

---

### File: `src/components/ui/skeleton.tsx`

```tsx
import { cn } from "@/lib/utils"

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

export { Skeleton }
```

---

### File: `src/components/ui/slider.tsx`

```tsx
"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"

import { cn } from "@/lib/utils"

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn(
      "relative flex w-full touch-none select-none items-center",
      className
    )}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-secondary">
      <SliderPrimitive.Range className="absolute h-full bg-primary" />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" />
  </SliderPrimitive.Root>
))
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }
```

---

### File: `src/components/ui/switch.tsx`

```tsx
"use client"

import * as React from "react"
import * as SwitchPrimitives from "@radix-ui/react-switch"

import { cn } from "@/lib/utils"

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      className
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        "pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
      )}
    />
  </SwitchPrimitives.Root>
))
Switch.displayName = SwitchPrimitives.Root.displayName

export { Switch }
```

---

### File: `src/components/ui/table.tsx`

```tsx
import * as React from "react"

import { cn } from "@/lib/utils"

const Table = React.forwardRef<
  HTMLTableElement,
  React.HTMLAttributes<HTMLTableElement>
>(({ className, ...props }, ref) => (
  <div className="relative w-full overflow-auto">
    <table
      ref={ref}
      className={cn("w-full caption-bottom text-sm", className)}
      {...props}
    />
  </div>
))
Table.displayName = "Table"

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead ref={ref} className={cn("[&_tr]:border-b", className)} {...props} />
))
TableHeader.displayName = "TableHeader"

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody
    ref={ref}
    className={cn("[&_tr:last-child]:border-0", className)}
    {...props}
  />
))
TableBody.displayName = "TableBody"

const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tfoot
    ref={ref}
    className={cn(
      "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
      className
    )}
    {...props}
  />
))
TableFooter.displayName = "TableFooter"

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
      className
    )}
    {...props}
  />
))
TableRow.displayName = "TableRow"

const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(
      "h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
      className
    )}
    {...props}
  />
))
TableHead.displayName = "TableHead"

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn("p-4 align-middle [&:has([role=checkbox])]:pr-0", className)}
    {...props}
  />
))
TableCell.displayName = "TableCell"

const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    className={cn("mt-4 text-sm text-muted-foreground", className)}
    {...props}
  />
))
TableCaption.displayName = "TableCaption"

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
```

---

### File: `src/components/ui/tabs.tsx`

```tsx
"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/lib/utils"

const Tabs = TabsPrimitive.Root

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
      className
    )}
    {...props}
  />
))
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
      className
    )}
    {...props}
  />
))
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className
    )}
    {...props}
  />
))
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsList, TabsTrigger, TabsContent }
```

---

### File: `src/components/ui/textarea.tsx`

```tsx
import * as React from 'react';

import {cn} from '@/lib/utils';

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<'textarea'>>(
  ({className, ...props}, ref) => {
    return (
      <textarea
        className={cn(
          'flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';

export {Textarea};
```

---

### File: `src/components/ui/theme-provider.tsx`

```tsx
"use client";

import { createContext, useContext, useEffect, useState } from 'react';
import { Button } from './button';
import { Sun, Moon, Palette, Check } from 'lucide-react';
import { DropdownMenuLabel, DropdownMenuSeparator } from './dropdown-menu';

const THEME_COLORS = [
    { name: 'Vibrant Blue', hsl: '217 91% 60%', gradient: { from: 'hsl(217, 91%, 60%)', via: 'hsl(190, 80%, 55%)', to: 'hsl(262, 85%, 60%)' } },
    { name: 'Magenta Pop', hsl: '320 85% 55%', gradient: { from: 'hsl(320, 85%, 55%)', via: 'hsl(290, 75%, 50%)', to: 'hsl(260, 90%, 65%)' } },
    { name: 'Lime Green', hsl: '142 76% 47%', gradient: { from: 'hsl(142, 76%, 47%)', via: 'hsl(160, 80%, 40%)', to: 'hsl(100, 70%, 50%)' } },
    { name: 'Sunny Orange', hsl: '35 96% 57%', gradient: { from: 'hsl(35, 96%, 57%)', via: 'hsl(45, 90%, 60%)', to: 'hsl(20, 95%, 55%)' } },
    { name: 'Cool Violet', hsl: '262 85% 60%', gradient: { from: 'hsl(262, 85%, 60%)', via: 'hsl(240, 80%, 65%)', to: 'hsl(280, 90%, 70%)' } },
];

type ThemeProviderState = {
  theme: string;
  setTheme: (theme: string) => void;
  activeColor: string | null;
  setActiveColor: (colorName: string) => void;
};

const ThemeProviderContext = createContext<ThemeProviderState | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<string>('light');
  const [activeColor, setActiveColorState] = useState<string | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const savedColorName = localStorage.getItem('theme_color_name') || THEME_COLORS[0].name;
    
    setThemeState(savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    
    // setActiveColor needs to be called to apply the color and gradient
    setActiveColor(savedColorName);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setTheme = (newTheme: string) => {
    localStorage.setItem('theme', newTheme);
    setThemeState(newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };
  
  const setActiveColor = (colorName: string) => {
     localStorage.setItem('theme_color_name', colorName);
     setActiveColorState(colorName);
     const color = THEME_COLORS.find(c => c.name === colorName) || THEME_COLORS[0];
     const root = document.documentElement;
     root.style.setProperty('--primary-hsl', color.hsl);
     const primaryForeground = color.name === 'Lime Green' || color.name === 'Sunny Orange' ? '224 71.4% 4.1%' : '210 40% 98%';
     root.style.setProperty('--primary-foreground-hsl', primaryForeground);

     // Set gradient variables
     if (color.gradient) {
        root.style.setProperty('--gradient-from', color.gradient.from);
        root.style.setProperty('--gradient-via', color.gradient.via);
        root.style.setProperty('--gradient-to', color.gradient.to);
     }
  }

  return (
    <ThemeProviderContext.Provider value={{ theme, setTheme, activeColor, setActiveColor }}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};


export function ThemeToggle() {
    const { theme, setTheme } = useTheme();

    if (!theme) return null;

    return (
        <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label="Toggle theme">
            <Sun className="h-6 w-6 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-6 w-6 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
        </Button>
    );
}


export function ThemeCustomizer() {
    const { activeColor, setActiveColor } = useTheme();
    
    const handleColorChange = (color: typeof THEME_COLORS[0]) => {
      setActiveColor(color.name);
    }
    
    if (!activeColor) return null;

    return (
        <div>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="flex items-center gap-2"><Palette className="h-4 w-4" /> Theme Color</DropdownMenuLabel>
            <div className="grid grid-cols-5 gap-2 px-2 py-1.5">
                {THEME_COLORS.map(color => (
                     <button
                        key={color.name}
                        onClick={() => handleColorChange(color)}
                        className="h-7 w-7 rounded-full border-2 transition-transform hover:scale-110 flex items-center justify-center"
                        style={{ 
                            backgroundColor: `hsl(${color.hsl})`, 
                            borderColor: activeColor === color.name ? `hsl(${color.hsl})` : 'transparent' 
                        }}
                        aria-label={`Select ${color.name} theme`}
                    >
                         {activeColor === color.name && <Check className="h-4 w-4" style={{color: `hsl(${color.name === 'Lime Green' || color.name === 'Sunny Orange' ? '224 71.4% 4.1%' : '210 40% 98%'})`}} />}
                    </button>
                ))}
            </div>
        </div>
    )
}
```

---

### File: `src/components/ui/toast.tsx`

```tsx
"use client"

import * as React from "react"
import * as ToastPrimitives from "@radix-ui/react-toast"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

const ToastProvider = ToastPrimitives.Provider

const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Viewport
    ref={ref}
    className={cn(
      "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
      className
    )}
    {...props}
  />
))
ToastViewport.displayName = ToastPrimitives.Viewport.displayName

const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "border bg-background text-foreground",
        destructive:
          "destructive group border-destructive bg-destructive text-destructive-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> &
    VariantProps<typeof toastVariants>
>(({ className, variant, ...props }, ref) => {
  return (
    <ToastPrimitives.Root
      ref={ref}
      className={cn(toastVariants({ variant }), className)}
      {...props}
    />
  )
})
Toast.displayName = ToastPrimitives.Root.displayName

const ToastAction = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Action>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Action>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Action
    ref={ref}
    className={cn(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive",
      className
    )}
    {...props}
  />
))
ToastAction.displayName = ToastPrimitives.Action.displayName

const ToastClose = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Close>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Close>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Close
    ref={ref}
    className={cn(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
      className
    )}
    toast-close=""
    {...props}
  >
    <X className="h-4 w-4" />
  </ToastPrimitives.Close>
))
ToastClose.displayName = ToastPrimitives.Close.displayName

const ToastTitle = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Title>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Title
    ref={ref}
    className={cn("text-sm font-semibold", className)}
    {...props}
  />
))
ToastTitle.displayName = ToastPrimitives.Title.displayName

const ToastDescription = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Description>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Description>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Description
    ref={ref}
    className={cn("text-sm opacity-90", className)}
    {...props}
  />
))
ToastDescription.displayName = ToastPrimitives.Description.displayName

type ToastProps = React.ComponentPropsWithoutRef<typeof Toast>

type ToastActionElement = React.ReactElement<typeof ToastAction>

export {
  type ToastProps,
  type ToastActionElement,
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
}
```

---

### File: `src/components/ui/toaster.tsx`

```tsx
"use client"

import { useToast } from "@/hooks/use-toast"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, ...props }) {
        return (
          <Toast key={id} {...props}>
            <div className="grid gap-1">
              {title && <ToastTitle>{title}</ToastTitle>}
              {description && (
                <ToastDescription>{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}
```

---

### File: `src/components/ui/tooltip.tsx`

```tsx
"use client"

import * as React from "react"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"

import { cn } from "@/lib/utils"

const TooltipProvider = TooltipPrimitive.Provider

const Tooltip = TooltipPrimitive.Root

const TooltipTrigger = TooltipPrimitive.Trigger

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(
      "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className
    )}
    {...props}
  />
))
TooltipContent.displayName = TooltipPrimitive.Content.displayName

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
```
