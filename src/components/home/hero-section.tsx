'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Sprout } from 'lucide-react';
import { CustomButton } from '@/components/ui/custom-button';

function Spotlight({
  className,
  ...props
}: React.HTMLProps<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'pointer-events-none absolute z-10 h-full w-full opacity-20',
        className
      )}
      {...props}
    >
        <div className="absolute top-1/2 left-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2">
            <div
            style={{
                background:
                'conic-gradient(from 90deg at 50% 50%,#00000000 0%,hsl(var(--primary)) 30%,#00000000 50%)',
            }}
            className="absolute bottom-0 left-[-50%] h-[200%] w-[200%] animate-[spin_10s_linear_infinite]"
            />
        </div>
        <div className="absolute inset-0 h-full w-full bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_30%,black)]" />
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      className="relative h-[calc(100vh-56px)] w-full flex items-center justify-center text-center overflow-hidden"
    >
      <Spotlight />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center p-4">
        <div className="flex items-center justify-center mb-4">
          <Sprout className="h-10 w-10 text-primary" />
        </div>
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-black text-primary-foreground tracking-tight">
          Inked Soul
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl text-muted-foreground animate-fade-in-up delay-300">
          Arte na pele, história na alma.
        </p>
        <CustomButton asChild className="mt-8 animate-fade-in-up delay-500">
          <Link href="/agendamento">Agende sua sessão</Link>
        </CustomButton>
      </div>
    </section>
  );
}
