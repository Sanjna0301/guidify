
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
