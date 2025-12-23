'use client';

import { useEffect, useState } from 'react';

interface AnimatedProgressProps {
  value: number;
  className?: string;
  barClassName?: string;
}

export function AnimatedProgress({
  value,
  className = '',
  barClassName = '',
}: AnimatedProgressProps) {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedValue(value), 100);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className={`h-3 bg-muted rounded-full overflow-hidden ${className}`}>
      <div
        className={`h-full bg-primary transition-all duration-1000 ease-out ${barClassName}`}
        style={{ width: `${Math.min(animatedValue, 100)}%` }}
      />
    </div>
  );
}
