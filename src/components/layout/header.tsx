'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Sprout, Home, User, GalleryThumbnails, Calendar, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import FuzzyText from '../ui/fuzzy-text';
import Dock from '../ui/dock';

const navLinks = [
  { href: '/', label: 'INÍCIO', icon: <Home /> },
  { href: '/sobre', label: 'SOBRE', icon: <User /> },
  { href: '/portfolio', label: 'PORTFÓLIO', icon: <GalleryThumbnails /> },
  { href: '/agendamento', label: 'AGENDAMENTO', icon: <Calendar /> },
  { href: '/contato', label: 'CONTATO', icon: <Mail /> },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const NavLink = ({ href, label }: { href: string; label: string }) => {
    const isActive = pathname === href;
    return (
      <Link
        href={href}
        onClick={() => setIsSheetOpen(false)}
        className={cn(
          'text-sm font-medium transition-colors hover:text-primary',
          isActive ? 'text-primary' : 'text-muted-foreground'
        )}
      >
        {label}
      </Link>
    );
  };
  
  const dockItems = navLinks.map(link => ({
    ...link,
    onClick: () => router.push(link.href)
  }));


  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Sprout className="h-6 w-6 text-primary" />
          <div className={cn(
            "text-2xl font-bold",
            "font-headline"
          )}>
            <FuzzyText
              fontSize="1.5rem"
              fontWeight={700}
              fontFamily="Unbounded, sans-serif"
              color="hsl(var(--foreground))"
              baseIntensity={0.1}
              hoverIntensity={0.2}
            >
              Yasmim Tattu
            </FuzzyText>
          </div>
        </Link>
        <nav className="hidden md:flex flex-1 items-center justify-center space-x-6">
          <Dock items={dockItems} />
        </nav>
        <div className="flex flex-1 items-center justify-end md:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col space-y-4 p-4">
                <Link href="/" className="mb-4 flex items-center space-x-2" onClick={() => setIsSheetOpen(false)}>
                   <Sprout className="h-6 w-6 text-primary" />
                   <span className={cn(
                      "text-2xl font-bold",
                      "text-vintage-effect font-headline"
                   )}>Yasmim Tattu</span>
                </Link>
                {navLinks.map((link) => (
                  <NavLink key={`mobile-${link.href}`} {...link} />
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
