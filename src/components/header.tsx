import { Stethoscope } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-card border-b border-border shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex items-center">
        <Stethoscope className="h-8 w-8 text-primary" />
        <h1 className="ml-3 text-2xl font-bold font-headline text-foreground">
          MediScan AI
        </h1>
      </div>
    </header>
  );
}
