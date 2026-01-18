'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils'; // si no tienes cn, lo quitamos

type AvatarProps = {
  src?: string;
  alt?: string;
  name?: string;
  className?: string;
};

export function Avatar({ src, alt, name, className }: AvatarProps) {
  const fallback = name?.[0]?.toUpperCase() ?? '👤';

  return (
    <div
      className={cn(
        'relative h-8 w-8 rounded-md bg-gray-200 text-sm flex items-center justify-center overflow-hidden',
        className
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt ?? fallback}
          fill
          className="object-cover"
        />
      ) : (
        <span className="text-gray-600">{fallback}</span>
      )}
    </div>
  );
}
