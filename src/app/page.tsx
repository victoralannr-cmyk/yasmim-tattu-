import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { portfolioImages } from '@/lib/portfolio-data';
import placeholderImages from '@/lib/placeholder-images.json';

const heroImage = placeholderImages.placeholderImages.find(p => p.id === 'hero-artist-action');
const aboutImage = placeholderImages.placeholderImages.find(p => p.id === 'about-artist-photo');

export default function Home() {
  const featuredPortfolio = portfolioImages.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center text-center text-primary-foreground">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex flex-col items-center p-4"
          style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}>
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold text-primary animate-fade-in-down">
            Inked Soul
          </h1>
          <p className="mt-4 text-xl md:text-2xl max-w-2xl animate-fade-in-up delay-300">
            Arte na pele, história na alma.
          </p>
          <Button asChild size="lg" className="mt-8 animate-fade-in-up delay-500">
            <Link href="/agendamento">Agende sua sessão</Link>
          </Button>
        </div>
      </section>

      {/* Featured Portfolio */}
      <section id="portfolio" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-headline text-center text-primary mb-12">
            Portfólio em Destaque
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
            {featuredPortfolio.map((tattoo, index) => (
              <Link href="/portfolio" key={tattoo.id}>
                <Card className="overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-300 group">
                  <CardContent className="p-0">
                    <div className="aspect-square relative">
                      <Image
                        src={tattoo.src}
                        alt={tattoo.alt}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={tattoo.aiHint}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 text-primary-foreground">
                        <p className="font-bold capitalize">{tattoo.style}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/portfolio">Ver Galeria Completa <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-16 md:py-24 bg-card">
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
              <Button asChild className="mt-8">
                <Link href="/sobre">Conheça Mais <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
