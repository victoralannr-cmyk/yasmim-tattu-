import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import placeholderImages from '@/lib/placeholder-images.json';
import { CheckCircle } from 'lucide-react';
import { CustomButton } from '@/components/ui/custom-button';

const aboutImage = placeholderImages.placeholderImages.find(p => p.id === 'about-artist-photo');

const differentiators = [
    "Atendimento Personalizado e Exclusivo",
    "Materiais de Alta Qualidade e Totalmente Descartáveis",
    "Ambiente Aconchegante e Seguro",
    "Criação de Artes Únicas e Sob Medida"
]

export default function SobrePage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-headline text-primary">Alma por Trás da Arte</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Conheça a paixão, a técnica e a história que dão vida a cada tatuagem.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="lg:order-last">
            <div className="relative aspect-square max-w-md mx-auto lg:max-w-none w-full rounded-lg overflow-hidden shadow-2xl">
            {aboutImage && (
                <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="object-cover"
                data-ai-hint={aboutImage.imageHint}
                />
            )}
            </div>
        </div>
        <div>
          <h2 className="text-3xl font-headline text-primary mb-4">Minha Jornada</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Desde pequena, a arte tem sido minha forma de expressão. O que começou com lápis e papel evoluiu para uma paixão pela arte corporal, um fascínio pela forma como a tinta pode contar histórias e marcar momentos na pele das pessoas.
            </p>
            <p>
              Com mais de dez anos de experiência, busquei aprimoramento contínuo, estudando com mestres da tatuagem e desenvolvendo um estilo que une a precisão técnica do realismo com a delicadeza do fine line. Para mim, cada tatuagem é uma colaboração, um projeto de confiança e criatividade.
            </p>
            <p>
              Meu objetivo é criar um espaço seguro e acolhedor onde suas ideias possam florescer e se transformar em uma arte que você levará com orgulho para o resto da vida.
            </p>
          </div>

          <h3 className="text-2xl font-headline text-primary mt-8 mb-4">Nossos Diferenciais</h3>
          <ul className="space-y-3">
              {differentiators.map((text, index) => (
                  <li key={index} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                      <span className="text-muted-foreground">{text}</span>
                  </li>
              ))}
          </ul>

          <CustomButton asChild className="mt-8">
            <Link href="/agendamento">Vamos criar juntos?</Link>
          </CustomButton>
        </div>
      </div>
    </div>
  );
}
