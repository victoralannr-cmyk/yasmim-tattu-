
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Gem, Paintbrush, WandSparkles } from 'lucide-react';
import { portfolioImages } from '@/lib/portfolio-data';
import placeholderImages from '@/lib/placeholder-images.json';
import HeroSection from '@/components/home/hero-section';
import { cn } from '@/lib/utils';
import { CustomButton } from '@/components/ui/custom-button';

const aboutImage = placeholderImages.placeholderImages.find(p => p.id === 'about-artist-photo');

const services = [
  {
    icon: <WandSparkles className="h-10 w-10 text-primary" />,
    title: 'TATUAGENS EXCLUSIVAS',
    description: 'Criação de desenhos únicos e personalizados, desenvolvidos especialmente para você.',
    link: '/portfolio'
  },
  {
    icon: <Paintbrush className="h-10 w-10 text-primary" />,
    title: 'REFORMAS E COBERTURAS',
    description: 'Transforme tatuagens antigas ou indesejadas em novas obras de arte.',
    link: '/portfolio'
  },
  {
    icon: <Gem className="h-10 w-10 text-primary" />,
    title: 'PIERCING E AFTERCARE',
    description: 'Aplicação de piercings com segurança e joias de alta qualidade, além de orientação para cuidados.',
    link: '/contato'
  }
];

const differentiators = [
    "40 anos de tradição",
    "Reconhecimento internacional",
    "Criações autorais exclusivas",
    "Ambiente seguro e acolhedor",
    "Autorizado pela ANVISA"
];

export default function Home() {
  const featuredPortfolio = portfolioImages.slice(0, 6);
  
  return (
    <div className="flex flex-col">
      <HeroSection />

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-headline text-center text-primary mb-12">
            CONHEÇA OS NOSSOS SERVIÇOS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <Card key={service.title} className="bg-card border-border/60 text-center flex flex-col items-center p-8 rounded-lg shadow-lg hover:shadow-primary/20 transition-shadow duration-300">
                <CardHeader className="p-0 mb-4">
                  {service.icon}
                </CardHeader>
                <CardTitle className="text-xl font-headline text-foreground mb-3">{service.title}</CardTitle>
                <CardContent className="p-0 flex-grow">
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
                <CustomButton asChild className="mt-6">
                  <Link href={service.link}>Saiba Mais</Link>
                </CustomButton>
              </Card>
            ))}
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
              <h2 className="text-4xl md:text-5xl font-headline text-primary mb-6">
                SOBRE NÓS
              </h2>
              <p className="mb-8 text-lg text-muted-foreground">
                Muito além de um estúdio, a Led's Tattoo é um ícone da tatuagem na América Latina. Fundada por Sérgio Leds em 1982, une arte, segurança e inovação em Moema, São Paulo. Com mais de 40 anos de tradição, o estúdio oferece criações autorais, tatuagem estética reparadora, além de remoção a laser e piercing profissional com equipe especializada.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                  {differentiators.map((text, index) => (
                      <li key={index} className="flex items-center">
                          <CheckCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                          <span className="text-muted-foreground">{text}</span>
                      </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Portfolio */}
      <section id="portfolio" className="py-16 md:py-24 bg-background">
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
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-background via-transparent to-background" />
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
    </div>
  );
}
