'use server';
/**
 * @fileOverview A flow to detect faces in an image.
 *
 * - detectFace - A function that checks if an image contains a human face.
 */

import {ai} from '@/ai/genkit';
import {
  DetectFaceInput,
  DetectFaceInputSchema,
  DetectFaceOutput,
  DetectFaceOutputSchema,
} from '@/ai/schemas';

export async function detectFace(
  input: DetectFaceInput
): Promise<DetectFaceOutput> {
  return detectFaceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'faceDetectionPrompt',
  input: {schema: DetectFaceInputSchema},
  output: {schema: DetectFaceOutputSchema},
  prompt: `You are an AI image verification service for a dating app. Your task is to determine if the provided image contains a human face. Your response should be based solely on the visual content of the image. Do not make assumptions or judgments about the person's identity or attractiveness.

Set the hasFace field to true if a human face is clearly visible, and false otherwise.

Photo: {{media url=photoDataUri}}`,
});

const detectFaceFlow = ai.defineFlow(
  {
    name: 'detectFaceFlow',
    inputSchema: DetectFaceInputSchema,
    outputSchema: DetectFaceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('The model did not return a valid response.');
    }
    return output;
  }
);
