'use server';

import { explainPrescription, ExplainPrescriptionOutput } from '@/ai/flows/explain-prescription';

export async function getExplanation(
  ocrText: string
): Promise<ExplainPrescriptionOutput> {
  try {
    const result = await explainPrescription({ ocrText });
    return result;
  } catch (error) {
    console.error('Error getting explanation from AI:', error);
    throw new Error('Sorry, I was unable to generate an explanation at this time. Please try again later.');
  }
}

export async function performOcr(file: File): Promise<{ text: string }> {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const ocrResponse = await fetch('https://nonethnologic-inconsolably-millie.ngrok-free.dev/ocr/check-image', {
      method: 'POST',
      body: formData,
    });

    if (!ocrResponse.ok) {
      const errorBody = await ocrResponse.text();
      console.error('OCR service responded with an error:', ocrResponse.status, errorBody);
      throw new Error(`OCR service failed with status: ${ocrResponse.status}. ${errorBody}`);
    }

    const ocrData = await ocrResponse.json();
    
    // The backend returns 'raw_text' but the frontend was expecting 'text'. Let's adapt.
    if (ocrData.raw_text) {
        return { text: ocrData.raw_text };
    }
    
    if (!ocrData.text) {
      throw new Error('OCR service did not return any text.');
    }
    
    return ocrData;

  } catch (error) {
    console.error('Error during OCR request:', error);
    // Re-throw the error to be caught by the client-side component
    if (error instanceof Error) {
      throw new Error(`An error occurred during the OCR process: ${error.message}`);
    }
    throw new Error('An unknown error occurred during the OCR process.');
  }
}
