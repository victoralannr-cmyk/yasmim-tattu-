
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CircleCheckBig, Gem, Paintbrush, WandSparkles, Star } from 'lucide-react';
import { portfolioImages } from '@/lib/portfolio-data';
import placeholderImages from '@/lib/placeholder-images.json';
import HeroSection from '@/components/home/hero-section';
import { cn } from '@/lib/utils';
import { CustomButton } from '@/components/ui/custom-button';
import BlurText from '@/components/ui/blur-text';

const aboutArtistImage = placeholderImages.placeholderImages.find(p => p.id === 'about-artist-photo-2');
const aboutBgImage = placeholderImages.placeholderImages.find(p => p.id === 'background-about-us');
const blackworkImage = placeholderImages.placeholderImages.find(p => p.id === 'service-blackwork');
const finelineImage = placeholderImages.placeholderImages.find(p => p.id === 'service-fineline');
const letteringImage = placeholderImages.placeholderImages.find(p => p.id === 'service-lettering');
const smallImage = placeholderImages.placeholderImages.find(p => p.id === 'service-small');

const services = [
  {
    icon: blackworkImage && <Image src={blackworkImage.imageUrl} alt={blackworkImage.description} layout="fill" objectFit="cover" className="opacity-80 group-hover:opacity-100 transition-opacity" data-ai-hint={blackworkImage.imageHint} />,
    title: 'Blackwork Autêntico',
    description: 'Arte em preto sólido, com impacto e exclusividade.',
    link: '/agendamento'
  },
  {
    icon: finelineImage && <Image src={finelineImage.imageUrl} alt={finelineImage.description} layout="fill" objectFit="cover" className="opacity-80 group-hover:opacity-100 transition-opacity" data-ai-hint={finelineImage.imageHint} />,
    title: 'Fine Line Delicado',
    description: 'Traços finos e precisos para tatuagens elegantes e minimalistas.',
    link: '/agendamento'
  },
  {
    icon: letteringImage && <Image src={letteringImage.imageUrl} alt={letteringImage.description} layout="fill" objectFit="cover" className="opacity-80 group-hover:opacity-100 transition-opacity" data-ai-hint={letteringImage.imageHint} />,
    title: 'Lettering & Frases',
    description: 'Escritas personalizadas, com significado e estilo único.',
    link: '/agendamento'
  },
  {
    icon: smallImage && <Image src={smallImage.imageUrl} alt={smallImage.description} layout="fill" objectFit="cover" className="opacity-80 group-hover:opacity-100 transition-opacity" data-ai-hint={smallImage.imageHint} />,
    title: 'Pequenas Tatuagens',
    description: 'Detalhes sutis e únicos, perfeitos para a primeira tattoo.',
    link: '/agendamento'
  }
];

const differentiators = [
    "Especialista em Blackwork e Fine Line",
    "Criações com identidade e propósito",
    "Design exclusivo e original",
    "Ambiente seguro e acolhedor",
    "Técnica impecável e precisa"
];

export default function Home() {
  const featuredPortfolio = portfolioImages.slice(0, 6);
  
  return (
    <div className="flex flex-col">
      <HeroSection />

      {/* About Section */}
      <section id="sobre" className="relative py-16 md:py-24 bg-card overflow-hidden">
         {aboutBgImage && (
            <Image
              src={aboutBgImage.imageUrl}
              alt={aboutBgImage.description}
              fill
              className="object-cover"
              data-ai-hint={aboutBgImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/70"></div>
          <div className="container mx-auto px-4 relative">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="md:w-1/2">
                <div className="relative aspect-square max-w-md mx-auto md:max-w-none w-full rounded-lg overflow-hidden shadow-2xl">
                   {aboutArtistImage && (
                      <Image
                        src={aboutArtistImage.imageUrl}
                        alt={aboutArtistImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={aboutArtistImage.imageHint}
                      />
                    )}
                </div>
              </div>
              <div className="md:w-1/2 text-center md:text-left">
                 <BlurText
                    text="Conheça Meu Trabalho"
                    className="text-4xl md:text-5xl font-headline text-primary mb-8 justify-center md:justify-start"
                 />
                <p className="mb-8 text-lg text-muted-foreground space-y-4">
                  <span>Arte na pele com identidade e propósito.</span><br/>
                  <span>Com anos de experiência no estilo Blackwork e Fine Line, transformo ideias em tatuagens que carregam força, atitude e sofisticação. Minha inspiração vem da rua, da autenticidade e da expressão individual, sempre com um toque de elegância e técnica impecável. Cada traço é pensado para marcar histórias únicas e eternizar momentos em arte. Se você busca estilo, originalidade e uma tatuagem feita com precisão, está no lugar certo.</span>
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 max-w-2xl mx-auto md:mx-0">
                    {differentiators.map((text, index) => (
                        <li key={index} className="flex items-center justify-center sm:justify-start">
                            <CircleCheckBig className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                            <span className="text-muted-foreground">{text}</span>
                        </li>
                    ))}
                </ul>
              </div>
            </div>
          </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-12">
              <p className="flex items-center justify-center text-lg text-primary font-semibold tracking-wider">
                  <Star className="h-4 w-4 mr-2" />
                  Yasmin Macedo – 5 anos de experiência
                  <Star className="h-4 w-4 ml-2" />
              </p>
              <p className="text-muted-foreground mt-2">Blackwork & Fine Line • Atendimento com horário marcado • Crateús</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="bg-card border-border/60 text-center flex flex-col group overflow-hidden rounded-lg shadow-lg hover:shadow-primary/20 transition-all duration-300">
                <CardHeader className="p-0 relative h-48 w-full">
                  {service.icon}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                </CardHeader>
                <CardContent className="p-6 flex flex-col flex-grow items-center justify-center">
                  <CardTitle className="text-2xl font-headline text-foreground mb-3">{service.title}</CardTitle>
                  <p className="text-muted-foreground flex-grow">{service.description}</p>
                   <Button asChild className="mt-6 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full px-8">
                      <Link href={service.link}>Agende sua sessão</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Portfolio */}
      <section id="portfolio" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
           <BlurText
              text="Portfólio em Destaque"
              className="text-4xl md:text-5xl font-headline text-primary mb-12 justify-center"
            />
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
                <Button variant="outline" size="lg">
                  Ver Galeria Completa
                </Button>
              </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

    