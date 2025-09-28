
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { portfolioImages } from '@/lib/portfolio-data';
import placeholderImages from '@/lib/placeholder-images.json';
import HeroSection from '@/components/home/hero-section';
import { cn } from '@/lib/utils';
import { CustomButton } from '@/components/ui/custom-button';

const aboutImage = placeholderImages.placeholderImages.find(p => p.id === 'about-artist-photo');

export default function Home() {
  const featuredPortfolio = portfolioImages.slice(0, 6);
  
  return (
    <div className="flex flex-col">
      <HeroSection />

      {/* New empty section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          {/* This section is intentionally left empty. */}
        </div>
      </section>

      {/* Featured Portfolio */}
      <section id="portfolio" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-headline text-center text-primary mb-12">
            Portfólio em Destaque
          </h2>
          <div className="relative w-full overflow-hidden">
            <div className="flex animate-marquee hover:pause">
              {[...featuredPortfolio, ...featuredPortfolio].map((tattoo, index) => (
                <div key={`${tattoo.id}-${index}`} className="flex-shrink-0 w-80 md:w-96 mx-4">
                  <Link href="/portfolio">
                    <Card className="overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-300 group rounded-lg">
                      <CardContent className="p-0">
                        <div className='relative w-full aspect-[3/4]'>
                          <Image
                            src={tattoo.src}
                            alt={tattoo.alt}
                            fill
                            className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                            data-ai-hint={tattoo.aiHint}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
                          <div className="absolute bottom-0 left-0 p-6 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out transform translate-y-4 group-hover:translate-y-0">
                            <h3 className="font-bold text-xl capitalize drop-shadow-md">{tattoo.alt}</h3>
                            <p className="text-sm uppercase tracking-widest text-primary font-semibold">{tattoo.style}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </div>
              ))}
            </div>
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-card via-transparent to-card" />
          </div>
          <div className="text-center mt-16">
             <Link href="/portfolio">
                <CustomButton>
                  Ver Galeria Completa
                </CustomButton>
              </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
            <div className="w-full md:w-1/3">
              {aboutImage && (
                 <div className="aspect-square relative rounded-lg overflow-hidden shadow-2xl">
                  <Image
                    src={aboutImage.imageUrl}
                    alt={aboutImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={aboutImage.imageHint}
                  />
                 </div>
              )}
            </div>
            <div className="w-full md:w-2/3 text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-headline text-primary">
                Sobre a Artista
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Com mais de uma década de experiência, nossa artista combina técnica apurada e sensibilidade para criar tatuagens que são verdadeiras obras de arte. Especializada em realismo e fine line, ela transforma suas ideias em traços eternos que contam sua história.
              </p>
              <CustomButton asChild className="mt-8">
                <Link href="/sobre">Conheça Mais <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </CustomButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
