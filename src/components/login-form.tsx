'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRight, User, UserCog } from 'lucide-react';

export function LoginForm() {
  const router = useRouter();

  const handleManagerLogin = () => {
    // A real app would have auth logic here
    router.push('/admin/dashboard');
  };

  return (
    <Tabs defaultValue="customer" className="w-full max-w-md">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="customer">
          <User className="mr-2 h-4 w-4" />
          Customer
        </TabsTrigger>
        <TabsTrigger value="manager">
          <UserCog className="mr-2 h-4 w-4" />
          Manager
        </TabsTrigger>
      </TabsList>
      <TabsContent value="customer">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Continue as a Customer</CardTitle>
            <CardDescription>
              Browse venues, check availability, and book your next event.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full bg-primary hover:bg-primary/90">
              <Link href="/dashboard">
                Proceed as Customer <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="manager">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Manager Login</CardTitle>
            <CardDescription>
              Enter your credentials to access the admin dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="manager@bml.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required />
              </div>
              <Button onClick={handleManagerLogin} className="w-full bg-primary hover:bg-primary/90">
                Login
              </Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
