'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import type { Tattoo } from '@/lib/portfolio-data';
import { cn } from '@/lib/utils';
import { CustomButton } from '../ui/custom-button';

type PortfolioGalleryProps = {
  tattoos: Tattoo[];
};

const styles = ['todos', 'realismo', 'minimalista', 'old school', 'fine line', 'mandala', 'aquarela'] as const;
type FilterStyle = typeof styles[number];

export default function PortfolioGallery({ tattoos }: PortfolioGalleryProps) {
  const [filter, setFilter] = useState<FilterStyle>('todos');
  const [selectedImage, setSelectedImage] = useState<Tattoo | null>(null);

  const filteredTattoos = filter === 'todos' ? tattoos : tattoos.filter((t) => t.style === filter);

  return (
    <div data-grab="true">
      <div className="flex justify-center flex-wrap gap-2 mb-8">
        {styles.map((style) => (
          filter === style ? (
            <Button
              key={style}
              variant='default'
              onClick={() => setFilter(style)}
              className="capitalize"
            >
              {style}
            </Button>
          ) : (
            <CustomButton
              key={style}
              onClick={() => setFilter(style)}
              className="capitalize"
            >
              {style}
            </CustomButton>
          )
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredTattoos.map((tattoo) => (
          <Card
            key={tattoo.id}
            className="overflow-hidden cursor-pointer group border-2 border-transparent hover:border-primary transition-all duration-300"
            onClick={() => setSelectedImage(tattoo)}
          >
            <CardContent className="p-0">
              <div className="aspect-square relative">
                <Image
                  src={tattoo.src}
                  alt={tattoo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={tattoo.aiHint}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-3xl p-2 bg-card border-primary">
          {selectedImage && (
            <div className="relative aspect-square">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                className="object-contain"
                data-ai-hint={selectedImage.aiHint}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
