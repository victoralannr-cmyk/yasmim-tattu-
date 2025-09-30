'use client';
import { useEffect, useState } from 'react';
import MetallicPaint, { parseLogoImage } from '../ui/metallic-paint';

export default function MasonryItem({ src }: { src: string }) {
  const [imageData, setImageData] = useState<ImageData | null>(null);

  useEffect(() => {
    const processImage = async () => {
      try {
        const response = await fetch(src);
        if (!response.ok) {
          // Try with a proxy for CORS issues
          const proxyUrl = `https://cors-anywhere.herokuapp.com/${src}`;
          const proxyResponse = await fetch(proxyUrl);
          if (!proxyResponse.ok) {
            throw new Error(`Failed to fetch image from ${src} and proxy`);
          }
          const blob = await proxyResponse.blob();
          const { imageData } = await parseLogoImage(blob);
          setImageData(imageData);
          return;
        }

        const blob = await response.blob();
        const { imageData } = await parseLogoImage(blob);
        setImageData(imageData);
      } catch (error) {
        console.error('Error processing image for metallic paint effect:', error);
        // Fallback or error handling can be added here
      }
    };

    processImage();
  }, [src]);

  if (!imageData) {
    return (
        <div className="w-full h-full bg-muted animate-pulse rounded-lg" />
    );
  }

  return <MetallicPaint imageData={imageData} />;
}
