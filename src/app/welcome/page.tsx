import { LoginForm } from '@/components/login-form';
import { Logo } from '@/components/logo';

export default function WelcomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mb-8 text-center">
        <Logo className="h-20 w-auto mx-auto text-primary mb-4" />
        <h1 className="text-4xl font-headline text-primary">Welcome to BML Events</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Your premier choice for Banquets, Marquees, and Lawns.
        </p>
      </div>
      <LoginForm />
    </div>
  );
}
