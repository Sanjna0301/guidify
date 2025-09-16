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
