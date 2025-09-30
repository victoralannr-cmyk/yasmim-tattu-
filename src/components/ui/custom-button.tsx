'use client';
import { Slot } from '@radix-ui/react-slot';
import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: 'default' | 'uiverse';
}

const CustomButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, asChild = false, children, variant = 'default', ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';

    const baseClassName = variant === 'uiverse' ? 'uiverse-button' : 'custom-button';

    return (
      <Comp className={cn(baseClassName, className)} ref={ref} {...props}>
        {children}
      </Comp>
    );
  }
);
CustomButton.displayName = 'CustomButton';

export { CustomButton };
