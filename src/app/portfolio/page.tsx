import { portfolioImages } from '@/lib/portfolio-data';
import PortfolioGallery from '@/components/portfolio/portfolio-gallery';

export const metadata = {
  title: 'Portfólio - Yasmim Tattu',
  description: 'Explore nossa galeria de tatuagens. Encontre inspiração em estilos como realismo, minimalista, old school e muito mais.',
};

export default function PortfolioPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-headline text-primary">Nosso Portfólio</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Navegue por uma seleção dos nossos trabalhos. Cada tatuagem é uma colaboração única entre a artista e o cliente.
        </p>
      </div>
      <PortfolioGallery tattoos={portfolioImages} />
    </div>
  );
}
