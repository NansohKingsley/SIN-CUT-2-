import { Scissors } from 'lucide-react';
import { useEffect, useState } from 'react';

interface StyleImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackBg?: string;
  className?: string;
  priority?: boolean;
}

export function StyleImage({
  src,
  alt,
  fallbackTitle,
  fallbackBg = '#DDD5C7',
  className = '',
  priority = false,
}: StyleImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center ${className}`}
        style={{ backgroundColor: fallbackBg }}
      >
        <Scissors className="h-6 w-6 text-[#171614]/45" aria-hidden="true" />
        <span className="font-editorial text-xl font-medium text-[#171614]/80">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'low'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
