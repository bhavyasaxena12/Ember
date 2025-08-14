
'use server';

import { suggestIcebreakerQuestions, SuggestIcebreakerQuestionsInput } from "@/ai/flows/icebreaker-question-generator";
import { detectFace } from "@/ai/flows/face-detection-flow";
import type { DetectFaceInput } from "@/ai/schemas";

export async function generateIcebreakersAction(input: SuggestIcebreakerQuestionsInput) {
  try {
    const result = await suggestIcebreakerQuestions(input);
    return { success: true, questions: result.questions };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to generate icebreakers." };
  }
}

export async function detectFaceAction(input: DetectFaceInput) {
  try {
    const result = await detectFace(input);
    return { success: true, hasFace: result.hasFace };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return { success: false, error: `Failed to analyze photo: ${errorMessage}` };
  }
}
