'use server';
/**
 * @fileOverview Shared schemas for AI flows.
 */

import {z} from 'zod';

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
