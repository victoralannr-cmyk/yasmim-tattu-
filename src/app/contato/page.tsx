import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CustomButton } from '@/components/ui/custom-button';
import { Instagram, Facebook, MapPin, Mail, Phone } from 'lucide-react';

const socialLinks = [
  {
    href: 'https://instagram.com',
    icon: <Instagram className="h-6 w-6" />,
    name: 'Instagram',
  },
  {
    href: 'https://facebook.com',
    icon: <Facebook className="h-6 w-6" />,
    name: 'Facebook',
  },
  {
    href: 'https://tiktok.com',
    icon: (
      <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.05-4.84-.95-6.6-2.8-1.7-1.8-2.61-4.17-2.61-6.61a7.83 7.83 0 012.02-5.18c2.11-2.2 5.04-3.2 8.08-2.91v4.02c-1.1.18-2.18.63-3.1 1.33-.81.63-1.42 1.46-1.82 2.43a3.76 3.76 0 00-.23 1.91c.13.7.39 1.39.78 1.99.55.82 1.44 1.4 2.5 1.58.91.13 1.83-.19 2.59-.69.6-.4 1.03-.99 1.28-1.69.13-.35.19-.72.2-1.09.01-1.38.01-2.75.01-4.13z" />
      </svg>
    ),
    name: 'TikTok',
  },
];

export const metadata = {
  title: 'Contato - Inked Soul',
  description: 'Entre em contato, visite nosso estúdio. Encontre nosso endereço, redes sociais e canais de comunicação.',
};

export default function ContatoPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-headline text-primary">Entre em Contato</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Estamos aqui para tirar suas dúvidas e ajudar a transformar sua ideia em realidade.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-headline text-primary mb-4">Nosso Estúdio</h2>
            <div className="flex items-start space-x-4">
              <MapPin className="h-6 w-6 mt-1 text-primary flex-shrink-0" />
              <div>
                <p className="font-semibold">Rua da Inspiração, 123 - Sala 4</p>
                <p className="text-muted-foreground">Bairro da Arte, São Paulo - SP</p>
                <p className="text-muted-foreground">CEP: 01234-567</p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-headline text-primary mb-4">Canais de Atendimento</h2>
             <div className="flex items-center space-x-4 mb-4">
              <Mail className="h-6 w-6 text-primary flex-shrink-0" />
              <Link href="mailto:contato@inkedsoul.com" className="hover:text-primary transition-colors">
                contato@inkedsoul.com
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Phone className="h-6 w-6 text-primary flex-shrink-0" />
              <Link href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                (11) 99999-9999 (WhatsApp)
              </Link>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-headline text-primary mb-4">Redes Sociais</h2>
            <div className="flex space-x-6">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>
        
        {/* Map Placeholder */}
        <div className="w-full h-80 md:h-full bg-card rounded-lg overflow-hidden flex items-center justify-center">
            <div className="w-full h-full bg-cover bg-center opacity-50" style={{backgroundImage: "url('https://open.mapquestapi.com/staticmap/v5/map?key=YOUR_API_KEY&center=-23.5505,-46.6333&size=800,600@2x&zoom=14&type=dark')"}}>
            </div>
             <div className="absolute text-center">
                <p className="font-bold text-lg">Mapa em breve</p>
                <Button variant="link" asChild><a href="https://www.google.com/maps/search/?api=1&query=-23.5505,-46.6333" target="_blank" rel="noopener noreferrer">Abrir no Google Maps</a></Button>
            </div>
        </div>
      </div>
    </div>
  );
}
