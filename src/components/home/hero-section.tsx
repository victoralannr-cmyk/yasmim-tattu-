'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Sprout } from 'lucide-react';
import { CustomButton } from '@/components/ui/custom-button';
import SynthwaveAnimation from '../layout/synthwave-animation';
import AnimatedBorderButton from '../ui/animated-border-button';
import ShinyButton from '../ui/shiny-button';

export default function HeroSection() {
  return (
    <section
      className="relative h-[calc(100vh-56px)] w-full flex items-center justify-center text-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0 opacity-40">
        <SynthwaveAnimation />
      </div>
      <div className="absolute inset-0 h-full w-full bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_30%,black)]" />


      {/* Content */}
      <div className="relative z-20 flex flex-col items-center p-4">
        <div className="flex items-center justify-center mb-4">
          <Sprout className="h-10 w-10 text-primary" />
        </div>
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-black text-primary tracking-tight">
          Yasmim Tattu
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl text-muted-foreground animate-fade-in-up delay-300">
          Arte na pele, história na alma.
        </p>
        <Link href="/agendamento" className='mt-8 animate-fade-in-up delay-500'>
          <ShinyButton>
            Agendar Sessão
          </ShinyButton>
        </Link>
      </div>
    </section>
  );
}
