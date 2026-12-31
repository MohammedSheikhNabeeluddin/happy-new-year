import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface UprightPhotoProps {
  src: string;
  alt: string;
  focalX?: string;
  className?: string;
  hoverZoom?: boolean;
  priority?: boolean;
}

/**
 * Displays the user's sideways 9:16 portrait photos upright (-90deg rotation)
 * using CSS container-query sizing so the image covers cleanly with zero distortion.
 */
export function UprightPhoto({
  src,
  alt,
  focalX = '58%',
  className = '',
  hoverZoom = false,
  priority = false,
}: UprightPhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#231B2E] via-[#171C33] to-[#261D22] p-6 text-center text-[#CBC3B8] ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-6 w-6 opacity-70" aria-hidden="true" />
        <span className="text-xs font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`upright-frame h-full w-full bg-[#101425] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        className={`upright-img ${hoverZoom ? 'upright-img-hover' : ''}`}
        style={{ objectPosition: `${focalX} 50%` }}
      />
    </div>
  );
}
