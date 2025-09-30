

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CircleCheckBig, Gem, Paintbrush, WandSparkles, Star, MessageCircle } from 'lucide-react';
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
    "5 Anos de experiência"
];

export default function Home() {
  const featuredPortfolio = portfolioImages.slice(0, 6);
  
  const WhatsAppIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 fill-current">
      <title>WhatsApp</title>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );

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
            <div className="grid md:grid-cols-2 gap-12 items-center">
               <div className="relative h-[600px] max-w-md mx-auto md:max-w-none w-full rounded-lg overflow-hidden shadow-2xl">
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
              <div className="text-center md:text-left">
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
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
              <p className="flex items-center justify-center text-lg text-primary font-semibold tracking-wider">
                  <Star className="h-4 w-4 mr-2" />
                  Estúdio Yasmim Macedo
                  <Star className="h-4 w-4 ml-2" />
              </p>
              <p className="text-muted-foreground mt-2">Blackwork & Fine Line • Atendimento com horário marcado • Crateús</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              {/* Espaço para descrição */}
              <h2 className="text-3xl font-headline text-primary mb-4">Nossos Serviços</h2>
                <p className="text-muted-foreground mb-4">
                  Aqui você pode adicionar uma descrição sobre seus serviços. Fale sobre seus estilos, o processo de criação e o que os clientes podem esperar ao agendar uma sessão com você.
                </p>
                 <Button asChild className="mt-6 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full px-8">
                    <Link href="/agendamento">Agende sua sessão</Link>
                </Button>
            </div>
            <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-2xl">
              {blackworkImage && (
                <Image
                  src={blackworkImage.imageUrl}
                  alt={blackworkImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={blackworkImage.imageHint}
                />
              )}
            </div>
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
             <Link href="/portfolio" className="mb-4 inline-block">
                <Button variant="outline" size="lg">
                  Ver Galeria Completa
                </Button>
              </Link>
              <div className="mt-4">
                <Link
                  href="https://wa.me/5511999999999" // Replace with actual WhatsApp number
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                >
                  <WhatsAppIcon />
                  entre em contato comigo
                </Link>
              </div>
          </div>
        </div>
      </section>
    </div>
  );
}
