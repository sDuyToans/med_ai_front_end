'use server';
import { getExplanation } from '@/ai/flows/explain-prescription';

export async function performOcr(file: File, lang: string): Promise<{ raw_text: string, explanation: string }> {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const ocrResponse = await fetch(`https://nonethnologic-inconsolably-millie.ngrok-free.dev/ocr/check-image/${lang}`, {
      method: 'POST',
      body: formData,
    });

    if (!ocrResponse.ok) {
      const errorBody = await ocrResponse.text();
      console.error('OCR service responded with an error:', ocrResponse.status, errorBody);
      throw new Error(`OCR service failed with status: ${ocrResponse.status}. ${errorBody}`);
    }

    const ocrData = await ocrResponse.json();
    
    if (!ocrData.raw_text) {
      throw new Error('OCR service did not return raw text.');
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

export { getExplanation };
