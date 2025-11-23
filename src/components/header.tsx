import { Button } from '@/components/ui/button';
import { Stethoscope } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="bg-primary">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center">
            <Stethoscope className="h-8 w-8 text-foreground" />
            <h1 className="ml-3 text-2xl font-bold font-headline text-foreground">
            MediScan AI
            </h1>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-primary-foreground ml-12">
          <a href="#" className="hover:text-foreground">Products</a>
          <a href="#" className="hover:text-foreground">Community</a>
          <a href="#" className="hover:text-foreground">Resources</a>
          <a href="#" className="hover:text-foreground">Pricing</a>
          <a href="#" className="hover:text-foreground">Contact</a>
          <a href="#" className="hover:text-foreground">Link</a>
        </nav>
        <div className="flex items-center space-x-2">
            <Button variant="ghost">Sign in</Button>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Register</Button>
        </div>
      </div>
    </header>
  );
}
