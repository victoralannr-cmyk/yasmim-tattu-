'use client';

import { Slot } from '@radix-ui/react-slot';
import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

const AnimatedBorderButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    const child = asChild ? React.Children.only(children) as React.ReactElement : children;

    return (
      <Comp className={cn('animated-border-button', className)} ref={ref} {...props}>
        {asChild ? (
          React.cloneElement(child, {
            children: (
              <>
                {/* @ts-ignore */}
                {child.props.children}
                <div className="border-top"></div>
                <div className="border-right"></div>
                <div className="border-bottom"></div>
                <div className="border-left"></div>
              </>
            ),
          })
        ) : (
          <>
            {children}
            <div className="border-top"></div>
            <div className="border-right"></div>
            <div className="border-bottom"></div>
            <div className="border-left"></div>
          </>
        )}
      </Comp>
    );
  }
);
AnimatedBorderButton.displayName = 'AnimatedBorderButton';

export default AnimatedBorderButton;
