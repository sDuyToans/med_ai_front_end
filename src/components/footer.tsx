'use client';

import Image from 'next/image';
import { Youtube, Linkedin, Twitter, Instagram, Github } from 'lucide-react';

const logos = [
  { src: '/img/Google.png', alt: 'Google Developer', width: 144, height: 40, hint: 'Google logo' },
  { src: '/img/gemini.jpg', alt: 'Gemini AI', width: 144, height: 40, hint: 'Gemini logo' },
  { src: '/img/Sheridan.jpg', alt: 'Sheridan College', width: 144, height: 40, hint: 'Sheridan logo' },
  { src: '/img/ssu-logo.png', alt: 'Sheridan Student Union', width: 144, height: 40, hint: 'SSU logo' },
  { src: '/img/dayforce.png', alt: 'Dayforce', width: 144, height: 40, hint: 'Dayforce logo' },
  { src: '/img/mlh.jpg', alt: 'Major League Hacking', width: 144, height: 40, hint: 'MLH logo' },
  { src: '/img/fast.png', alt: 'Sheridan FAST', width: 144, height: 40, hint: 'FAST logo' },
];

export function Footer() {
    return (
        <footer className="py-12 bg-primary">
            <div className="container mx-auto px-4">
                <div className="relative overflow-hidden group flex flex-col items-center">
                    <h2 className="text-2xl font-bold text-primary-foreground mb-8">Our Sponsors</h2>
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
