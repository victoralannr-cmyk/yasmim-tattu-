import placeholderImages from '@/lib/placeholder-images.json';

export type Tattoo = {
  id: string;
  style: 'realismo' | 'minimalista' | 'old school' | 'fine line' | 'mandala' | 'aquarela';
  src: string;
  alt: string;
  aiHint: string;
  width: number;
  height: number;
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
    id: '1', style: 'old school', 
    src: 'https://i.postimg.cc/yY8G83tq/Captura-de-tela-2025-09-30-133207.png',
    alt: 'Tatuagem old school', 
    aiHint: 'old school tattoo',
    width: 1080,
    height: 1080
  },
  { 
    id: '2', style: 'minimalista', 
    src: 'https://i.postimg.cc/pV6Tszfb/Captura-de-tela-2025-09-30-133154.png', 
    alt: 'Tatuagem de braço', 
    aiHint: 'arm tattoo',
    width: 1080,
    height: 1350
  },
  { 
    id: '3', style: 'old school', 
    src: 'https://i.postimg.cc/yY8G83tq/Captura-de-tela-2025-09-30-133207.png',
    alt: 'Tatuagem old school', 
    aiHint: 'old school',
    width: 1080,
    height: 1080
  },
  { 
    id: '4', style: 'fine line', 
    src: 'https://i.postimg.cc/5y6r96Nr/Captura-de-tela-2025-09-30-133224.png',
    alt: 'Tatuagem estilo aquarela', 
    aiHint: 'watercolor tattoo',
    width: 1080,
    height: 1350
  },
  { 
    id: '5', style: 'mandala', 
    src: getImage('portfolio-5').imageUrl, 
    alt: 'Tatuagem de mandala intrincada', 
    aiHint: 'mandala tattoo',
    width: 1080,
    height: 1350
  },
  { 
    id: '6', style: 'old school', 
    src: getImage('portfolio-6').imageUrl, 
    alt: 'Tatuagem old school de um navio', 
    aiHint: 'ship tattoo',
    width: 1080,
    height: 1080
  },
  { 
    id: '7', style: 'realismo', 
    src: getImage('portfolio-7').imageUrl, 
    alt: 'Tatuagem de retrato realista', 
    aiHint: 'portrait tattoo',
    width: 1080,
    height: 1350
  },
  { 
    id: '8', style: 'minimalista', 
    src: getImage('portfolio-8').imageUrl, 
    alt: 'Tatuagem minimalista de uma linha',
    aiHint: 'line tattoo',
    width: 1080,
    height: 1080
  },
  { 
    id: '9', style: 'aquarela', 
    src: 'https://i.postimg.cc/5y6r96Nr/Captura-de-tela-2025-09-30-133224.png',
    alt: 'Tatuagem estilo aquarela', 
    aiHint: 'watercolor tattoo',
    width: 1080,
    height: 1350
  },
];
