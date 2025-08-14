'use server';
/**
 * @fileOverview Icebreaker question generator.
 *
 * - suggestIcebreakerQuestions - A function that suggests icebreaker questions.
 * - SuggestIcebreakerQuestionsInput - The input type for the suggestIcebreakerQuestions function.
 * - SuggestIcebreakerQuestionsOutput - The return type for the suggestIcebreakerQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestIcebreakerQuestionsInputSchema = z.object({
  userQuizResults: z
    .string()
    .describe('The quiz results of the user.'),
  matchedUserQuizResults: z
    .string()
    .describe('The quiz results of the matched user.'),
});
export type SuggestIcebreakerQuestionsInput = z.infer<
  typeof SuggestIcebreakerQuestionsInputSchema
>;

const SuggestIcebreakerQuestionsOutputSchema = z.object({
  questions: z
    .array(z.string())
    .describe('A list of icebreaker questions to start a conversation.'),
});
export type SuggestIcebreakerQuestionsOutput = z.infer<
  typeof SuggestIcebreakerQuestionsOutputSchema
>;

export async function suggestIcebreakerQuestions(
  input: SuggestIcebreakerQuestionsInput
): Promise<SuggestIcebreakerQuestionsOutput> {
  return suggestIcebreakerQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestIcebreakerQuestionsPrompt',
  input: {schema: SuggestIcebreakerQuestionsInputSchema},
  output: {schema: SuggestIcebreakerQuestionsOutputSchema},
  prompt: `You are a dating app assistant. Your task is to suggest icebreaker questions based on the quiz results of two matched users. Use the quiz results to generate questions that can help start a conversation. The questions should be engaging, relevant to both users' interests and personalities, and easy to answer.

User Quiz Results: {{{userQuizResults}}}
Matched User Quiz Results: {{{matchedUserQuizResults}}}

Suggest 3 icebreaker questions.`,
});

const suggestIcebreakerQuestionsFlow = ai.defineFlow(
  {
    name: 'suggestIcebreakerQuestionsFlow',
    inputSchema: SuggestIcebreakerQuestionsInputSchema,
    outputSchema: SuggestIcebreakerQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
