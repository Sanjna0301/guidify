"use server";

import { personalizedCourseRecommendations, PersonalizedCourseRecommendationsInput } from "@/ai/flows/personalized-course-recommendations";
import { getStudyMaterialSuggestions, StudyMaterialSuggestionsInput } from "@/ai/flows/ai-study-material-suggestions";

export async function getCourseRecommendations(input: PersonalizedCourseRecommendationsInput) {
  try {
    const result = await personalizedCourseRecommendations(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to get recommendations." };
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
