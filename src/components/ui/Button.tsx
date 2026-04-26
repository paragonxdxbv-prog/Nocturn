import { cn } from '../../lib/utils';
import { ButtonHTMLAttributes, forwardRef } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-accent text-white hover:bg-accent/80',
      outline: 'border border-white/20 text-white hover:bg-white/5',
      ghost: 'text-white hover:bg-white/5',
    };
    
    const sizes = {
      sm: 'px-4 py-1.5 text-[10px]',
      md: 'px-6 py-2 text-xs',
      lg: 'px-10 py-4 text-sm',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'rounded-sm uppercase tracking-[0.2em] font-bold transition-all duration-300',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
