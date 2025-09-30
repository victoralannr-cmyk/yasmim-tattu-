'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Sprout } from 'lucide-react';
import { CustomButton } from '@/components/ui/custom-button';
import SynthwaveAnimation from '../layout/synthwave-animation';
import RotatingText from '../ui/rotating-text';

export default function HeroSection() {
  return (
    <section
      className="relative h-[calc(100vh-56px)] w-full flex items-center justify-start text-left overflow-hidden"
    >
      <div className="absolute inset-0 z-0 opacity-40">
        <SynthwaveAnimation />
      </div>
      <div className="absolute inset-0 h-full w-full bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_30%,black)]" />


      {/* Content */}
      <div className="relative z-20 flex flex-col items-start p-4 md:p-8 lg:p-12 container mx-auto">
        <div className={cn(
          "w-full h-64",
        )}>
           <RotatingText
            texts={['Yasmim Tattu']}
            mainClassName="text-6xl md:text-8xl font-headline uppercase"
            loop={false}
            auto={false}
            staggerDuration={0.05}
           />
        </div>
        <p className="mt-4 text-lg md:text-xl max-w-2xl text-muted-foreground animate-fade-in-up delay-300">
          Arte na pele, história na alma.
        </p>
        <Link href="/agendamento" className='mt-8 animate-fade-in-up delay-500'>
          <CustomButton>
            Agendar Sessão
          </CustomButton>
        </Link>
      </div>
    </section>
  );
}
