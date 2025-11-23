'use client';

import Image from 'next/image';
import { Youtube, Linkedin, Twitter, Instagram, Github } from 'lucide-react';

const logos = [
  { src: 'https://picsum.photos/seed/google/144/40', alt: 'Google Developer', width: 144, height: 40, hint: 'Google logo' },
  { src: 'https://picsum.photos/seed/gemini/144/40', alt: 'Gemini AI', width: 144, height: 40, hint: 'Gemini logo' },
  { src: 'https://picsum.photos/seed/sheridan/144/40', alt: 'Sheridan College', width: 144, height: 40, hint: 'Sheridan logo' },
  { src: 'https://picsum.photos/seed/ssu/144/40', alt: 'Sheridan Student Union', width: 144, height: 40, hint: 'SSU logo' },
  { src: 'https://picsum.photos/seed/dayforce/144/40', alt: 'Dayforce', width: 144, height: 40, hint: 'Dayforce logo' },
  { src: 'https://picsum.photos/seed/mlh/144/40', alt: 'Major League Hacking', width: 144, height: 40, hint: 'MLH logo' },
  { src: 'https://picsum.photos/seed/fast/144/40', alt: 'Sheridan FAST', width: 144, height: 40, hint: 'FAST logo' },
];

export function Footer() {
    return (
        <footer className="py-12 bg-primary">
            <div className="container mx-auto px-4">
                <div className="relative overflow-hidden group flex flex-col items-center">
                    <div className="w-full flex">
                        <div className="flex animate-scroll group-hover:pause">
                            {[...logos, ...logos].map((logo, index) => (
                                <div key={index} className="flex-shrink-0 w-64 flex items-center justify-center h-12 mx-4">
                                    <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="object-contain h-10 w-auto" data-ai-hint={logo.hint} />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center space-x-4 mt-12">
                        <Twitter className="h-6 w-6 text-muted-foreground hover:text-foreground" />
                        <Instagram className="h-6 w-6 text-muted-foreground hover:text-foreground" />
                        <Youtube className="h-6 w-6 text-muted-foreground hover:text-foreground" />
                        <Linkedin className="h-6 w-6 text-muted-foreground hover:text-foreground" />
                        <Github className="h-6 w-6 text-muted-foreground hover:text-foreground" />
                    </div>
                </div>
                <p className="text-center text-xs text-muted-foreground mt-12 px-4">Disclaimer: This tool is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.</p>
            </div>
        </footer>
    );
}
