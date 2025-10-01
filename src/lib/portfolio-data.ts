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
    src: 'https://i.postimg.cc/k4JjwC8F/Captura-de-tela-2025-10-01-194241.png',
    alt: 'Tatuagem old school', 
    aiHint: 'old school tattoo',
    width: 1080,
    height: 1080
  },
  { 
    id: '2', style: 'minimalista', 
    src: 'https://i.postimg.cc/8CH47Y3p/Captura-de-tela-2025-10-01-194317.png', 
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
    id: '4', style: 'aquarela', 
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
  {
    id: '10',
    style: 'realismo',
    src: 'https://images.unsplash.com/photo-1599446009958-3b1a204c3ce4?w=800&q=80',
    alt: 'Tatuagem de tigre realista no braço',
    aiHint: 'tiger tattoo',
    width: 800,
    height: 1000
  },
  {
    id: '11',
    style: 'fine line',
    src: 'https://images.unsplash.com/photo-1616445582938-09a8a38183a8?w=800&q=80',
    alt: 'Tatuagem fine line de uma flor no pulso',
    aiHint: 'flower tattoo',
    width: 800,
    height: 1200
  },
  {
    id: '12',
    style: 'old school',
    src: 'https://images.unsplash.com/photo-1583088622155-23f82a7406a1?w=800&q=80',
    alt: 'Tatuagem old school de uma adaga e uma rosa',
    aiHint: 'dagger rose',
    width: 800,
    height: 1000
  },
  {
    id: '13',
    style: 'aquarela',
    src: 'https://images.unsplash.com/photo-1621873495862-1a1de0995c26?w=800&q=80',
    alt: 'Tatuagem em aquarela de um pássaro',
    aiHint: 'bird tattoo',
    width: 800,
    height: 1200
  }
];
