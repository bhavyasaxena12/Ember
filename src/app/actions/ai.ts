
'use server';

import { suggestIcebreakerQuestions, SuggestIcebreakerQuestionsInput } from "@/ai/flows/icebreaker-question-generator";

export async function generateIcebreakersAction(input: SuggestIcebreakerQuestionsInput) {
  try {
    const result = await suggestIcebreakerQuestions(input);
    return { success: true, questions: result.questions };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to generate icebreakers." };
  }
}
