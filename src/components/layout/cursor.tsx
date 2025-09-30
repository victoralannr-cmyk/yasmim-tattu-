'use client';

import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isGrab, setIsGrab] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isMobile) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let speed = 0.1;

    const animate = () => {
      let dx = mouseX - cursorX;
      let dy = mouseY - cursorY;

      cursorX += dx * speed;
      cursorY += dy * speed;

      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
      requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button')
      ) {
        setIsHovering(true);
      }
      if (target.closest('[data-grab="true"]')) {
        setIsGrab(true);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button')
      ) {
        setIsHovering(false);
      }
      if (target.closest('[data-grab="true"]')) {
        setIsGrab(false);
      }
    };
    
    animate();

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, [isMobile]);
  
  if (isMobile) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      className={cn(
        'fixed top-0 left-0 w-8 h-8 rounded-full bg-primary pointer-events-none z-[9999] transition-transform duration-200 ease-out hidden md:block',
        'mix-blend-difference',
        isHovering && 'scale-[2.5] bg-background',
        isGrab && 'scale-[4] bg-background'
      )}
    ></div>
  );
}
