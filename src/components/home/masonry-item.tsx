'use client';
import { useEffect, useState } from 'react';
import MetallicPaint, { parseLogoImage } from '../ui/metallic-paint';
import Image from 'next/image';

export default function MasonryItem({ src, alt, width, height }: { src: string; alt: string; width: number; height: number; }) {
  const [imageData, setImageData] = useState<ImageData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const processImage = async () => {
      try {
        const response = await fetch(src, { mode: 'cors' });
        if (!response.ok) {
           throw new Error(`Failed to fetch image from ${src}`);
        }

        const blob = await response.blob();
        const { imageData } = await parseLogoImage(blob);
        setImageData(imageData);
      } catch (error) {
        console.error('Error processing image for metallic paint effect:', error);
        setError(true);
      }
    };

    processImage();
  }, [src]);

  if (error) {
    return <Image src={src} alt={alt} width={width} height={height} className="w-full h-full object-cover" />;
  }

  if (!imageData) {
    return (
        <div className="w-full h-full bg-muted animate-pulse rounded-lg" />
    );
  }

  return <MetallicPaint imageData={imageData} />;
}
