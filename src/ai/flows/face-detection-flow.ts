'use server';
/**
 * @fileOverview A flow to detect faces in an image.
 *
 * - detectFace - A function that checks if an image contains a human face.
 * - DetectFaceInput - The input type for the detectFace function.
 * - DetectFaceOutput - The return type for the detectFace function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const DetectFaceInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetectFaceInput = z.infer<typeof DetectFaceInputSchema>;

export const DetectFaceOutputSchema = z.object({
  hasFace: z
    .boolean()
    .describe('Whether or not a human face was detected in the photo.'),
});
export type DetectFaceOutput = z.infer<typeof DetectFaceOutputSchema>;

export async function detectFace(input: DetectFaceInput): Promise<DetectFaceOutput> {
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
