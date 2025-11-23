'use server';

/**
 * @fileOverview Explains prescription information in a simple, easy-to-understand way.
 *
 * - getExplanation - A function that provides a simple explanation of prescription information.
 * - GetExplanationInput - The input type for the getExplanation function.
 * - GetExplanationOutput - The return type for the getExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetExplanationInputSchema = z.object({
  prescriptionText: z
    .string()
    .describe('The prescription text extracted via OCR.'),
});
export type GetExplanationInput = z.infer<typeof GetExplanationInputSchema>;

const GetExplanationOutputSchema = z.object({
  explanation: z
    .string()
    .describe('A simple, easy-to-understand explanation of the prescription.'),
});
export type GetExplanationOutput = z.infer<typeof GetExplanationOutputSchema>;

export async function getExplanation(
  input: GetExplanationInput
): Promise<GetExplanationOutput> {
  return await explainPrescriptionFlow(input);
}

const explainPrescriptionPrompt = ai.definePrompt({
  name: 'explainPrescriptionPrompt',
  input: {schema: GetExplanationInputSchema},
  output: {schema: GetExplanationOutputSchema},
  prompt: `You are a helpful AI assistant that explains medical prescriptions in a simple, easy-to-understand way.

  Please provide a simple explanation of the following prescription. Focus on what the medication is for, how to take it, and any common side effects or warnings. The output should be well-formatted markdown.

  Prescription Text: {{{prescriptionText}}}`,
});

const explainPrescriptionFlow = ai.defineFlow(
  {
    name: 'explainPrescriptionFlow',
    inputSchema: GetExplanationInputSchema,
    outputSchema: GetExplanationOutputSchema,
  },
  async (input) => {
    const llmResponse = await explainPrescriptionPrompt(input);
    return llmResponse.output!;
  }
);
