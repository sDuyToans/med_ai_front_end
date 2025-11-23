'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/header';
import { ImageUpload } from '@/components/image-upload';
import { ExplanationCard } from '@/components/explanation-card';
import { getExplanation, performOcr } from '@/app/actions';
import { Loader2, RefreshCw, Terminal, Youtube, Linkedin, Twitter, Instagram, Github } from 'lucide-react';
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

      // Call the server action to perform OCR
      const ocrData = await performOcr(formData);
      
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
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow flex items-center justify-center bg-background">
        <div className="container mx-auto px-4 py-8 md:py-12">
            <div className="bg-white/70 rounded-lg p-8 md:p-16 text-center">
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
                      <img src={imagePreview} alt="Prescription preview" className="rounded-lg shadow-lg mx-auto max-h-96 w-full object-contain bg-white p-2" />
                    </div>
                    {explanation && <ExplanationCard explanation={explanation} />}
                    <div className="text-center mt-8">
                      <Button onClick={handleReset} variant="outline" size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Scan Another Prescription
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
        </div>
      </main>
      <footer className="py-12 bg-primary">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-left mb-8 md:mb-0 w-full">
                <div>
                    <h3 className="font-bold mb-4">Use cases</h3>
                    <ul className="space-y-2 text-muted-foreground">
                        <li>UI design</li>
                        <li>UX design</li>
                        <li>Wireframing</li>
                        <li>Diagramming</li>
                        <li>Brainstorming</li>
                        <li>Online whiteboard</li>
                        <li>Team collaboration</li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold mb-4">Explore</h3>
                    <ul className="space-y-2 text-muted-foreground">
                        <li>Design</li>
                        <li>Prototyping</li>
                        <li>Development features</li>
                        <li>Design systems</li>
                        <li>Collaboration features</li>
                        <li>Design process</li>
                        <li>FigJam</li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold mb-4">Resources</h3>
                    <ul className="space-y-2 text-muted-foreground">
                        <li>Blog</li>
                        <li>Best practices</li>
                        <li>Colors</li>
                        <li>Color wheel</li>
                        <li>Support</li>
                        <li>Developers</li>
                        <li>Resource library</li>
                    </ul>
                </div>
            </div>
            <div className="flex flex-col items-center md:items-end">
                <div className="flex items-center space-x-4">
                    <Twitter className="h-6 w-6 text-muted-foreground hover:text-foreground" />
                    <Instagram className="h-6 w-6 text-muted-foreground hover:text-foreground" />
                    <Youtube className="h-6 w-6 text-muted-foreground hover:text-foreground" />
                    <Linkedin className="h-6 w-6 text-muted-foreground hover:text-foreground" />
                    <Github className="h-6 w-6 text-muted-foreground hover:text-foreground" />
                </div>
            </div>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-12 px-4">Disclaimer: This tool is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.</p>
        </div>
      </footer>
    </div>
  );
}
