'use server';

import { explainPrescription, ExplainPrescriptionOutput } from '@/ai/flows/explain-prescription';

// A hardcoded sample prescription for demonstration purposes.
// In a real application, this text would come from an OCR service
// processing the uploaded image.
const samplePrescriptionText = `
**Medication**: Amoxicillin 500mg
**Dosage**: Take one capsule by mouth three times a day for 10 days.
**Instructions**:
* Take with a full glass of water.
* May be taken with or without food.
* Complete the full course of medication, even if you feel better.
**Warning**: Do not take if you have a penicillin allergy. Common side effects include nausea or rash.
`;

export async function getExplanation(
  ocrText: string // The ocrText is a placeholder for now.
): Promise<ExplainPrescriptionOutput> {
  try {
    // We are using a sample prescription text because we don't have a real OCR service.
    const result = await explainPrescription({ ocrText: samplePrescriptionText });
    return result;
  } catch (error) {
    console.error('Error getting explanation from AI:', error);
    // You might want to return a more structured error object
    throw new Error('Sorry, I was unable to generate an explanation at this time. Please try again later.');
  }
}
