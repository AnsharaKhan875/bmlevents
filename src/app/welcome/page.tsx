'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/logo';
import { User, UserCog } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function WelcomePage() {
  const router = useRouter();

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 space-y-12">
      <div className="text-center">
        <Logo className="h-20 w-auto mx-auto text-primary mb-4" />
        <h1 className="text-4xl font-headline text-primary">Welcome to BML Events</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Please select your role to continue
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-16">
        {/* Manager/Owner Button */}
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={() => handleNavigation('/admin/dashboard')}
            className="relative w-48 h-48 md:w-56 md:h-56 rounded-full bg-primary/20 flex items-center justify-center group transition-transform duration-300 hover:scale-105"
          >
            <div className="absolute inset-0 rounded-full border-4 border-secondary group-hover:border-accent transition-colors"></div>
            <div className="absolute inset-2 rounded-full border-4 border-primary"></div>
            <div className="relative z-10 flex flex-col items-center text-primary">
              <UserCog className="h-16 w-16 mb-2" />
              <span className="font-headline text-2xl">Manager</span>
            </div>
          </button>
        </div>

        {/* Customer Button */}
        <div className="flex flex-col items-center gap-4">
           <button
            onClick={() => handleNavigation('/dashboard')}
            className="relative w-48 h-48 md:w-56 md:h-56 rounded-full bg-primary/20 flex items-center justify-center group transition-transform duration-300 hover:scale-105"
          >
            <div className="absolute inset-0 rounded-full border-4 border-secondary group-hover:border-accent transition-colors"></div>
            <div className="absolute inset-2 rounded-full border-4 border-primary"></div>
            <div className="relative z-10 flex flex-col items-center text-primary">
              <User className="h-16 w-16 mb-2" />
              <span className="font-headline text-2xl">Customer</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
