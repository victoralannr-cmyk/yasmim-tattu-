'use client';

import { useEffect, useState } from 'react';
import MetallicPaint, { parseLogoImage } from '../ui/metallic-paint';
import { Skeleton } from '../ui/skeleton';

const LOGO_URL = 'https://i.postimg.cc/0yPxhFK5/e0a305d37d7df5720b7f2bdd8556cdc7.jpg';

export default function HeroLogo() {
  const [imageData, setImageData] = useState<ImageData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function processImage() {
      try {
        setIsLoading(true);
        const response = await fetch(LOGO_URL);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const blob = await response.blob();
        const { imageData: parsedImageData } = await parseLogoImage(blob);
        setImageData(parsedImageData);
      } catch (error) {
        console.error('Failed to process logo image:', error);
      } finally {
        setIsLoading(false);
      }
    }

    processImage();
  }, []);

  if (isLoading) {
    return <Skeleton className="w-full h-full" />;
  }

  if (!imageData) {
    return <div className='text-3xl'>Error loading logo.</div>;
  }

  return <MetallicPaint imageData={imageData} />;
}
