'use client';

import { Youtube, Linkedin, Twitter, Instagram, Github } from 'lucide-react';

const sponsors = [
  'Google Developer',
  'Gemini AI',
  'Sheridan College',
  'Sheridan Student Union',
  'Dayforce',
  'Major League Hacking',
  'Sheridan FAST',
];

export function Footer() {
    return (
        <footer className="py-12 bg-primary">
            <div className="container mx-auto px-4">
                <div className="relative overflow-hidden group flex flex-col items-center">
                    <h2 className="text-2xl font-bold text-primary-foreground mb-8">Our Sponsors</h2>
                    <div className="w-full flex">
                        <div className="flex animate-scroll group-hover:pause">
                            {[...sponsors, ...sponsors].map((sponsor, index) => (
                                <div key={index} className="flex-shrink-0 w-64 flex items-center justify-center h-12 mx-4">
                                    <span className="text-lg font-semibold text-primary-foreground">{sponsor}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center space-x-4 mt-12">
                        <Twitter className="h-6 w-6 text-primary-foreground/70 hover:text-primary-foreground" />
                        <Instagram className="h-6 w-6 text-primary-foreground/70 hover:text-primary-foreground" />
                        <Youtube className="h-6 w-6 text-primary-foreground/70 hover:text-primary-foreground" />
                        <Linkedin className="h-6 w-6 text-primary-foreground/70 hover:text-primary-foreground" />
                        <Github className="h-6 w-6 text-primary-foreground/70 hover:text-primary-foreground" />
                    </div>
                </div>
                <p className="text-center text-xs text-primary-foreground/70 mt-12 px-4">Disclaimer: This tool is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.</p>
            </div>
        </footer>
    );
}
