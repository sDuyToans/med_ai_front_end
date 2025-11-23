'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/header';
import { ImageUpload } from '@/components/image-upload';
import { ExplanationCard } from '@/components/explanation-card';
import { getExplanation } from '@/app/actions';
import { Loader2, RefreshCw, Terminal } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function Home() {
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  useEffect(() => {
    // Clean up the object URL to avoid memory leaks
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleImageUpload = async (file: File) => {
    setIsLoading(true);
    setError(null);
    setExplanation(null);
    setImagePreview(URL.createObjectURL(file));

    try {
      const formData = new FormData();
      formData.append('image', file);

      // Call the local OCR service
      const ocrResponse = await fetch('http://127.0.0.1:8000/ocr/check-image', {
        method: 'POST',
        body: formData,
      });

      if (!ocrResponse.ok) {
        throw new Error(`OCR service failed with status: ${ocrResponse.status}`);
      }

      const ocrData = await ocrResponse.json();
      
      if (!ocrData.text) {
        throw new Error('OCR service did not return any text.');
      }

      const ocrText = ocrData.text;
      
      // Get explanation from AI using the OCR text
      const result = await getExplanation(ocrText);

      if (result.explanation) {
        setExplanation(result.explanation);
      } else {
        setError('Failed to get an explanation from the AI. Please try again.');
      }
    } catch (e: any) {
      console.error(e);
      setError(`An error occurred: ${e.message}`);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleReset = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
    setExplanation(null);
    setImagePreview(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold font-headline text-foreground mb-4">
            Understand Your Prescription Instantly
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Upload a photo of your prescription, and our AI will provide a simple, easy-to-understand explanation.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {!imagePreview && !isLoading && (
            <ImageUpload onImageUpload={handleImageUpload} />
          )}

          {isLoading && (
            <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-border rounded-lg bg-card/50">
              <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
              <p className="text-muted-foreground">Scanning and analyzing your prescription...</p>
              <p className="text-sm text-muted-foreground/80 mt-2">This may take a few moments.</p>
            </div>
          )}

          {error && !isLoading && (
            <Alert variant="destructive" className="mb-8">
              <Terminal className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                {error}
              </AlertDescription>
            </Alert>
          )}

          {imagePreview && !isLoading && (explanation || error) && (
            <div className="space-y-8">
              <div className="relative group">
                <img src={imagePreview} alt="Prescription preview" className="rounded-lg shadow-lg mx-auto max-h-96 w-full object-contain" />
              </div>
              {explanation && <ExplanationCard explanation={explanation} />}
              <div className="text-center mt-8">
                <Button onClick={handleReset} variant="outline" size="lg">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Scan Another Prescription
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
      <footer className="text-center py-6 text-muted-foreground text-sm border-t">
        <p>&copy; {new Date().getFullYear()} MediScan AI. All rights reserved.</p>
        <p className="text-xs mt-1 px-4">Disclaimer: This tool is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.</p>
      </footer>
    </div>
  );
}
