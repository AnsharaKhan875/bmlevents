
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import {
  Building2,
  CalendarCheck,
  ConciergeBell,
  Home,
  Info,
  LifeBuoy,
  LogIn,
  PanelLeft,
  Tent,
  Utensils,
  Wind,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const navItems = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/banquets', label: 'Banquets', icon: Building2 },
  { href: '/marquees', label: 'Marquees', icon: Tent },
  { href: '/lawns', label: 'Lawns', icon: Wind },
  { href: '/catering', label: 'Catering', icon: Utensils },
  { href: '/services', label: 'Our Services', icon: ConciergeBell },
  { href: '/about', label: 'About Us', icon: Info },
  { href: '/booking', label: 'Book Now', icon: CalendarCheck },
  { href: '/services', label: 'Contact Us', icon: LifeBuoy },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Link href="/dashboard" className="flex items-center gap-2">
              <Logo className="h-8 w-auto text-primary" />
              <span className="font-headline text-2xl text-primary">BML</span>
            </Link>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href && item.label !== 'Contact Us' && item.label !== 'Our Services'}
                  className="w-full justify-start"
                >
                  <Link href={item.href}>
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center gap-3 p-2 border-t">
             <Avatar>
                <AvatarImage src="https://picsum.photos/100" alt="@guest" />
                <AvatarFallback>G</AvatarFallback>
            </Avatar>
            <div className='overflow-hidden'>
                <p className="font-semibold text-sm truncate">Guest User</p>
                <Link href="/login" className="flex items-center text-sm text-primary hover:underline">
                    Login <LogIn className="ml-1 h-3 w-3" />
                </Link>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-background/50 px-6 backdrop-blur-sm sticky top-0 z-30">
            <div className="md:hidden">
                <SidebarTrigger>
                    <PanelLeft className="h-6 w-6" />
                </SidebarTrigger>
            </div>
          <div className="flex-1">
            {/* Header content like search can go here */}
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
