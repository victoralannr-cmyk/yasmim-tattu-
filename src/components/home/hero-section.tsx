'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

function AuroraBackground({
  className,
  ...props
}: React.HTMLProps<HTMLDivElement>) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const x = mousePosition.x;
  const y = mousePosition.y;

  return (
    <div
      className={cn(
        'pointer-events-none absolute -inset-px opacity-20 transition duration-300',
        className
      )}
      style={{
        background: `radial-gradient(400px at ${x}px ${y}px, hsl(var(--primary) / 0.2), transparent 80%)`,
      }}
      {...props}
    />
  );
}

export default function HeroSection() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  return (
    <section
      className="relative h-screen w-full flex items-center justify-center text-center overflow-hidden"
    >
      <AuroraBackground />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center p-4">
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-black text-primary-foreground tracking-tighter">
          Inked Soul
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl text-muted-foreground animate-fade-in-up delay-300">
          Arte na pele, história na alma.
        </p>
        <Button asChild size="lg" className="mt-8 animate-fade-in-up delay-500">
          <Link href="/agendamento">Agende sua sessão</Link>
        </Button>
      </div>
    </section>
  );
}
