'use server';

/**
 * @fileOverview Summarizes prescription information into key bullet points.
 *
 * - summarizePrescription - A function that summarizes prescription information.
 * - SummarizePrescriptionInput - The input type for the summarizePrescription function.
 * - SummarizePrescriptionOutput - The return type for the summarizePrescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePrescriptionInputSchema = z.object({
  prescriptionText: z
    .string()
    .describe('The prescription text extracted via OCR.'),
});
export type SummarizePrescriptionInput = z.infer<typeof SummarizePrescriptionInputSchema>;

const SummarizePrescriptionOutputSchema = z.object({
  summary: z.string().describe('The summary of the prescription information.'),
});
export type SummarizePrescriptionOutput = z.infer<typeof SummarizePrescriptionOutputSchema>;

export async function summarizePrescription(
  input: SummarizePrescriptionInput
) {
  const {stream} = await summarizePrescriptionFlow(input);
  return stream;
}

const summarizePrescriptionPrompt = ai.definePrompt({
  name: 'summarizePrescriptionPrompt',
  input: {schema: SummarizePrescriptionInputSchema},
  output: {schema: SummarizePrescriptionOutputSchema},
  prompt: `You are a helpful AI assistant specializing in summarizing medical prescriptions.

  Please summarize the following prescription information into a few key bullet points regarding what the user should be aware of. Focus on dosage, frequency, and any important warnings or side effects. The output should be well-formatted markdown.

  Prescription Text: {{{prescriptionText}}}`,
});

const summarizePrescriptionFlow = ai.defineFlow(
  {
    name: 'summarizePrescriptionFlow',
    inputSchema: SummarizePrescriptionInputSchema,
    outputSchema: SummarizePrescriptionOutputSchema,
    stream: true,
  },
  async (input, streamingCallback) => {
    const {stream} = await summarizePrescriptionPrompt(input);
    for await (const chunk of stream) {
      streamingCallback(chunk);
    }
    // Since the output schema expects a 'summary' field but we are streaming,
    // we return an empty object that will be filled by the stream.
    // The final aggregated object from the stream will satisfy the schema.
    return {};
  }
);