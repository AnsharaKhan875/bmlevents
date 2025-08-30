import Link from 'next/link';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-10">
        <nav className="flex w-full items-center gap-6 text-lg font-medium md:text-sm">
          <Link
            href="/admin/dashboard"
            className="flex items-center gap-2 text-lg font-semibold"
          >
            <Logo className="h-8 w-auto text-primary" />
            <span className="sr-only">BML Events</span>
          </Link>
          <Link
            href="/admin/dashboard"
            className="font-bold text-foreground"
          >
            Admin Dashboard
          </Link>
          <div className="ml-auto">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/welcome">
                    <LogOut className="h-5 w-5" />
                </Link>
            </Button>
          </div>
        </nav>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        {children}
      </main>
    </div>
  );
}
