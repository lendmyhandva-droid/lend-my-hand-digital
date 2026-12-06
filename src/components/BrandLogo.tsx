import { useState } from 'react';
import { BRAND_LOGO_URL } from '../data/portfolioData';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'lg';
}

export function BrandLogo({ className = '', size = 'sm' }: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        aria-label="Lend My Hand Digital logo"
        className={`flex items-center justify-center rounded-full bg-primary text-on-primary dark:bg-inverse-primary dark:text-on-primary-fixed font-display font-bold select-none shrink-0 ${
          size === 'lg' ? 'text-4xl' : 'text-sm'
        } ${className}`}
      >
        LMH
      </div>
    );
  }

  return (
    <img
      src={BRAND_LOGO_URL}
      alt="Lend My Hand Digital logo"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`rounded-full object-cover shrink-0 ${className}`}
    />
  );
}
