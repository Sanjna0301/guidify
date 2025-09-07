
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


export async function getStreamRecommendations(input: StreamRecommendationInput) {
    try {
        const result = await streamRecommendation(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to get stream recommendations." };
    }
}

export async function getCareerCollegeRecommendations(input: CareerCollegeRecommendationInput) {
    try {
        const result = await careerCollegeRecommendation(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to get career and college recommendations." };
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

export async function createStudySchedule(input: GenerateStudyScheduleInput) {
    try {
        const result = await generateStudySchedule(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to generate study schedule." };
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
