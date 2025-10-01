'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import type { Tattoo } from '@/lib/portfolio-data';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

type PortfolioGalleryProps = {
  tattoos: Tattoo[];
};

export default function PortfolioGallery({ tattoos }: PortfolioGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<Tattoo | null>(null);
  const plugin = useRef(Autoplay({ delay: 3000, stopOnInteraction: true }));

  return (
    <div data-grab="true">
      <Carousel
        plugins={[plugin.current]}
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent>
          {tattoos.map((tattoo) => (
            <CarouselItem key={tattoo.id} className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
              <Card
                className="overflow-hidden cursor-pointer group border-2 border-transparent hover:border-primary transition-all duration-300"
                onClick={() => setSelectedImage(tattoo)}
              >
                <CardContent className="p-0">
                  <div className="aspect-square relative">
                    <Image
                      src={tattoo.src}
                      alt={tattoo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={tattoo.aiHint}
                    />
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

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
