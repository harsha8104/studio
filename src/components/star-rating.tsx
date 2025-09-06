"use client";

import { Star, StarHalf, StarOff } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

type StarRatingProps = {
  rating: number;
  totalStars?: number;
  className?: string;
};

export default function StarRating({ rating, totalStars = 5, className }: StarRatingProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    // Render a placeholder or null on the server
    return (
        <div className={cn('flex items-center gap-0.5 text-gray-300', className)}>
            {[...Array(totalStars)].map((_, i) => (
                <Star key={`placeholder-${i}`} className="h-4 w-4 fill-current" />
            ))}
        </div>
    );
  }

  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = totalStars - fullStars - (halfStar ? 1 : 0);

  return (
    <div className={cn('flex items-center gap-0.5 text-yellow-500', className)}>
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="h-4 w-4 fill-current" />
      ))}
      {halfStar && <StarHalf className="h-4 w-4 fill-current" />}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="h-4 w-4 text-gray-300 fill-current" />
      ))}
    </div>
  );
}
