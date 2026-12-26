import { useState, type ReactNode } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackIcon?: ReactNode;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackIcon,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#141628] via-[#101222] to-[#0b0c16] p-6 text-center ${className}`}
      >
        {fallbackIcon && (
          <div className="text-indigo-300/80" aria-hidden="true">
            {fallbackIcon}
          </div>
        )}
        <p className="font-display text-sm font-medium tracking-wide text-[#b0b5ca]">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
