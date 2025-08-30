import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, User, UserCog } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';

export default function WelcomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mb-12 text-center">
        <Logo className="h-20 w-auto mx-auto text-primary mb-4" />
        <h1 className="text-4xl font-headline text-primary">Welcome to BML Events</h1>
        <p className="mt-2 text-lg text-muted-foreground">Your premier choice for Banquets, Marquees, and Lawns.</p>
        <p className="mt-4 text-xl font-semibold">Please select your role to continue.</p>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 max-w-4xl w-full">
        <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
          <CardHeader>
            <User className="h-12 w-12 mx-auto text-primary" />
          </CardHeader>
          <CardContent className="text-center">
            <CardTitle className="text-2xl font-headline mb-4">Customer</CardTitle>
            <p className="mb-6 text-muted-foreground">Browse venues, check availability, and book your next event with ease.</p>
            <Button asChild className="w-full bg-primary hover:bg-primary/90">
              <Link href="/dashboard">
                Proceed as Customer <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
          <CardHeader>
            <UserCog className="h-12 w-12 mx-auto text-primary" />
          </CardHeader>
          <CardContent className="text-center">
            <CardTitle className="text-2xl font-headline mb-4">Manager</CardTitle>
            <p className="mb-6 text-muted-foreground">Access the admin panel to manage bookings, venues, and services.</p>
            <Button asChild className="w-full bg-primary hover:bg-primary/90">
              <Link href="/login">
                Manager Login <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
