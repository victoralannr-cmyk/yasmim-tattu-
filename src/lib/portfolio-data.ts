import placeholderImages from '@/lib/placeholder-images.json';

export type Tattoo = {
  id: string;
  style: 'realismo' | 'minimalista' | 'old school' | 'fine line' | 'mandala' | 'aquarela';
  src: string;
  alt: string;
  aiHint: string;
};

const getImage = (id: string) => {
    const img = placeholderImages.placeholderImages.find(p => p.id === id);
    if (!img) {
        throw new Error(`Image with id ${id} not found in placeholder-images.json`);
    }
    return img;
}

export const portfolioImages: Tattoo[] = [
  { 
    id: '1', style: 'realismo', 
    src: getImage('portfolio-1').imageUrl, 
    alt: 'Tatuagem realista de leão no antebraço', 
    aiHint: 'lion tattoo'
  },
  { 
    id: '2', style: 'minimalista', 
    src: 'https://i.postimg.cc/pV6Tszfb/Captura-de-tela-2025-09-30-133154.png', 
    alt: 'Tatuagem de braço', 
    aiHint: 'arm tattoo'
  },
  { 
    id: '3', style: 'old school', 
    src: 'https://i.postimg.cc/yY8G83tq/Captura-de-tela-2025-09-30-133207.png', 
    alt: 'Tatuagem old school', 
    aiHint: 'old school'
  },
  { 
    id: '4', style: 'fine line', 
    src: 'https://i.postimg.cc/5y6r96Nr/Captura-de-tela-2025-09-30-133224.png', 
    alt: 'Tatuagem estilo aquarela', 
    aiHint: 'watercolor tattoo'
  },
  { 
    id: '5', style: 'mandala', 
    src: getImage('portfolio-5').imageUrl, 
    alt: 'Tatuagem de mandala intrincada', 
    aiHint: 'mandala tattoo'
  },
  { 
    id: '6', style: 'old school', 
    src: getImage('portfolio-6').imageUrl, 
    alt: 'Tatuagem old school de um navio', 
    aiHint: 'ship tattoo'
  },
  { 
    id: '7', style: 'realismo', 
    src: getImage('portfolio-7').imageUrl, 
    alt: 'Tatuagem de retrato realista', 
    aiHint: 'portrait tattoo'
  },
  { 
    id: '8', style: 'minimalista', 
    src: getImage('portfolio-8').imageUrl, 
    alt: 'Tatuagem minimalista de uma linha',
    aiHint: 'line tattoo'
  },
  { 
    id: '9', style: 'aquarela', 
    src: 'https://i.postimg.cc/5y6r96Nr/Captura-de-tela-2025-09-30-133224.png', 
    alt: 'Tatuagem estilo aquarela', 
    aiHint: 'watercolor tattoo'
  },
];

    