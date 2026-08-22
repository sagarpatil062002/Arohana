import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'editorial';
  size?: 'sm' | 'md' | 'lg';
  icon?: boolean;
  external?: boolean;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  icon = true,
  external = false,
  className,
  onClick,
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium tracking-wide transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-terracotta disabled:opacity-50 disabled:cursor-not-allowed group';

  const sizeStyles = {
    sm: 'text-xs px-4 py-2 gap-1.5',
    md: 'text-sm px-6 py-3.5 gap-2',
    lg: 'text-base px-8 py-4 gap-2.5',
  };

  const variantStyles = {
    primary:
      'bg-charcoal-button text-white hover:bg-terracotta hover:text-white active:scale-[0.99] font-medium shadow-subtle',
    secondary:
      'bg-white hover:bg-peach text-charcoal border border-borderWarm hover:border-terracotta/50 shadow-subtle',
    ghost:
      'text-charcoal hover:text-terracotta px-0 py-0 hover:bg-transparent tracking-wide',
    outline:
      'border border-terracotta text-terracotta hover:bg-terracotta hover:text-white',
    editorial:
      'text-charcoal hover:text-terracotta border-b border-borderWarm hover:border-terracotta pb-1 rounded-none px-0 tracking-wider text-xs uppercase',
  };

  const combinedClass = twMerge(
    clsx(baseStyles, sizeStyles[size], variantStyles[variant], className)
  );

  const IconElement = external ? (
    <ArrowUpRight className="w-4 h-4 text-terracotta transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  ) : (
    <ArrowRight className="w-4 h-4 text-terracotta group-hover:text-white transition-all duration-300 group-hover:translate-x-1" />
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClass}
        >
          <span>{children}</span>
          {icon && IconElement}
        </a>
      );
    }

    return (
      <Link href={href} className={combinedClass}>
        <span>{children}</span>
        {icon && IconElement}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClass}
    >
      <span>{children}</span>
      {icon && IconElement}
    </button>
  );
}
