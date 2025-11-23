import { Button } from '@/components/ui/button';
import { Stethoscope } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="bg-background border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center">
            <div className="p-2 bg-primary rounded-full">
                <Stethoscope className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="ml-3 text-2xl font-bold font-headline text-foreground">
            MediScan AI
            </h1>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-foreground">
          <a href="#" className="hover:text-primary">Products</a>
          <a href="#" className="hover:text-primary">Community</a>
          <a href="#" className="hover:text-primary">Resources</a>
          <a href="#" className="hover:text-primary">Pricing</a>
        </nav>
        <div className="flex items-center space-x-2">
            <Button variant="ghost">Sign In</Button>
            <Button>Register</Button>
        </div>
      </div>
    </header>
  );
}
