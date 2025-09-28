'use client';

import { Slot } from '@radix-ui/react-slot';
import * as React from 'react';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';

export interface ShinyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

const ShinyButton = React.forwardRef<HTMLButtonElement, ShinyButtonProps>(
  ({ className, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    const childText = React.Children.toArray(children).find(child => typeof child === 'string');

    return (
      <Comp className={cn('shiny-button', className)} ref={ref} {...props}>
        <div className="wrap">
          <p>
            <span>{childText}</span>
            <span>Vamos lá!</span>
          </p>
        </div>
      </Comp>
    );
  }
);
ShinyButton.displayName = 'ShinyButton';

export default ShinyButton;
