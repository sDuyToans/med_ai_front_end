
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ImageUpload } from '@/components/image-upload';
import { ExplanationCard } from '@/components/explanation-card';
import { performOcr, getExplanation } from '@/app/actions';
import { Loader2, RefreshCw, Terminal } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from '@/components/ui/label';

const languages = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', label: 'German' },
    { value: 'vi', label: 'Vietnamese' },
    { value: 'fil', label: 'Filipino' },
]


export default function Home() {
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [language, setLanguage] = useState<string>('en');
  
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
      const ocrResult = await performOcr(file, language);
      
      let finalExplanation: string;

      if (language === 'en' && ocrResult.raw_text) {
        // For English, get explanation from Genkit AI
        const explanationResult = await getExplanation({ prescriptionText: ocrResult.raw_text });
        finalExplanation = explanationResult.explanation;
      } else {
        // For other languages, use the explanation from the backend
        if (!ocrResult.explanation) {
          throw new Error('The service did not provide a translated explanation.');
        }
        finalExplanation = ocrResult.explanation;
      }
      
      setExplanation(finalExplanation);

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
      <main className="flex-grow flex items-center justify-center">
        <div className="container mx-auto px-4 py-8 md:py-12">
            <Card className="bg-card/80 rounded-lg p-8 md:p-16 text-center shadow-lg border-none">
              <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl md:text-5xl font-bold font-headline text-foreground mb-4">
                  Understand Your Prescription in Seconds
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Upload a photo of your prescription, and our AI will provide a clear, easy-to-understand explanation.
                </p>
              </div>

              <div className="max-w-2xl mx-auto">
                {!imagePreview && !isLoading && (
                  <div className="space-y-4">
                    <div className="grid w-full max-w-sm items-center gap-1.5 mx-auto">
                      <Label htmlFor="language" className="text-left">Language</Label>
                      <Select value={language} onValueChange={setLanguage}>
                        <SelectTrigger id="language" className="w-full">
                          <SelectValue placeholder="Select language" />
                        </SelectTrigger>
                        <SelectContent>
                          {languages.map((lang) => (
                            <SelectItem key={lang.value} value={lang.value}>
                              {lang.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <ImageUpload onImageUpload={handleImageUpload} />
                  </div>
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

                {imagePreview && !isLoading && (explanation || error) &&(
                  <div className="space-y-8">
                    <div className="relative group">
                      <img src={imagePreview} alt="Prescription preview" className="rounded-lg shadow-lg mx-auto max-h-96 w-full object-contain bg-white p-2" />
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
            </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
