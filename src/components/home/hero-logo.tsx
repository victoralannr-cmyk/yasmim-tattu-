'use client';

import { useEffect, useState } from 'react';
import MetallicPaint, { parseLogoImage } from '../ui/metallic-paint';
import { Skeleton } from '../ui/skeleton';

function textToImageBlob(text: string, font: string, color: string): Promise<Blob | null> {
    return new Promise(resolve => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(null);
        
        const lines = text.split('\n');
        
        ctx.font = font;
        const metrics = lines.map(line => ctx.measureText(line));
        const width = Math.max(...metrics.map(m => m.width));
        const fontHeight = metrics[0].fontBoundingBoxAscent + metrics[0].fontBoundingBoxDescent;
        const height = fontHeight * lines.length;

        canvas.width = width;
        canvas.height = height;
        
        // Re-apply font settings after resize
        ctx.font = font;
        ctx.fillStyle = color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        lines.forEach((line, index) => {
            ctx.fillText(line, width / 2, fontHeight * (index + 0.5));
        });

        canvas.toBlob(blob => resolve(blob), 'image/png');
    });
}


export default function HeroLogo() {
  const [imageData, setImageData] = useState<ImageData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function processImage() {
      try {
        setIsLoading(true);
        const blob = await textToImageBlob('Yasmim Tattu', '900 128px Unbounded', 'black');
        if (!blob) throw new Error('Failed to create blob from text');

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
