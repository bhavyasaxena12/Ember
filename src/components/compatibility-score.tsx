'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

type CompatibilityScoreProps = {
  score: number;
  className?: string;
};

export function CompatibilityScore({ score, className }: CompatibilityScoreProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const animation = requestAnimationFrame(() => setProgress(score));
    return () => cancelAnimationFrame(animation);
  }, [score]);

  const circumference = 2 * Math.PI * 45; // 2 * pi * radius
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const scoreColorClass =
    score >= 80 ? 'text-green-500' : score >= 60 ? 'text-yellow-500' : 'text-red-500';
  const ringColorClass =
    score >= 80 ? 'stroke-green-500' : score >= 60 ? 'stroke-yellow-500' : 'stroke-red-500';

  return (
    <div className={cn('relative flex items-center justify-center', className)}>
      <svg className="w-full h-full" viewBox="0 0 100 100">
        {/* Background circle */}
        <circle
          className="text-gray-200 stroke-current"
          strokeWidth="10"
          cx="50"
          cy="50"
          r="45"
          fill="transparent"
        ></circle>
        {/* Progress circle */}
        <circle
          className={cn('stroke-current transition-all duration-1000 ease-out', ringColorClass)}
          strokeWidth="10"
          strokeLinecap="round"
          cx="50"
          cy="50"
          r="45"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          transform="rotate(-90 50 50)"
        ></circle>
        {/* Text */}
        <text
          x="50"
          y="50"
          fontFamily="sans-serif"
          fontSize="24"
          fontWeight="bold"
          textAnchor="middle"
          dy=".3em"
          className={cn('fill-current', scoreColorClass)}
        >
          {`${Math.round(progress)}%`}
        </text>
      </svg>
    </div>
  );
}
