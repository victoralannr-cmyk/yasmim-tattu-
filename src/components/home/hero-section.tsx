'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import placeholderImages from '@/lib/placeholder-images.json';
import { cn } from '@/lib/utils';

const heroImage = placeholderImages.placeholderImages.find(p => p.id === 'hero-artist-action');

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isClient, setIsClient] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsClient(true);
    const handleMouseMove = (event: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const maskStyle = isClient ? {
    '--mouse-x': `${mousePosition.x}px`,
    '--mouse-y': `${mousePosition.y}px`,
    maskImage: 'radial-gradient(300px at var(--mouse-x) var(--mouse-y), white, transparent)',
    WebkitMaskImage: 'radial-gradient(300px at var(--mouse-x) var(--mouse-y), white, transparent)',
  } : {};

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-center text-center overflow-hidden"
    >
      {/* Background static text */}
      <div className="absolute inset-0 flex items-center justify-center z-0">
        <h1 className="font-headline text-[24vw] lg:text-[18vw] font-black text-secondary select-none">
          Inked Soul
        </h1>
      </div>

      {/* Foreground interactive text layer */}
      <div
        className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
        style={maskStyle}
      >
        <h1 className="font-headline text-[24vw] lg:text-[18vw] font-black text-primary select-none">
          Inked Soul
        </h1>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center p-4">
        <p className="mt-4 text-lg md:text-xl max-w-2xl text-primary-foreground animate-fade-in-up delay-300">
          Arte na pele, história na alma.
        </p>
        <Button asChild size="lg" className="mt-8 animate-fade-in-up delay-500">
          <Link href="/agendamento">Agende sua sessão</Link>
        </Button>
      </div>
    </section>
  );
}
