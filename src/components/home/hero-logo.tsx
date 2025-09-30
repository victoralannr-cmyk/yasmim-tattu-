'use client';

import React, { useEffect, useState } from 'react';
import MetallicPaint, { parseLogoImage } from '../ui/metallic-paint';
import placeholderImages from '@/lib/placeholder-images.json';
import { Skeleton } from '../ui/skeleton';

const HeroLogo = () => {
  const [imageData, setImageData] = useState<ImageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const imageUrl = placeholderImages.placeholderImages.find(p => p.id === 'background-about-us')?.imageUrl;
    
    if (!imageUrl) {
        setLoading(false);
        return;
    };

    const fetchAndProcessImage = async () => {
      try {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        const { imageData: processedImageData } = await parseLogoImage(blob);
        setImageData(processedImageData);
      } catch (error) {
        console.error('Failed to process image for logo:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAndProcessImage();
  }, []);

  if (loading) {
    return <Skeleton className="w-full h-full" />;
  }

  return (
    <div className="w-full h-full">
      <MetallicPaint imageData={imageData} />
    </div>
  );
};

export default HeroLogo;
