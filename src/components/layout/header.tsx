'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import FuzzyText from '../ui/fuzzy-text';

export default function Header() {

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-center">
        <Link href="/" className="flex items-center space-x-4">
          <div className="loader h-6 w-6 scale-50"></div>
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
      </div>
    </header>
  );
}
