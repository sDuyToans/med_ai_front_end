'use server';

import { explainPrescription, ExplainPrescriptionOutput } from '@/ai/flows/explain-prescription';

export async function getExplanation(
  ocrText: string
): Promise<ExplainPrescriptionOutput> {
  try {
    const result = await explainPrescription({ ocrText: ocrText });
    return result;
  } catch (error) {
    console.error('Error getting explanation from AI:', error);
    // You might want to return a more structured error object
    throw new Error('Sorry, I was unable to generate an explanation at this time. Please try again later.');
  }
}
